// PDF dell'ordine di servizio da stampare o condividere con lo staff:
// testata, contatti e accessi, programma, spazi, personale, menù per momento, allergie,
// tavoli, logistica, checklist e note, nello stesso ordine della pagina.
import { formatData, intervalloOre } from './format'
import { ALLERGENI, GIORNI, PORTATE, ordinaScaletta, totaleOspiti, type OrdineServizio, type Piatto } from './ordineServizio'
import type { Evento } from './types'

export interface PersonaTurno { nome: string; mansione: string; orario: string }

type EventoPdf = Pick<Evento, 'nome' | 'data' | 'ora_inizio' | 'ora_fine' | 'luogo' | 'cliente'> &
  Partial<Pick<Evento, 'punto_ritrovo' | 'ora_ritrovo' | 'divisa' | 'referente'>>

/** Opzioni dei documenti per reparto: titolo, piè di pagina, ritrovo e lista di carico. */
export interface OpzioniPdf {
  titolo?: string
  piede?: string
  nomeFile?: string
  ritrovo?: boolean
  titoloCarico?: string
  carico?: { reparto: string; voce: string; quantita: number; unita?: string; note?: string }[]
}

// I font standard del PDF non hanno apostrofi tipografici né emoji
const pulisci = (t: string | null | undefined) => (t ?? '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[^\n\x20-\xff€]/g, '').trim()

export async function scaricaPdfOrdineServizio(evento: EventoPdf, o: OrdineServizio, personale: PersonaTurno[], opz: OpzioniPdf = {}) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const L = 18, R = 192, W = R - L
  let y = 18

  const testo = (t: string, x: number, yy: number, opz: { size?: number; bold?: boolean; colore?: number; align?: 'left' | 'right' } = {}) => {
    doc.setFont('helvetica', opz.bold ? 'bold' : 'normal')
    doc.setFontSize(opz.size ?? 10)
    doc.setTextColor(opz.colore ?? 20)
    doc.text(pulisci(t), x, yy, { align: opz.align ?? 'left' })
  }
  const aCapo = (t: string, larghezza: number, size = 10) => {
    doc.setFontSize(size)
    return doc.splitTextToSize(pulisci(t), larghezza) as string[]
  }
  const spazio = (h: number) => {
    if (y + h > 282) {
      doc.addPage()
      y = 18
    }
  }
  const titolo = (t: string) => {
    spazio(24)
    y += 4
    testo(t.toUpperCase(), L, y, { size: 11, bold: true })
    doc.setDrawColor(200)
    doc.line(L, y + 1.5, R, y + 1.5)
    y += 7
  }

  // Intestazione
  testo(opz.titolo ?? 'Ordine di servizio', L, y, { size: 9, colore: 110 })
  y += 7
  testo(evento.nome, L, y, { size: 18, bold: true })
  y += 7
  const orari = intervalloOre(evento.ora_inizio, evento.ora_fine)
  testo([formatData(evento.data, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), orari].filter(Boolean).join(' · '), L, y, { size: 11 })
  y += 5.5
  if (evento.luogo) { testo(evento.luogo, L, y, { size: 10, colore: 80 }); y += 5 }
  if (evento.cliente) { testo(`Cliente: ${evento.cliente}`, L, y, { size: 10, colore: 80 }); y += 5 }
  const testata = [o.tipologia, o.stile, o.menu_scelto && (/^men[uù](\s|$)/i.test(o.menu_scelto) ? o.menu_scelto : `Menu ${o.menu_scelto}`)].filter(Boolean).join(' · ')
  if (testata) { testo(testata, L, y, { size: 10, bold: true }); y += 5 }
  const ospiti = totaleOspiti(o)
  const numeri = [
    ospiti && `Ospiti: ${ospiti}${o.ospiti_bambini ? ` (di cui ${o.ospiti_bambini} bambini)` : ''}`,
    o.seggioloni && `Seggioloni: ${o.seggioloni}`,
    (o.pasti_staff_pranzo || o.pasti_staff_cena) && `Pasti staff: ${[o.pasti_staff_pranzo && `${o.pasti_staff_pranzo} pranzo`, o.pasti_staff_cena && `${o.pasti_staff_cena} cena`].filter(Boolean).join(', ')}`,
  ].filter(Boolean).join('   ')
  if (numeri) { testo(numeri, L, y, { size: 10 }); y += 5 }
  const rif = [o.riferimento && `Rif. ${o.riferimento}`, o.revisione, o.compilato_da && `a cura di ${o.compilato_da}`].filter(Boolean).join(' · ')
  if (rif) { testo(rif, L, y, { size: 9, colore: 110 }); y += 5 }

  /** Coppie etichetta / testo con a capo. */
  const coppie = (voci: [string, string | null | undefined][], colonna = 42) => {
    for (const [etichetta, valore] of voci) {
      if (!valore) continue
      const righe = aCapo(valore, W - colonna)
      spazio(righe.length * 5 + 1)
      testo(etichetta, L, y, { bold: true, size: 9.5 })
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10)
      doc.setTextColor(20)
      doc.text(righe, L + colonna, y)
      y += righe.length * 5 + 1.5
    }
  }

  const contatti: [string, string | null][] = [
    ['Indirizzo', o.indirizzo],
    ['Accessi', o.accessi],
    ['Agenzia', [o.agenzia, o.agenzia_contatto, o.agenzia_telefono].filter(Boolean).join(' · ') || null],
    ['Location', [o.location_contatto, o.location_telefono].filter(Boolean).join(' · ') || null],
  ]
  if (contatti.some(([, v]) => v)) {
    titolo('Location, accessi e contatti')
    coppie(contatti)
  }

  if (o.scaletta.length) {
    titolo('Programma')
    const righeProgramma = ordinaScaletta(o.scaletta)
    const giorni = new Set(righeProgramma.map((r) => r.giorno ?? 'evento'))
    for (const g of GIORNI) {
      const righeGiorno = righeProgramma.filter((r) => (r.giorno ?? 'evento') === g.v)
      if (!righeGiorno.length) continue
      if (giorni.size > 1) { spazio(7); testo(g.nome, L, y, { bold: true, size: 9.5, colore: 90 }); y += 5 }
      for (const r of righeGiorno) {
        const righe = aCapo([r.attivita, r.chi && `[${r.chi}]`, r.zona && `(${r.zona})`, r.note && `- ${r.note}`].filter(Boolean).join(' '), W - 22)
        spazio(righe.length * 5 + 1)
        testo(r.ora || '--:--', L, y, { bold: true })
        doc.setFont('helvetica', 'normal')
        doc.setTextColor(20)
        doc.text(righe, L + 22, y)
        y += righe.length * 5 + 1
      }
    }
  }

  if (o.spazi.length) {
    titolo(o.maltempo ? 'Spazi - piano maltempo attivo' : 'Spazi')
    coppie(o.spazi.map((sp) => [sp.momento || 'Spazio', [
      o.maltempo && sp.maltempo ? sp.maltempo : sp.bel_tempo,
      !o.maltempo && sp.maltempo ? `se piove: ${sp.maltempo}` : '',
      sp.note,
    ].filter(Boolean).join(' - ')]))
  }

  const ritrovo = opz.ritrovo ? [evento.ora_ritrovo?.slice(0, 5), evento.punto_ritrovo].filter(Boolean).join(' · ') : ''
  if (o.ranghi.length || personale.length || o.briefing_ora || o.dress_code || o.regole || ritrovo) {
    titolo('Personale')
    coppie([
      ['Ritrovo', ritrovo],
      ['Referente', opz.ritrovo ? evento.referente : null],
      ['Briefing', o.briefing_ora?.slice(0, 5)],
      ['Divisa', o.dress_code || (opz.ritrovo ? evento.divisa : null)],
    ])
    for (const r of o.ranghi) {
      const orari = [r.arrivo && `arrivo ${r.arrivo}`, r.operativi && `operativi ${r.operativi}`, r.fine && `fine ${r.fine}`].filter(Boolean).join(' · ')
      spazio(11)
      testo(`${r.nome || 'Squadra'}${r.numero ? ` (${r.numero})` : ''}`, L, y, { bold: true })
      if (orari) testo(orari, R, y, { align: 'right', size: 9, colore: 80 })
      y += 5
      coppie([['Compito', r.compito], ['Referente', r.referente], ['Membri', r.membri]], 26)
    }
    if (personale.length) {
      spazio(8)
      testo(opz.titolo ? `Personale confermato (${personale.length})` : `Turni nell'app (${personale.length})`, L, y, { bold: true, size: 9.5, colore: 90 })
      y += 5
      for (const p of personale) {
        spazio(5.5)
        testo(p.nome, L, y)
        testo(p.mansione, L + 70, y, { colore: 80 })
        testo(p.orario, R, y, { align: 'right', colore: 80 })
        y += 5.5
      }
    }
    if (o.regole) coppie([['Regole', o.regole]])
  }

  const piatto = (m: Piatto) => {
    const bere = m.tipo === 'bere'
    const corpo = [m.piatto, m.quantita, m.stoviglie && `in ${m.stoviglie}`, m.abbinamento && `vino: ${m.abbinamento}`, m.a_cura_di && `a cura di ${m.a_cura_di}`, m.note].filter(Boolean).join(' - ')
    const righe = aCapo((bere ? 'Da bere: ' : '') + corpo, W - 62)
    spazio(righe.length * 5 + 1)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(20)
    doc.text(righe, L + 4, y)
    if (!bere) testo(m.allergeni.length ? `Allergeni: ${[...m.allergeni].sort((a, b) => a - b).join(', ')}` : 'Allergeni non indicati', R, y, { align: 'right', size: 9, colore: m.allergeni.length ? 150 : 110 })
    y += righe.length * 5 + 1
    for (const alt of m.alternative ?? []) {
      const r2 = aCapo(`> ${alt.numero ? alt.numero + 'x ' : ''}${alt.per ? alt.per + ': ' : ''}${alt.piatto}`, W - 12)
      spazio(r2.length * 5)
      doc.setFontSize(9.5)
      doc.setTextColor(60)
      doc.text(r2, L + 8, y)
      y += r2.length * 5
    }
  }

  if (o.menu.length) {
    titolo('Menu e beverage')
    const nomiMomenti = o.momenti.map((m) => m.nome)
    const gruppi: { titolo: string; sotto?: string; piatti: Piatto[] }[] = [
      ...o.momenti.map((m) => ({
        titolo: [m.ora, m.nome].filter(Boolean).join(' · '),
        sotto: [m.durata, m.luogo, m.servizio, m.note].filter(Boolean).join(' · '),
        piatti: o.menu.filter((p) => p.portata === m.nome),
      })),
      ...[...PORTATE, ...new Set(o.menu.map((m) => m.portata))]
        .filter((p, i, arr) => arr.indexOf(p) === i && !nomiMomenti.includes(p))
        .map((p) => ({ titolo: p || 'Altro', sotto: undefined as string | undefined, piatti: o.menu.filter((m) => m.portata === p) })),
    ].filter((g) => g.piatti.length || g.sotto)
    for (const g of gruppi) {
      spazio(12)
      testo(g.titolo, L, y, { bold: true, size: 10.5 })
      y += 5
      if (g.sotto) { testo(g.sotto, L, y, { size: 9, colore: 90 }); y += 5 }
      for (const m of g.piatti.filter((x) => x.tipo !== 'bere')) piatto(m)
      for (const m of g.piatti.filter((x) => x.tipo === 'bere')) piatto(m)
      y += 1.5
    }
    // Legenda degli allergeni usati (Reg. UE 1169/2011)
    const usati = [...new Set(o.menu.flatMap((m) => m.allergeni))].sort((a, b) => a - b)
    if (usati.length) {
      const legenda = aCapo('Legenda allergeni (Reg. UE 1169/2011): ' + ALLERGENI.filter((a) => usati.includes(a.n)).map((a) => `${a.n} ${a.nome}`).join(' · '), W, 8.5)
      spazio(legenda.length * 4 + 2)
      doc.setFontSize(8.5)
      doc.setTextColor(90)
      doc.text(legenda, L, y)
      y += legenda.length * 4 + 2
    }
  }

  if (o.intolleranze.length) {
    const speciali = o.intolleranze.reduce((s2, i) => s2 + (i.numero || 0), 0)
    titolo(`Allergie e richieste${speciali ? ` (${speciali})` : ''}`)
    for (const i of o.intolleranze) {
      const righe = aCapo([i.tipo, i.staff && '[staff]', i.tavolo, i.persona, i.soluzione && `-> ${i.soluzione}`, i.note].filter(Boolean).join(' - '), W - 16)
      spazio(righe.length * 5 + 1)
      testo(String(i.numero || ''), L, y, { bold: true })
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10)
      doc.setTextColor(20)
      doc.text(righe, L + 12, y)
      y += righe.length * 5 + 1
    }
  }

  if (o.tavoli.length) {
    const pax = o.tavoli.reduce((s2, t) => s2 + (Number(t.pax) || 0), 0)
    titolo(`Tavoli (${o.tavoli.length}${pax ? `, ${pax} posti` : ''})`)
    coppie(o.tavoli.map((t) => [t.nome, `${t.pax} pax${t.note ? ` - ${t.note}` : ''}`]), 30)
  }

  if (o.logistica.length) {
    titolo('Logistica location e cucina')
    coppie(o.logistica.map((l) => [l.voce, l.valore]))
  }

  if (o.checklist.length) {
    titolo('Checklist di montaggio')
    for (const c of o.checklist) {
      spazio(5.5)
      doc.setDrawColor(120)
      doc.rect(L, y - 3.2, 3.6, 3.6)
      if (c.fatto) testo('x', L + 0.8, y - 0.2, { bold: true, size: 9 })
      testo(`${c.zona ? c.zona + ': ' : ''}${c.voce}`, L + 6, y)
      y += 5.5
    }
  }

  if (opz.carico?.length) {
    titolo(`${opz.titoloCarico ?? 'Carico'} (${opz.carico.length} voci)`)
    // Raggruppa per reparto mantenendo l'ordine di prima comparsa
    const ordineReparti = [...new Set(opz.carico.map((x) => x.reparto))]
    const voci = [...opz.carico].sort((a, b) => ordineReparti.indexOf(a.reparto) - ordineReparti.indexOf(b.reparto))
    const STIMATA = /^stimato dall.ordine di servizio:?\s*/i
    const stimate = voci.some((v) => v.note && STIMATA.test(v.note))
    let reparto = ''
    for (const v of voci) {
      if (v.reparto !== reparto && ordineReparti.length > 1) {
        reparto = v.reparto
        spazio(10)
        testo(reparto.charAt(0).toUpperCase() + reparto.slice(1), L, y, { bold: true, size: 9.5, colore: 90 })
        y += 5
      }
      const stimata = !!v.note && STIMATA.test(v.note)
      const nota = stimata ? v.note!.replace(STIMATA, '') : v.note
      const righe = aCapo(`${v.voce}${stimata ? ' *' : ''}${nota ? ` - ${nota}` : ''}`, W - 40)
      spazio(righe.length * 5 + 0.5)
      doc.setDrawColor(120)
      doc.rect(L, y - 3.2, 3.6, 3.6)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10)
      doc.setTextColor(20)
      doc.text(righe, L + 6, y)
      testo(`${v.quantita} ${v.unita ?? 'pz'}`, R, y, { align: 'right', bold: true })
      y += righe.length * 5 + 0.5
    }
    if (stimate) {
      spazio(6)
      testo('* Stimato dall’ordine di servizio: da confermare prima del carico.', L, y + 1, { size: 8.5, colore: 110 })
      y += 6
    }
  }

  if (o.note) {
    titolo('Note')
    const righe = aCapo(o.note, W)
    spazio(righe.length * 5 + 1)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(20)
    doc.text(righe, L, y)
    y += righe.length * 5 + 1
  }

  if (o.allegati.length) {
    titolo('Allegati (nell\'app)')
    for (const al of o.allegati) { spazio(5.5); testo(al.nome, L, y, { colore: 60 }); y += 5.5 }
  }

  const pagine = doc.getNumberOfPages()
  for (let i = 1; i <= pagine; i++) {
    doc.setPage(i)
    testo(`${evento.nome} · ${opz.piede ?? 'ordine di servizio'} · ${i}/${pagine}`, R, 290, { align: 'right', size: 8, colore: 140 })
  }
  doc.save(opz.nomeFile ?? `${pulisci(evento.nome)} - ordine di servizio.pdf`)
}
