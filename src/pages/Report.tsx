import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Avviso, Bottone, Caricamento, Intestazione, Scheda, Statistica, Vuoto } from '../components/ui'
import { formatData, formatEuro, formatOre, formatPercentuale, isoGiorno, oggiIso } from '../lib/format'
import { supabase } from '../lib/supabase'
import type { Azienda, ReportEvento } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'

/**
 * Costi del personale completi? Se ci sono turni confermati senza ore, o il preventivo prevedeva
 * personale ma non risulta nessun compenso, il margine sarebbe gonfiato: lo segnaliamo come parziale
 * e lo teniamo fuori dai totali.
 */
function motivoCostiIncompleti(r: ReportEvento): string | null {
  if (r.turni_senza_ore > 0) return r.turni_senza_ore === 1 ? '1 turno confermato senza ore registrate' : `${r.turni_senza_ore} turni confermati senza ore registrate`
  if (Number(r.costo_personale) === 0 && Number(r.costo_preventivato) > 0) return 'nessun compenso registrato per il personale'
  const n = Number(r.noleggi_da_confermare ?? 0)
  if (n > 0) return n === 1 ? '1 noleggio da confermare' : `${n} noleggi da confermare`
  return null
}

function calcola(r: ReportEvento) {
  const costo = Number(r.costo_personale) + Number(r.costo_rimborsi) + Number(r.costo_noleggi ?? 0)
  const ricavo = Number(r.ricavo)
  const margine = ricavo - costo
  const preventivato = ricavo - Number(r.costo_preventivato)
  const incompleto = motivoCostiIncompleti(r)
  return { costo, ricavo, margine, pct: ricavo > 0 ? (margine / ricavo) * 100 : null, preventivato, scostamento: margine - preventivato, incompleto }
}

/** Riquadro economico nella pagina dell'evento (solo staff). */
export function EconomiaEvento({ r }: { r: ReportEvento }) {
  const c = calcola(r)
  if (!c.ricavo && !c.costo) return null
  return (
    <section className="mt-6">
      <h2 className="mb-2 text-lg font-semibold">Economia dell’evento</h2>
      <Scheda className="space-y-1 text-sm">
        <div className="flex justify-between"><span className="text-slate-500">Ricavo {r.preventivo_numero ? `(preventivo ${r.preventivo_numero})` : ''}</span><span className="tabular-nums">{r.preventivo_id ? formatEuro(c.ricavo) : 'nessun preventivo accettato'}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Compensi registrati ({formatOre(r.ore_lavorate)})</span><span className="tabular-nums">−{formatEuro(r.costo_personale)}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Rimborsi spese</span><span className="tabular-nums">−{formatEuro(r.costo_rimborsi)}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Noleggi confermati</span><span className="tabular-nums">−{formatEuro(r.costo_noleggi ?? 0)}</span></div>
        <div className="flex justify-between border-t border-slate-100 pt-2 font-semibold">
          <span>{c.incompleto ? 'Margine parziale' : 'Margine reale'}</span>
          <span className={`tabular-nums ${c.margine < 0 ? 'text-red-700' : ''}`}>{formatEuro(c.margine)}{c.pct !== null && ` (${formatPercentuale(c.pct)})`}</span>
        </div>
        {r.preventivo_id && !c.incompleto && (
          <p className="text-xs text-slate-500">
            Margine previsto nel preventivo {formatEuro(c.preventivato)} · scostamento{' '}
            <span className={c.scostamento < 0 ? 'text-red-700' : 'text-emerald-700'}>{c.scostamento >= 0 ? '+' : ''}{formatEuro(c.scostamento)}</span>
          </p>
        )}
        {c.incompleto && <p className="text-xs text-orange-700">Costi incompleti ({c.incompleto}): il margine reale sarà più basso. {Number(r.noleggi_da_confermare ?? 0) > 0 ? <>Conferma gli ordini di noleggio dalla <Link to={`/eventi/${r.evento_id}/carico`} className="underline">lista di carico</Link>.</> : 'Registra le ore dei turni per chiuderlo.'}</p>}
      </Scheda>
    </section>
  )
}

