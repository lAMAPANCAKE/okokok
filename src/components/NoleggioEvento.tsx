import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatData, formatEuro } from '../lib/format'
import type { VoceCarico } from '../lib/listaCarico'
import { messaggioErrore, supabase } from '../lib/supabase'
import { ETICHETTA_ORDINE_NOLEGGIO, type Attrezzatura, type Evento, type FornitoreNoleggio, type OrdineNoleggio, type RigaOrdineNoleggio } from '../lib/types'
import { Avviso, Bottone, Input, Scheda } from './ui'

const TINTA_STATO: Record<OrdineNoleggio['stato'], string> = {
  bozza: 'bg-orange-100 text-orange-800',
  inviato: 'bg-sky-100 text-sky-800',
  confermato: 'bg-emerald-100 text-emerald-800',
  annullato: 'bg-slate-100 text-slate-600',
}

interface UsoMagazzino {
  attrezzatura: Attrezzatura
  richiesta: number
  /** Pezzi propri già presi da eventi dello stesso giorno creati prima */
  impegnati: number
  dalMagazzino: number
  daNoleggiare: number
}

/**
 * Fabbisogno per articolo (stessa regola della vista fabbisogno_attrezzature): i pezzi propri
 * liberi si prendono dal magazzino, il resto si noleggia dal fornitore dell'articolo.
 */
function calcolaFabbisogno(voci: VoceCarico[], catalogo: Map<string, Attrezzatura>, impegnoAltri: Map<string, number>) {
  const richieste = new Map<string, number>()
  for (const v of voci) {
    if (!v.attrezzatura_id || !catalogo.has(v.attrezzatura_id) || !(v.quantita > 0)) continue
    richieste.set(v.attrezzatura_id, (richieste.get(v.attrezzatura_id) ?? 0) + v.quantita)
  }
  const usi: UsoMagazzino[] = []
  const perFornitore = new Map<string | null, RigaOrdineNoleggio[]>()
  for (const [id, richiesta] of richieste) {
    const a = catalogo.get(id)!
    const impegnati = impegnoAltri.get(id) ?? 0
    const liberi = Math.max(0, a.quantita_propria - impegnati)
    const dalMagazzino = Math.min(richiesta, liberi)
    const daNoleggiare = richiesta - dalMagazzino
    usi.push({ attrezzatura: a, richiesta, impegnati, dalMagazzino, daNoleggiare })
    if (daNoleggiare > 0) {
      perFornitore.set(a.fornitore_id, [...(perFornitore.get(a.fornitore_id) ?? []), { attrezzatura_id: a.id, voce: a.nome, quantita: daNoleggiare, unita: a.unita, costo_unitario: Number(a.costo_unitario) }])
    }
  }
  return { usi, perFornitore }
}

const totale = (righe: RigaOrdineNoleggio[]) => Math.round(righe.reduce((s, r) => s + r.quantita * r.costo_unitario, 0) * 100) / 100
const firma = (righe: RigaOrdineNoleggio[]) => righe.map((r) => `${r.attrezzatura_id}:${r.quantita}`).sort().join('|')

