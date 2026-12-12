import { Link } from 'react-router-dom'
import { Avviso, Caricamento, Intestazione, Vuoto } from '../components/ui'
import { formatData, formatOra, isoGiorno, oggiIso } from '../lib/format'
import { supabase } from '../lib/supabase'
import type { Copertura as CoperturaEvento, CoperturaFabbisogno, Evento } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'

const GIORNI = 14

type Semaforo = 'pieno' | 'in_corso' | 'scoperto' | 'da_definire'
const PALLINO: Record<Semaforo, string> = {
  pieno: 'bg-[#34c759]',
  in_corso: 'bg-[#ff9500]',
  scoperto: 'bg-[#ff3b30]',
  da_definire: 'bg-slate-300',
}

function semaforo(righe: CoperturaFabbisogno[], totale: CoperturaEvento | undefined): Semaforo {
  if (righe.length) {
    if (righe.every((r) => r.scoperti === 0)) return 'pieno'
    if (righe.some((r) => r.scoperti > r.in_attesa_risposta)) return 'scoperto'
    return 'in_corso'
  }
  if (!totale?.richiesti) return 'da_definire'
  if (totale.mancanti === 0) return 'pieno'
  return totale.mancanti > totale.in_attesa ? 'scoperto' : 'in_corso'
}

/** Copertura del personale nei prossimi 14 giorni, evento per evento e mansione per mansione. */
export default function Copertura() {
  const oggi = oggiIso()
  const fino = isoGiorno(new Date(Date.now() + GIORNI * 86400000))

  const { dati, errore, caricamento } = useDati(async () => {
    await supabase.rpc('avanza_campagne', { p_evento: null })
    const eventi = oppureErrore(await supabase.from('eventi').select('*').eq('stato', 'pianificato').gte('data', oggi).lte('data', fino).order('data').order('ora_inizio')) as Evento[]
    const ids = eventi.map((e) => e.id)
    if (!ids.length) return { eventi, righe: new Map<string, CoperturaFabbisogno[]>(), totali: new Map<string, CoperturaEvento>() }
    const [righe, totali] = await Promise.all([
      supabase.from('copertura_fabbisogno').select('*').in('evento_id', ids).order('ora_inizio'),
      supabase.from('eventi_copertura').select('*').in('evento_id', ids),
    ])
    const perEvento = new Map<string, CoperturaFabbisogno[]>()
    for (const r of oppureErrore(righe) as CoperturaFabbisogno[]) perEvento.set(r.evento_id, [...(perEvento.get(r.evento_id) ?? []), r])
    return { eventi, righe: perEvento, totali: new Map((oppureErrore(totali) as CoperturaEvento[]).map((t) => [t.evento_id, t])) }
  }, [oggi, fino])

  if (caricamento) return <Caricamento />
  const eventi = dati?.eventi ?? []
  const scoperti = eventi.filter((e) => semaforo(dati!.righe.get(e.id) ?? [], dati!.totali.get(e.id)) === 'scoperto').length

  return (
    <>
      <Intestazione
        titolo="Copertura"
        sottotitolo={eventi.length ? `Prossimi ${GIORNI} giorni · ${scoperti ? `${scoperti} ${scoperti === 1 ? 'evento scoperto' : 'eventi scoperti'}` : 'nessun evento scoperto'}` : undefined}
        azione={<Link to="/gruppi" className="premibile inline-flex min-h-11 items-center rounded-full bg-slate-200/70 px-4 text-[15px] font-medium md:min-h-10">Gruppi</Link>}
      />
      {errore && <Avviso>{errore}</Avviso>}
      {!eventi.length ? (
        <Vuoto titolo="Nessun evento nei prossimi 14 giorni" />
      ) : (
        <ul className="space-y-3">
          {eventi.map((e) => {
            const righe = dati!.righe.get(e.id) ?? []
            const tot = dati!.totali.get(e.id)
            const s = semaforo(righe, tot)
            return (
              <li key={e.id}>
                <Link to={`/eventi/${e.id}`} className="premibile block rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
                  <div className="flex items-start gap-3">
                    <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${PALLINO[s]}`} aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium text-slate-500 capitalize">{formatData(e.data, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                      <p className="truncate font-semibold">{e.nome}</p>
                      {righe.length > 0 ? (
                        <ul className="mt-2 space-y-1 text-[14px]">
                          {righe.map((r) => (
                            <li key={r.fabbisogno_id} className="flex items-center justify-between gap-3">
                              <span className="min-w-0 truncate">{r.mansione} <span className="text-slate-400">{formatOra(r.ora_inizio)}–{formatOra(r.ora_fine)}</span></span>
                              <span className={`shrink-0 tabular-nums ${r.scoperti === 0 ? 'text-green-700' : r.scoperti > r.in_attesa_risposta ? 'font-semibold text-red-700' : 'text-orange-700'}`}>
                                {r.confermati}/{r.richiesti}
                                {r.in_attesa_risposta > 0 && <span className="font-normal text-slate-500"> · {r.in_attesa_risposta} in attesa</span>}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : tot?.richiesti ? (
                        <p className="mt-1 text-[14px] text-slate-600">{tot.confermati}/{tot.richiesti} confermati{tot.in_attesa ? ` · ${tot.in_attesa} in attesa` : ''} · mansioni non indicate</p>
                      ) : (
                        <p className="mt-1 text-[14px] text-slate-500">Personale da definire</p>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
