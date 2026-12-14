// Le parti di un evento (dati, personale, gruppo, ordine, sala, carico, documenti,
// preventivo) con lo stato di ciascuna: in Home sotto il calendario e nella scheda evento.
import { Link } from 'react-router-dom'
import { vociStato, type Completezza, type SorgenteStato } from '../lib/statoEvento'
import { supabase } from '../lib/supabase'
import type { Copertura, Evento } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'
import { Avviso, Spinner } from './ui'

/**
 * Le parti dell'evento con ✓ / linea gialla / ✕, ognuna porta alla sua pagina.
 * In Home c'è anche il pulsante per aprire l'evento; nella scheda evento no (`inScheda`).
 */
export function PartiEvento({ evento, inScheda = false }: { evento: Evento; inScheda?: boolean }) {
  const id = evento.id
  const { dati, errore, caricamento } = useDati(async (): Promise<SorgenteStato> => {
    const [cop, ordine, sopr, carico, doc, prev, cons] = await Promise.all([
      supabase.from('eventi_copertura').select('*').eq('evento_id', id).maybeSingle(),
      supabase.from('ordini_servizio').select('menu, scaletta, ospiti_adulti').eq('evento_id', id).maybeSingle(),
      supabase.from('sopralluoghi').select('id, allestimento').eq('evento_id', id).order('created_at', { ascending: false }),
      supabase.from('liste_carico').select('voci').eq('evento_id', id).maybeSingle(),
      supabase.from('documenti_evento').select('tipo').eq('evento_id', id),
      supabase.from('preventivi').select('id, stato').eq('evento_id', id).order('created_at', { ascending: false }),
      supabase.from('consuntivi_evento').select('evento_id').eq('evento_id', id).maybeSingle(),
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
      consuntivoChiuso: !!oppureErrore(cons),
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
      {!inScheda && <div className="px-3.5 pb-3.5">
        <Link to={`/eventi/${id}`} className="premibile flex min-h-11 items-center justify-center rounded-xl bg-brand-600 text-[15px] font-semibold text-white">
          Apri l’evento
        </Link>
      </div>}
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
