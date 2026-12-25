// PDF della pianta tecnica: sala in scala con quote, tavoli numerati e sedie, legenda ed elenco tavoli.
// È vettoriale: si ingrandisce e si stampa senza sgranare.
import { estensione, postiOggetto, riepilogo, voceCatalogo, type Allestimento, type Oggetto, type Punto } from './allestimento'
import { formatData } from './format'
import { eTavolo, inSala, nomiTavoli, posizioniSedie, quoteEsterne, sagoma } from './pianta'

const pulisci = (t: string | null | undefined) => (t ?? '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[^\n\x20-\xff€]/g, '').trim()
const SCALE = [20, 25, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000]
const A_TERRA = new Set<Oggetto['tipo']>(['giardino', 'vialetto', 'gazebo', 'tappeto', 'pista'])
const FOGLI = { a4: [297, 210], a3: [420, 297] } as const

export async function creaPdfPianta(a: Allestimento, dati: { titolo: string; data: string; ospiti: number | null; formato: 'a4' | 'a3' }) {
  const { jsPDF } = await import('jspdf')
  const [L, H] = FOGLI[dati.formato]
  const doc = new jsPDF({ unit: 'mm', format: dati.formato, orientation: 'landscape' })
  const M = 12, colonna = 58
  const area = { x: M, y: 30, l: L - 2 * M - colonna - 6, h: H - 30 - M - 8 }
  const nomi = nomiTavoli(a.oggetti)
  const r = riepilogo(a)
  const mq = r.area ? `${Math.round(r.area)} m²` : ''

  const testo = (t: string, x: number, y: number, o: { size?: number; bold?: boolean; colore?: number; align?: 'left' | 'right' | 'center'; angle?: number } = {}) => {
    doc.setFont('helvetica', o.bold ? 'bold' : 'normal')
    doc.setFontSize(o.size ?? 9)
    doc.setTextColor(o.colore ?? 25)
    doc.text(pulisci(t), x, y, { align: o.align ?? 'left', angle: o.angle })
  }

  testo(dati.titolo, M, 17, { size: 16, bold: true })
  testo(['Pianta della sala', `sopralluogo del ${formatData(dati.data, { day: 'numeric', month: 'long', year: 'numeric' })}`, r.coperti ? `${r.coperti} coperti` : '', mq].filter(Boolean).join(' · '), M, 23.5, { size: 10, colore: 90 })

  // Scala: la più grande tra quelle da disegno tecnico che fa stare tutto nel foglio
  const [x0, z0, x1, z1] = estensione(a)
  const margine = 11
  const serve = Math.max((x1 - x0) / (area.l - 2 * margine), (z1 - z0) / (area.h - 2 * margine)) * 1000
  const scala = SCALE.find((s) => s >= serve) ?? Math.ceil(serve / 100) * 100
  const k = 1000 / scala
  const ox = area.x + area.l / 2 - ((x0 + x1) / 2) * k, oz = area.y + area.h / 2 - ((z0 + z1) / 2) * k
  const P = ([x, z]: Punto): Punto => [ox + x * k, oz + z * k]
  const linea = (p: Punto, q: Punto) => doc.line(...P(p), ...P(q))
  const poligono = (punti: Punto[], stile: 'S' | 'F' | 'FD') => {
    const q = punti.map(P)
    doc.lines(q.slice(1).map((p, i) => [p[0] - q[i][0], p[1] - q[i][1]]), q[0][0], q[0][1], [1, 1], stile, true)
  }

  const disegna = (o: Oggetto) => {
    const f = sagoma(o), tavolo = eTavolo(o)
    doc.setDrawColor(tavolo ? 40 : 110)
    doc.setLineWidth(tavolo ? 0.25 : 0.18)
    if (tavolo) doc.setFillColor(255, 255, 255)
    else if (o.tipo === 'giardino') doc.setFillColor(236, 243, 231)
    else if (['albero', 'siepe', 'pianta'].includes(o.tipo)) doc.setFillColor(214, 229, 206)
    else doc.setFillColor(A_TERRA.has(o.tipo) ? '#f6f6f6' : '#e8e8e8')
    for (const s of posizioniSedie(o)) doc.circle(...P(inSala(o, s)), 0.2 * k, 'S')
    if (o.tipo === 'fila') return
    if (f.tipo === 'cerchio') doc.circle(...P([o.x, o.z]), f.r * k, 'FD')
    else poligono(([[f.x0, f.z0], [f.x1, f.z0], [f.x1, f.z1], [f.x0, f.z1]] as Punto[]).map((p) => inSala(o, p)), 'FD')
  }
  const inOrdine = [...a.oggetti].sort((p, q) => (A_TERRA.has(p.tipo) ? 0 : 1) - (A_TERRA.has(q.tipo) ? 0 : 1))
  inOrdine.forEach(disegna)

  doc.setDrawColor(25)
  doc.setLineWidth(0.7)
  if (a.pareti.chiusa && a.pareti.punti.length > 2) poligono(a.pareti.punti, 'S')
  else a.pareti.punti.slice(1).forEach((p, i) => linea(a.pareti.punti[i], p))

  // Quote dei muri
  doc.setLineWidth(0.15)
  for (const q of quoteEsterne(a, 5 / k)) {
    doc.setDrawColor(90)
    linea(q.a, q.b)
    for (const p of [q.a, q.b]) linea([p[0] - (q.n[0] * 1.2) / k, p[1] - (q.n[1] * 1.2) / k], [p[0] + (q.n[0] * 1.2) / k, p[1] + (q.n[1] * 1.2) / k])
    if (q.misura * k < 9) continue
    // Il testo ruotato si appoggia sulla linea di base: lo si centra a mano lungo il muro
    const t = `${q.misura.toFixed(2).replace('.', ',')} m`
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7.5)
    const largo = doc.getTextWidth(t), ang = (q.angolo * Math.PI) / 180
    const [mx, my] = P([(q.a[0] + q.b[0]) / 2 + (q.n[0] * 2.4) / k, (q.a[1] + q.b[1]) / 2 + (q.n[1] * 2.4) / k])
    testo(t, mx - (Math.cos(ang) * largo) / 2 - Math.sin(ang) * 0.95, my - (Math.sin(ang) * largo) / 2 + Math.cos(ang) * 0.95, { size: 7.5, colore: 60, angle: -q.angolo })
  }

  // Scritte sopra a tutto: numero e posti sui tavoli, un numero in cerchio per gli altri arredi
  const legenda = new Map<string, number>()
  for (const o of inOrdine) {
    const [x, y] = P([o.x, o.z])
    if (eTavolo(o)) {
      const s = Math.min(11, Math.max(5, 0.36 * k * 2.83))
      testo(nomi.get(o.id)!, x, y + s * 0.05, { size: s, bold: true, align: 'center' })
      testo(String(postiOggetto(o)), x, y + s * 0.36, { size: Math.max(4.5, s * 0.62), colore: 90, align: 'center' })
    } else if (!['pianta', 'albero', 'sedia', 'lanterna', 'fila', 'colonna', 'cassa'].includes(o.tipo)) {
      const n = voceCatalogo(o.tipo).nome
      if (!legenda.has(n)) legenda.set(n, legenda.size + 1)
      doc.setFillColor('#3c3c3c')
      doc.circle(x, y, 1.9, 'F')
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(6.5)
      doc.setTextColor(255)
      doc.text(String(legenda.get(n)), x, y + 0.8, { align: 'center' })
    }
  }

  // Colonna a destra: riepilogo, legenda, elenco dei tavoli
  const cx = L - M - colonna
  let y = 34
  const titolo = (t: string) => { testo(t, cx, y, { size: 10, bold: true }); y += 5 }
  const riga = (sx: string, dx: string) => { testo(sx, cx, y, { size: 8.5 }); testo(dx, L - M, y, { size: 8.5, align: 'right' }); y += 4.3 }
  titolo('Riepilogo')
  if (dati.ospiti) riga('Ospiti previsti', String(dati.ospiti))
  riga('Coperti in pianta', String(r.coperti))
  riga('Tavoli', String(r.tavoli))
  if (r.cerimonia) riga('Posti cerimonia o platea', String(r.cerimonia))
  if (mq) riga('Superficie', mq)
  if (mq && r.coperti) riga('Spazio per ospite', `${(r.area / r.coperti).toFixed(2).replace('.', ',')} m²`)
  if (legenda.size) {
    y += 3
    titolo('Legenda')
    for (const [n, i] of legenda) { testo(`${i}`, cx, y, { size: 8.5, bold: true }); testo(n, cx + 6, y, { size: 8.5 }); y += 4.3 }
  }
  const tavoli = a.oggetti.filter(eTavolo)
  if (tavoli.length) {
    y += 3
    titolo('Tavoli')
    // Due colonne; quello che non sta nel foglio prosegue in una seconda pagina
    const voci = tavoli.map((o) => `${nomi.get(o.id)}  ${postiOggetto(o)} posti`)
    const righe = Math.floor((H - M - 8 - y) / 4.3)
    voci.slice(0, righe * 2).forEach((t, i) => testo(t, cx + (i % 2) * (colonna / 2), y + Math.floor(i / 2) * 4.3, { size: 8.5 }))
    const resto = voci.slice(righe * 2)
    piede()
    if (resto.length) {
      doc.addPage()
      testo(`${dati.titolo} - elenco tavoli`, M, 17, { size: 13, bold: true })
      const perCol = Math.floor((H - 45) / 5)
      resto.forEach((t, i) => testo(t, M + Math.floor(i / perCol) * 38, 28 + (i % perCol) * 5, { size: 9 }))
    }
  } else piede()

  function piede() {
    const yy = H - M + 2
    testo(`Scala 1:${scala} su foglio ${dati.formato.toUpperCase()} (stampa al 100%)`, M, yy, { size: 8, colore: 90 })
    // Righello di controllo, per verificare la stampa
    const metri = scala >= 200 ? 10 : 5
    const xr = M + 92
    doc.setDrawColor(40)
    doc.setLineWidth(0.4)
    doc.line(xr, yy - 1, xr + metri * k, yy - 1)
    for (const t of [0, metri * k]) doc.line(xr + t, yy - 2.2, xr + t, yy + 0.2)
    testo(`${metri} m`, xr + metri * k + 2, yy, { size: 8, colore: 90 })
  }
  return doc
}

export async function scaricaPdfPianta(a: Allestimento, dati: Parameters<typeof creaPdfPianta>[1]) {
  const doc = await creaPdfPianta(a, dati)
  doc.save(`${pulisci(dati.titolo).replace(/[/\\:*?"<>|]/g, '-')} - pianta ${dati.formato.toUpperCase()}.pdf`)
}