function messaggioOrdine(evento: Evento, righe: RigaOrdineNoleggio[]) {
  const quando = formatData(evento.data, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  return [
    `Buongiorno, per l’evento “${evento.nome}” di ${quando}${evento.luogo ? ` a ${evento.luogo}` : ''} vorremmo noleggiare:`,
    ...righe.map((r) => `• ${r.quantita} ${r.unita} ${r.voce}`),
    '',
    'Ci confermate disponibilità, consegna e ritiro? Grazie!',
  ].join('\n')
}

/** Numero per wa.me: solo cifre, prefisso 39 se manca (cellulari italiani). */
function numeroWhatsapp(tel: string | null) {
  const cifre = (tel ?? '').replace(/[^\d+]/g, '').replace(/^\+/, '').replace(/^00/, '')
  if (!cifre) return null
  return /^3\d{8,9}$/.test(cifre) ? `39${cifre}` : cifre
}

/**
 * Attrezzature dell'evento (solo staff): cosa esce dal magazzino e, per quello che manca,
 * stima per fornitore dalla lista di carico, ordine da
 * mandare a mano (WhatsApp o email, mai in automatico), conferma con l'importo della fattura.
 */
export default function NoleggioEvento({ evento, voci, catalogo, impegnoAltri, fornitori, ordini, listaSalvata, onCambio }: {
  evento: Evento
  voci: VoceCarico[]
  catalogo: Attrezzatura[]
  /** Per articolo: pezzi propri richiesti da eventi dello stesso giorno creati prima */
  impegnoAltri: Map<string, number>
  fornitori: FornitoreNoleggio[]
  ordini: OrdineNoleggio[]
  /** Falso se ci sono modifiche alla lista non ancora salvate */
  listaSalvata: boolean
  onCambio: () => Promise<void>
}) {
  const [errore, setErrore] = useState('')
  const [occupato, setOccupato] = useState<string | null>(null)
  const [copiato, setCopiato] = useState<string | null>(null)
  const [importi, setImporti] = useState<Record<string, string>>({})

  const perId = new Map(catalogo.map((a) => [a.id, a]))
  const { usi, perFornitore } = calcolaFabbisogno(voci, perId, impegnoAltri)
  const interni = usi.filter((u) => u.attrezzatura.quantita_propria > 0)
  const attivi = ordini.filter((o) => o.stato !== 'annullato')
  const idFornitori = [...new Set([...[...perFornitore.keys()].filter((f): f is string => !!f), ...attivi.map((o) => o.fornitore_id)])]
  const nomeF = new Map(fornitori.map((f) => [f.id, f]))
  const senzaFornitore = perFornitore.get(null) ?? []
  const stimaTotale = [...perFornitore.values()].reduce((s, r) => s + totale(r), 0)
  const confermato = attivi.filter((o) => o.stato === 'confermato').reduce((s, o) => s + Number(o.importo), 0)

  async function esegui(chiave: string, azione: () => PromiseLike<{ error: { message: string } | null }>) {
    setErrore('')
    setOccupato(chiave)
    const { error } = await azione()
    if (error) setErrore(messaggioErrore(error))
    await onCambio()
    setOccupato(null)
  }

  const crea = (fornitore: string, righe: RigaOrdineNoleggio[]) =>
    esegui(fornitore, () => supabase.from('ordini_noleggio').insert({ evento_id: evento.id, fornitore_id: fornitore, righe, importo: totale(righe) }))

  async function rifai(o: OrdineNoleggio, righe: RigaOrdineNoleggio[]) {
    if (o.stato === 'bozza') return esegui(o.fornitore_id, () => supabase.from('ordini_noleggio').update({ righe, importo: totale(righe) }).eq('id', o.id))
    if (!confirm('L’ordine è già stato inviato: lo annullo e ne preparo uno nuovo da rimandare al fornitore. Procedo?')) return
    await esegui(o.fornitore_id, async () => {
      const a = await supabase.from('ordini_noleggio').update({ stato: 'annullato' }).eq('id', o.id)
      if (a.error || !righe.length) return a
      return supabase.from('ordini_noleggio').insert({ evento_id: evento.id, fornitore_id: o.fornitore_id, righe, importo: totale(righe) })
    })
  }

  async function copia(o: OrdineNoleggio) {
    try {
      await navigator.clipboard.writeText(messaggioOrdine(evento, o.righe))
      setCopiato(o.id)
      setTimeout(() => setCopiato(null), 2500)
    } catch {
      setErrore('Non riesco a copiare il messaggio')
    }
  }

  function conferma(o: OrdineNoleggio) {
    const testo = (importi[o.id] ?? String(o.importo)).replace(',', '.')
    const importo = Number(testo)
    if (!testo.trim() || !Number.isFinite(importo) || importo < 0) return setErrore('Importo non valido')
    void esegui(o.id, () => supabase.from('ordini_noleggio').update({ stato: 'confermato', importo }).eq('id', o.id))
  }

  if (!catalogo.length && !ordini.length) {
    return (
      <section className="mb-4">
        <h2 className="mb-1 text-lg font-semibold">Attrezzature</h2>
        <Scheda className="text-sm text-slate-600">
          Inserisci nel <Link to="/attrezzature" className="text-brand-700 underline">catalogo</Link> l’attrezzatura che hai in magazzino e quella che noleggi: qui vedrai cosa prendere dal magazzino, cosa noleggiare, quanto spendi, e potrai preparare gli ordini.
        </Scheda>
      </section>
    )
  }

  return (
    <section className="mb-4">
      {interni.length > 0 && (
        <>
          <h2 className="mb-1 flex flex-wrap items-baseline gap-x-2 text-lg font-semibold">Dal magazzino <span className="text-sm font-normal text-slate-500">· pezzi di proprietà</span></h2>
          <Scheda className="mb-4 divide-y divide-slate-100 p-2 text-sm">
            {interni.map((u) => (
              <div key={u.attrezzatura.id} className="flex items-center justify-between gap-3 px-2 py-1.5">
                <span className="min-w-0">
                  <span className="block truncate font-medium">{u.attrezzatura.nome}</span>
                  <span className="block text-[13px] text-slate-500">
                    {u.attrezzatura.quantita_propria} di proprietà{u.impegnati > 0 ? ` · ${Math.min(u.impegnati, u.attrezzatura.quantita_propria)} già usati da altri eventi dello stesso giorno` : ''}
                  </span>
                </span>
                <span className="shrink-0 text-right tabular-nums">
                  <span className="block font-semibold">{u.dalMagazzino} {u.attrezzatura.unita}</span>
                  {u.daNoleggiare > 0 && <span className={`block text-[12px] font-medium ${u.attrezzatura.fornitore_id ? 'text-sky-700' : 'text-red-700'}`}>{u.attrezzatura.fornitore_id ? `+${u.daNoleggiare} a noleggio` : `ne mancano ${u.daNoleggiare}`}</span>}
                </span>
              </div>
            ))}
          </Scheda>
        </>
      )}

      <h2 className="mb-1 flex flex-wrap items-baseline gap-x-2 text-lg font-semibold">
        Noleggi <span className="text-sm font-normal text-slate-500">· stima {formatEuro(stimaTotale)}{confermato > 0 ? ` · confermati ${formatEuro(confermato)}` : ''}</span>
      </h2>
      {errore && <div className="mb-2" onClick={() => setErrore('')}><Avviso>{errore}</Avviso></div>}
      {!listaSalvata && <div className="mb-2"><Avviso tipo="info">Salva la lista di carico prima di preparare o aggiornare gli ordini.</Avviso></div>}

      <div className="space-y-3">
        {idFornitori.map((fid) => {
          const f = nomeF.get(fid)
          const righe = perFornitore.get(fid) ?? []
          const o = attivi.find((x) => x.fornitore_id === fid)
          const cambiata = !!o && firma(o.righe) !== firma(righe)
          const mostra = o ? o.righe : righe
          const wa = numeroWhatsapp(f?.telefono ?? null)
          return (
            <Scheda key={fid} className="space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{f?.nome ?? 'Fornitore'}</p>
                  <p className="text-[13px] text-slate-500">{f?.telefono || f?.email ? [f.telefono, f.email].filter(Boolean).join(' · ') : 'Nessun contatto in catalogo'}</p>
                </div>
                {o ? <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${TINTA_STATO[o.stato]}`}>{ETICHETTA_ORDINE_NOLEGGIO[o.stato]}</span>
                  : <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">Da ordinare</span>}
              </div>

              <ul className="divide-y divide-slate-100 text-sm">
                {mostra.map((r) => (
                  <li key={r.attrezzatura_id} className="flex justify-between gap-3 py-1">
                    <span className="min-w-0"><span className="tabular-nums font-medium">{r.quantita}</span> {r.unita} {r.voce}</span>
                    <span className="shrink-0 tabular-nums text-slate-500">{formatEuro(r.quantita * r.costo_unitario)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-semibold">
                <span>{o?.stato === 'confermato' ? 'Importo confermato' : 'Stima'}</span>
                <span className="tabular-nums">{formatEuro(o ? Number(o.importo) : totale(righe))}</span>
              </div>

              {cambiata && (
                <div className="rounded-xl bg-orange-50 p-3 text-sm text-orange-800">
                  {righe.length ? 'La lista di carico è cambiata dopo l’ordine.' : 'Nella lista non c’è più niente di questo fornitore.'}
                  <Bottone variante="secondario" className="mt-2 min-h-9 w-full text-sm" disabled={!listaSalvata} caricamento={occupato === fid}
                    onClick={() => void rifai(o!, righe)}>
                    {o!.stato === 'bozza' ? (righe.length ? 'Aggiorna l’ordine' : 'Svuota l’ordine') : righe.length ? 'Annulla e rifai l’ordine' : 'Annulla l’ordine'}
                  </Bottone>
                </div>
              )}

              {!o && righe.length > 0 && (
                <Bottone className="w-full" disabled={!listaSalvata} caricamento={occupato === fid} onClick={() => void crea(fid, righe)}>Prepara l’ordine</Bottone>
              )}

              {o?.stato === 'bozza' && o.righe.length > 0 && (
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    {wa
                      ? <a className="premibile inline-flex min-h-10 items-center justify-center rounded-full bg-[#34c759] px-4 text-sm font-medium text-white" href={`https://wa.me/${wa}?text=${encodeURIComponent(messaggioOrdine(evento, o.righe))}`} target="_blank" rel="noreferrer">WhatsApp</a>
                      : f?.email
                        ? <a className="premibile inline-flex min-h-10 items-center justify-center rounded-full bg-[#007aff] px-4 text-sm font-medium text-white" href={`mailto:${f.email}?subject=${encodeURIComponent(`Noleggio per ${evento.nome}`)}&body=${encodeURIComponent(messaggioOrdine(evento, o.righe))}`}>Email</a>
                        : <span className="inline-flex min-h-10 items-center justify-center rounded-full bg-slate-100 px-3 text-center text-xs text-slate-500">Nessun contatto</span>}
                    <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => void copia(o)}>{copiato === o.id ? 'Copiato ✓' : 'Copia testo'}</Bottone>
                  </div>
                  {wa && f?.email && <a className="block text-center text-sm text-brand-700 underline" href={`mailto:${f.email}?subject=${encodeURIComponent(`Noleggio per ${evento.nome}`)}&body=${encodeURIComponent(messaggioOrdine(evento, o.righe))}`}>oppure via email</a>}
                  <Bottone variante="fantasma" className="min-h-10 w-full text-sm" caricamento={occupato === o.id}
                    onClick={() => void esegui(o.id, () => supabase.from('ordini_noleggio').update({ stato: 'inviato' }).eq('id', o.id))}>L’ho inviato ✓</Bottone>
                </div>
              )}

              {(o?.stato === 'inviato' || (o?.stato === 'confermato' && importi[o.id] !== undefined)) && (
                <form className="flex items-end gap-2" onSubmit={(e) => { e.preventDefault(); conferma(o) }}>
                  <label className="min-w-0 flex-1 text-sm">
                    <span className="mb-1 block text-xs text-slate-500">Importo confermato dal fornitore (€)</span>
                    <Input inputMode="decimal" className="min-h-10" value={importi[o.id] ?? String(o.importo)} onChange={(e) => setImporti((x) => ({ ...x, [o.id]: e.target.value }))} />
                  </label>
                  <Bottone type="submit" className="min-h-10 text-sm" caricamento={occupato === o.id}>Confermato</Bottone>
                </form>
              )}

              {o && o.stato !== 'bozza' && (
                <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {o.inviato_il && `Inviato ${formatData(o.inviato_il.slice(0, 10), { day: 'numeric', month: 'short' })}`}
                    {o.confermato_il && ` · confermato ${formatData(o.confermato_il.slice(0, 10), { day: 'numeric', month: 'short' })}`}
                  </span>
                  <span className="flex gap-3">
                    {o.stato === 'confermato' && importi[o.id] === undefined && <button type="button" className="underline" onClick={() => setImporti((x) => ({ ...x, [o.id]: String(o.importo) }))}>Correggi importo</button>}
                    <button type="button" className="text-red-700 underline" onClick={() => { if (confirm('Annullare l’ordine? Ricordati di avvisare il fornitore.')) void esegui(o.id, () => supabase.from('ordini_noleggio').update({ stato: 'annullato' }).eq('id', o.id)) }}>Annulla ordine</button>
                  </span>
                </div>
              )}
            </Scheda>
          )
        })}

        {senzaFornitore.length > 0 && (
          <Scheda className="text-sm">
            <p className="font-semibold text-red-700">Mancano pezzi senza fornitore</p>
            <p className="text-slate-600">{senzaFornitore.map((r) => `${r.quantita} ${r.unita} ${r.voce}`).join(', ')}: scegli un fornitore di noleggio nel <Link to="/attrezzature" className="text-brand-700 underline">catalogo</Link>, oppure riduci le quantità.</p>
          </Scheda>
        )}
        {!idFornitori.length && !senzaFornitore.length && (
          <Scheda className="text-sm text-slate-600">{usi.length ? 'Niente da noleggiare: basta il magazzino.' : <>Nessuna voce della lista è collegata al catalogo. Collegale una per una qui sopra, oppure dai alle voci del <Link to="/attrezzature" className="text-brand-700 underline">catalogo</Link> lo stesso nome.</>}</Scheda>
        )}
      </div>
    </section>
  )
}