function scaricaCsv(nome: string, righe: (string | number)[][]) {
  const cella = (v: string | number) => {
    const s = typeof v === 'number' ? String(Math.round(v * 100) / 100).replace('.', ',') : v
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const url = URL.createObjectURL(new Blob(['﻿' + righe.map((r) => r.map(cella).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
  Object.assign(document.createElement('a'), { href: url, download: nome }).click()
  URL.revokeObjectURL(url)
}

const PERIODI = [
  { id: '90', etichetta: 'Ultimi 90 giorni', giorni: 90 },
  { id: '365', etichetta: 'Ultimo anno', giorni: 365 },
  { id: 'tutto', etichetta: 'Tutto', giorni: null },
] as const

export default function Report() {
  const [periodo, setPeriodo] = useState<(typeof PERIODI)[number]['id']>('90')
  const oggi = oggiIso()
  const dal = useMemo(() => {
    const g = PERIODI.find((p) => p.id === periodo)!.giorni
    return g ? isoGiorno(new Date(Date.now() - g * 86400000)) : null
  }, [periodo])

  const { dati, errore, caricamento } = useDati(async () => {
    let q = supabase.from('report_eventi').select('*').lte('data', oggi).neq('stato', 'annullato').order('data', { ascending: false })
    if (dal) q = q.gte('data', dal)
    const [righe, aziende] = await Promise.all([q, supabase.from('aziende').select('id, nome')])
    return {
      righe: (oppureErrore(righe) as ReportEvento[]).filter((r) => Number(r.ricavo) > 0 || Number(r.costo_personale) > 0 || Number(r.costo_noleggi ?? 0) > 0),
      aziende: new Map((oppureErrore(aziende) as Pick<Azienda, 'id' | 'nome'>[]).map((a) => [a.id, a.nome])),
    }
  }, [dal, oggi])

  const totali = useMemo(() => {
    // Nei totali solo gli eventi con preventivo accettato e costi completi
    const t = { ricavo: 0, costo: 0, margine: 0, completi: 0, incompleti: 0, ricavoEscluso: 0 }
    for (const r of dati?.righe ?? []) {
      const c = calcola(r)
      if (!r.preventivo_id) continue
      if (c.incompleto) {
        t.incompleti++
        t.ricavoEscluso += c.ricavo
        continue
      }
      t.ricavo += c.ricavo
      t.costo += c.costo
      t.margine += c.margine
      t.completi++
    }
    return t
  }, [dati])

  function esporta() {
    scaricaCsv(`report-eventi-${oggi}.csv`, [
      ['Data', 'Evento', 'Cliente', 'Preventivo', 'Ricavo (€)', 'Compensi (€)', 'Rimborsi (€)', 'Noleggi (€)', 'Margine (€)', 'Margine %', 'Margine previsto (€)', 'Ore lavorate', 'Costi'],
      ...(dati?.righe ?? []).map((r) => {
        const c = calcola(r)
        return [r.data, r.nome, (r.azienda_id && dati?.aziende.get(r.azienda_id)) || '', r.preventivo_numero ?? '', c.ricavo, Number(r.costo_personale), Number(r.costo_rimborsi), Number(r.costo_noleggi ?? 0), c.margine, c.pct === null ? '' : Math.round(c.pct * 10) / 10, r.preventivo_id ? c.preventivato : '', Number(r.ore_lavorate), c.incompleto ? `incompleti: ${c.incompleto}` : 'completi']
      }),
    ])
  }

  return (
    <>
      <Intestazione titolo="Report margini" sottotitolo="Ricavi dai preventivi accettati, costi reali da ore e rimborsi" />
      <div className="mb-4 grid grid-cols-3 rounded-[10px] bg-slate-200/80 p-0.5 text-[13px] font-semibold" role="tablist">
        {PERIODI.map((p) => (
          <button key={p.id} role="tab" aria-selected={periodo === p.id} onClick={() => setPeriodo(p.id)} className={`min-h-9 rounded-[8px] ${periodo === p.id ? 'bg-white shadow-md' : 'text-slate-700'}`}>
            {p.etichetta}
          </button>
        ))}
      </div>
      {errore && <Avviso>{errore}</Avviso>}
      {caricamento || !dati ? (
        <Caricamento />
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <Statistica etichetta="Ricavi" valore={<span className="text-xl md:text-2xl">{formatEuro(totali.ricavo)}</span>} />
            <Statistica etichetta="Costi reali" valore={<span className="text-xl md:text-2xl">{formatEuro(totali.costo)}</span>} />
            <div className="col-span-2 md:col-span-1">
              <Statistica
                etichetta="Margine"
                valore={<span className="text-xl md:text-2xl">{totali.ricavo ? `${formatPercentuale((totali.margine / totali.ricavo) * 100)} · ${formatEuro(totali.margine)}` : '—'}</span>}
              />
            </div>
          </div>
          <p className="text-[13px] text-slate-500">
            {totali.completi === 1 ? 'Calcolato su 1 evento' : `Calcolato sui ${totali.completi} eventi`} con preventivo accettato e costi completi. Gli eventi senza preventivo mostrano solo i costi.
          </p>
          {totali.incompleti > 0 && (
            <Avviso tipo="info">
              {totali.incompleti === 1 ? '1 evento è escluso' : `${totali.incompleti} eventi sono esclusi`} dal margine perché i costi del personale non sono completi (ricavi esclusi {formatEuro(totali.ricavoEscluso)}). Registra le ore dei turni per includerli.
            </Avviso>
          )}
          {dati.righe.length > 0 && <Bottone variante="secondario" className="min-h-10 text-sm" onClick={esporta}>Esporta CSV</Bottone>}
          {dati.righe.length === 0 ? (
            <Vuoto titolo="Nessun evento con ricavi o costi nel periodo" testo="Collega un preventivo accettato all’evento (pulsante “Crea evento”) e registra le ore." />
          ) : (
            <ul className="space-y-2">
              {dati.righe.map((r) => {
                const c = calcola(r)
                return (
                  <li key={r.evento_id}>
                    <Link to={`/eventi/${r.evento_id}`} className="premibile block rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm text-slate-500">{formatData(r.data)}{r.azienda_id && ` · ${dati.aziende.get(r.azienda_id) ?? ''}`}</p>
                          <p className="truncate font-semibold">{r.nome}</p>
                          <p className="text-sm text-slate-500">
                            {r.preventivo_id ? `Ricavo ${formatEuro(c.ricavo)}` : 'Senza preventivo'} · costi {formatEuro(c.costo)}
                          </p>
                          {c.incompleto && <p className="text-xs text-orange-700">{c.incompleto}</p>}
                        </div>
                        {r.preventivo_id && (
                          <div className="shrink-0 text-right">
                            <p className={`font-semibold tabular-nums ${c.incompleto ? 'text-slate-400' : c.margine < 0 ? 'text-red-700' : ''}`}>{formatEuro(c.margine)}</p>
                            {c.incompleto ? <p className="text-xs font-medium text-orange-700">margine parziale</p> : <p className="text-xs text-slate-500">{formatPercentuale(c.pct)}</p>}
                          </div>
                        )}
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </>
  )
}
