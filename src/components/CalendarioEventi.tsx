// Calendario della Home: i giorni con eventi colorati (verde confermato, arancione da
// confermare, rosso annullato). Toccando un giorno sale una tendina con gli eventi e, per
// ciascuno, cosa è completo (✓ verde), cosa è a metà (linea gialla) e cosa manca (✕).
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { apreFoglio, chiudeFoglio, sfuma } from '../lib/animazioni'
import { dataLocale, formatData, intervalloOre, isoGiorno, oggiIso } from '../lib/format'
import {
  STILE_COLORE, coloreEvento, coloreGiorno, vociStato,
  type ColoreEvento, type Completezza, type SorgenteStato,
} from '../lib/statoEvento'
import { supabase } from '../lib/supabase'
import type { Copertura, Evento, StatoPreventivo } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'
import { Avviso, Spinner } from './ui'

const GIORNI = ['L', 'M', 'M', 'G', 'V', 'S', 'D']

/** Primo giorno del mese di `iso`, in formato AAAA-MM-01 */
const inizioMese = (iso: string) => iso.slice(0, 8) + '01'

function spostaMese(iso: string, delta: number) {
  const d = dataLocale(inizioMese(iso))
  d.setMonth(d.getMonth() + delta)
  return isoGiorno(d)
}

/** Le caselle del mese, a partire dal lunedì: null sono i vuoti prima del giorno 1 */
function caselle(mese: string): (string | null)[] {
  const primo = dataLocale(mese)
  const vuoti = (primo.getDay() + 6) % 7
  const giorni = new Date(primo.getFullYear(), primo.getMonth() + 1, 0).getDate()
  const out: (string | null)[] = Array(vuoti).fill(null)
  for (let g = 1; g <= giorni; g++) out.push(isoGiorno(new Date(primo.getFullYear(), primo.getMonth(), g)))
  return out
}

interface EventoColorato extends Evento {
  colore: ColoreEvento
}

export default function CalendarioEventi() {
  const oggi = oggiIso()
  const [mese, setMese] = useState(inizioMese(oggi))
  const [giorno, setGiorno] = useState<string | null>(null)
  const griglia = useMemo(() => caselle(mese), [mese])
  const fineMese = griglia[griglia.length - 1]!

  const { dati, errore, caricamento } = useDati(async () => {
    const eventi = oppureErrore(await supabase.from('eventi').select('*').gte('data', mese).lte('data', fineMese).order('data').order('ora_inizio')) as Evento[]
    const prev = eventi.length
      ? (oppureErrore(await supabase.from('preventivi').select('evento_id, stato').in('evento_id', eventi.map((e) => e.id))) as { evento_id: string; stato: StatoPreventivo }[])
      : []
    return eventi.map((e): EventoColorato => ({ ...e, colore: coloreEvento(e, prev.filter((p) => p.evento_id === e.id).map((p) => p.stato)) }))
  }, [mese, fineMese])

  const perGiorno = useMemo(() => {
    const m = new Map<string, EventoColorato[]>()
    for (const e of dati ?? []) m.set(e.data, [...(m.get(e.data) ?? []), e])
    return m
  }, [dati])

  const titolo = formatData(mese, { month: 'long', year: 'numeric' })
  const conteggi = (['confermato', 'forse', 'annullato'] as ColoreEvento[]).map((c) => [c, (dati ?? []).filter((e) => e.colore === c).length] as const)

  return (
    <section aria-label="Calendario eventi" className="rounded-[22px] bg-white p-3.5 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <button type="button" onClick={() => setMese(spostaMese(mese, -1))} aria-label="Mese precedente"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-xl text-slate-600 hover:bg-slate-100">‹</button>
        <button type="button" onClick={() => setMese(inizioMese(oggi))} className="min-h-11 px-2 text-[19px] font-bold capitalize" title="Torna a oggi">
          {titolo}
        </button>
        <button type="button" onClick={() => setMese(spostaMese(mese, 1))} aria-label="Mese successivo"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-xl text-slate-600 hover:bg-slate-100">›</button>
      </div>

      <div className="grid grid-cols-7 text-center text-[12px] font-semibold text-slate-400" aria-hidden="true">
        {GIORNI.map((g, i) => <span key={i} className="py-1">{g}</span>)}
      </div>
      <div className={`grid grid-cols-7 gap-y-1 text-center transition-opacity ${caricamento ? 'opacity-50' : ''}`}>
        {griglia.map((g, i) => {
          if (!g) return <span key={`v${i}`} />
          const ev = perGiorno.get(g) ?? []
          const colore = coloreGiorno(ev.map((e) => e.colore))
          const eOggi = g === oggi
          const n = Number(g.slice(8))
          return (
            <button
              key={g}
              type="button"
              disabled={!ev.length}
              onClick={() => setGiorno(g)}
              aria-label={`${formatData(g, { weekday: 'long', day: 'numeric', month: 'long' })}${ev.length ? `: ${ev.length} ${ev.length === 1 ? 'evento' : 'eventi'}` : ''}`}
              className="group flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl disabled:cursor-default enabled:hover:bg-slate-50 enabled:active:bg-slate-100"
            >
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[15px] tabular-nums ${
                colore ? `${STILE_COLORE[colore].pieno} font-semibold` : eOggi ? 'font-semibold text-brand-600 ring-2 ring-brand-600' : 'text-slate-700'
              } ${colore && eOggi ? 'ring-2 ring-slate-900 ring-offset-2' : ''}`}>
                {n}
              </span>
              <span className="flex h-1.5 gap-0.5" aria-hidden="true">
                {ev.length > 1 && ev.slice(0, 4).map((e) => <span key={e.id} className={`h-1.5 w-1.5 rounded-full ${STILE_COLORE[e.colore].punto}`} />)}
              </span>
            </button>
          )
        })}
      </div>

      {errore && <div className="mt-2"><Avviso>{errore}</Avviso></div>}

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-100 pt-3 text-[13px] text-slate-600">
        {conteggi.map(([c, n]) => (
          <span key={c} className="inline-flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${STILE_COLORE[c].punto}`} aria-hidden="true" />
            {STILE_COLORE[c].etichetta} <span className="font-semibold text-slate-900 tabular-nums">{n}</span>
          </span>
        ))}
      </div>

      {giorno && <TendinaGiorno giorno={giorno} eventi={perGiorno.get(giorno) ?? []} onChiudi={() => setGiorno(null)} />}
    </section>
  )
}

/** Tendina dal basso con gli eventi del giorno; con un solo evento la lista è già aperta */
function TendinaGiorno({ giorno, eventi, onChiudi }: { giorno: string; eventi: EventoColorato[]; onChiudi: () => void }) {
  const sfondo = useRef<HTMLDivElement>(null)
  const foglio = useRef<HTMLDivElement>(null)
  const chiudi = () => chiudeFoglio(foglio.current, sfondo.current, onChiudi)
  const [aperto, setAperto] = useState<string | null>(eventi.length === 1 ? eventi[0].id : null)

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && chiudeFoglio(foglio.current, sfondo.current, onChiudi)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onChiudi])
  useEffect(() => {
    sfuma(sfondo.current)
    apreFoglio(foglio.current)
  }, [])

  return (
    <div ref={sfondo} className="fixed inset-0 z-40 flex items-end justify-center bg-black/30 md:items-center print:hidden" onClick={chiudi}>
      <div
        ref={foglio}
        role="dialog"
        aria-modal="true"
        aria-label={`Eventi del ${formatData(giorno, { day: 'numeric', month: 'long' })}`}
        className="pb-safe flex max-h-[85vh] w-full max-w-md flex-col rounded-t-[28px] bg-slate-50 shadow-2xl md:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 pt-3">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 md:hidden" />
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="text-[17px] font-semibold capitalize">{formatData(giorno, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            <button type="button" onClick={chiudi} className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200/80 text-sm text-slate-600 hover:bg-slate-200" aria-label="Chiudi">✕</button>
          </div>
        </div>
        <ul className="space-y-2.5 overflow-y-auto px-4 pb-4">
          {eventi.map((e) => (
            <li key={e.id} className="overflow-hidden rounded-[18px] bg-white shadow-sm">
              <button type="button" onClick={() => setAperto(aperto === e.id ? null : e.id)} aria-expanded={aperto === e.id}
                className="flex w-full items-center gap-3 p-3.5 text-left">
                <span className={`h-3 w-3 shrink-0 rounded-full ${STILE_COLORE[e.colore].punto}`} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-[16px] font-semibold ${e.colore === 'annullato' ? 'text-slate-400 line-through' : ''}`}>{e.nome}</span>
                  <span className="block truncate text-[13px] text-slate-500">
                    {STILE_COLORE[e.colore].etichetta}
                    {intervalloOre(e.ora_inizio, e.ora_fine) && ` · ${intervalloOre(e.ora_inizio, e.ora_fine)}`}
                    {e.luogo && ` · ${e.luogo}`}
                  </span>
                </span>
                <span aria-hidden="true" className={`text-slate-400 transition-transform ${aperto === e.id ? 'rotate-90' : ''}`}>›</span>
              </button>
              {aperto === e.id && <StatoEvento evento={e} />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Le parti dell'evento con ✓ / linea gialla / ✕, ognuna porta alla sua pagina */
function StatoEvento({ evento }: { evento: Evento }) {
  const id = evento.id
  const { dati, errore, caricamento } = useDati(async (): Promise<SorgenteStato> => {
    const [cop, ordine, sopr, carico, doc, prev] = await Promise.all([
      supabase.from('eventi_copertura').select('*').eq('evento_id', id).maybeSingle(),
      supabase.from('ordini_servizio').select('menu, scaletta, ospiti_adulti').eq('evento_id', id).maybeSingle(),
      supabase.from('sopralluoghi').select('id, allestimento').eq('evento_id', id).order('created_at', { ascending: false }),
      supabase.from('liste_carico').select('voci').eq('evento_id', id).maybeSingle(),
      supabase.from('documenti_evento').select('tipo').eq('evento_id', id),
      supabase.from('preventivi').select('id, stato').eq('evento_id', id).order('created_at', { ascending: false }),
    ])
    const sopralluoghi = oppureErrore(sopr) as { id: string; allestimento: unknown }[]
    const conSala = sopralluoghi.find((s) => s.allestimento) ?? sopralluoghi[0]
    const voci = (oppureErrore(carico) as { voci: { caricato?: boolean }[] } | null)?.voci ?? []
    return {
      evento,
      copertura: oppureErrore(cop) as Copertura | null,
      ordine: oppureErrore(ordine) as SorgenteStato['ordine'],
      sopralluogo: conSala ? { id: conSala.id, allestimento: !!conSala.allestimento } : null,
      carico: voci.length ? { totale: voci.length, caricate: voci.filter((v) => v.caricato).length } : null,
      documenti: (oppureErrore(doc) as { tipo: string }[]).map((d) => d.tipo),
      preventivi: oppureErrore(prev) as SorgenteStato['preventivi'],
    }
  }, [id])

  if (caricamento) return <div className="flex justify-center pb-4"><Spinner piccolo /></div>
  if (errore || !dati) return <div className="px-3.5 pb-3.5"><Avviso>{errore || 'Non riesco a leggere l’evento'}</Avviso></div>

  const voci = vociStato(dati)
  const complete = voci.filter((v) => v.stato === 'completo').length
  return (
    <div className="border-t border-slate-100">
      <div className="flex items-center gap-2 px-3.5 pt-2.5 text-[13px] text-slate-500">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
          <span className="block h-full rounded-full bg-[#34c759]" style={{ width: `${(complete / voci.length) * 100}%` }} />
        </span>
        <span className="tabular-nums">{complete}/{voci.length} complete</span>
      </div>
      <ul className="py-1">
        {voci.map((v) => (
          <li key={v.chiave}>
            <Link to={v.to} className="flex min-h-12 items-center gap-3 px-3.5 py-2 hover:bg-slate-50 active:bg-slate-100">
              <Segno stato={v.stato} />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium">{v.etichetta}</span>
                <span className="block truncate text-[13px] text-slate-500">{v.dettaglio}</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">›</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="px-3.5 pb-3.5">
        <Link to={`/eventi/${id}`} className="premibile flex min-h-11 items-center justify-center rounded-xl bg-brand-600 text-[15px] font-semibold text-white">
          Apri l’evento
        </Link>
      </div>
    </div>
  )
}

const ETICHETTA_SEGNO: Record<Completezza, string> = { completo: 'Completo', parziale: 'Mancano delle informazioni', mancante: 'Da inserire' }

function Segno({ stato }: { stato: Completezza }) {
  const forma =
    stato === 'completo' ? <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#34c759] text-[13px] font-bold text-white">✓</span>
      : stato === 'parziale' ? <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ffcc00]/20"><span className="h-1 w-3.5 rounded-full bg-[#ffcc00]" /></span>
        : <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ff3b30] text-[12px] font-bold text-white">✕</span>
  return <span className="shrink-0" role="img" aria-label={ETICHETTA_SEGNO[stato]} title={ETICHETTA_SEGNO[stato]}>{forma}</span>
}
