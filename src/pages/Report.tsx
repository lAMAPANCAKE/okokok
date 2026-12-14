import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { usePermessi } from '../auth/AuthProvider'
import { Link, useLocation } from 'react-router-dom'
import { AreaTesto, Avviso, Bottone, Campo, Caricamento, Input, Intestazione, Scheda, Select, Statistica, Vuoto } from '../components/ui'
import { formatData, formatEuro, formatOre, formatPercentuale, isoGiorno, nomeCompleto, oggiIso } from '../lib/format'
import { messaggioErrore, supabase } from '../lib/supabase'
import { ETICHETTA_CATEGORIA, type Azienda, type CategoriaVariazione, type ConsuntivoEvento, type Evento, type ReportEvento, type TipoVariazione, type VariazioneEvento } from '../lib/types'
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
  const chiuso = !!r.consuntivo_chiuso_il
  // Con il consuntivo chiuso valgono i numeri congelati alla chiusura
  const costo = chiuso ? Number(r.consuntivo_costo)
    : Number(r.costo_personale) + Number(r.costo_rimborsi) + Number(r.costo_noleggi ?? 0) + Number(r.variazioni_costo ?? 0)
  const ricavo = chiuso ? Number(r.consuntivo_ricavo) : Number(r.ricavo) + Number(r.variazioni_ricavo ?? 0)
  const margine = ricavo - costo
  // Il margine previsto è quello del preventivo, senza le variazioni successive
  const preventivato = Number(r.ricavo) - Number(r.costo_preventivato)
  const incompleto = chiuso ? null : motivoCostiIncompleti(r)
  return { costo, ricavo, margine, pct: ricavo > 0 ? (margine / ricavo) * 100 : null, preventivato, scostamento: margine - preventivato, incompleto, chiuso }
}

/** I conti nella pagina dell'evento (solo staff): riepilogo, variazioni e consuntivo. */
export function EconomiaEvento({ r, evento, onCambiato }: { r: ReportEvento; evento: Evento; onCambiato: () => void }) {
  const { isAdmin } = usePermessi()
  const [aggiungi, setAggiungi] = useState(false)
  const [chiusura, setChiusura] = useState(false)
  const [errore, setErrore] = useState('')
  const { dati, ricarica } = useDati(async () => {
    const [v, c] = await Promise.all([
      supabase.from('variazioni_evento').select('*').eq('evento_id', evento.id).order('data').order('created_at'),
      supabase.from('consuntivi_evento').select('*').eq('evento_id', evento.id).maybeSingle(),
    ])
    const variazioni = oppureErrore(v) as VariazioneEvento[]
    const consuntivo = oppureErrore(c) as ConsuntivoEvento | null
    const ids = [...new Set([...variazioni.map((x) => x.creato_da), consuntivo?.chiuso_da].filter((x): x is string => !!x))]
    const persone = ids.length ? (oppureErrore(await supabase.from('profiles').select('id, nome, cognome').in('id', ids)) as { id: string; nome: string; cognome: string }[]) : []
    return { variazioni, consuntivo, nomi: new Map(persone.map((p) => [p.id, nomeCompleto(p)])) }
  }, [evento.id])

  async function aggiorna() {
    await ricarica()
    onCambiato()
  }

  // Dal link "Consuntivo" si scende ai conti appena sono caricati
  const { hash } = useLocation()
  const caricati = !!dati
  useEffect(() => {
    if (caricati && hash === '#conti') document.getElementById('conti')?.scrollIntoView({ behavior: 'smooth' })
  }, [caricati, hash])

  async function eliminaVariazione(id: string) {
    if (!confirm('Eliminare questa variazione?')) return
    setErrore('')
    const { error } = await supabase.from('variazioni_evento').delete().eq('id', id)
    if (error) return setErrore(messaggioErrore(error))
    await aggiorna()
  }

  async function riapri() {
    if (!confirm('Riaprire il consuntivo? I conti torneranno a seguire ore, rimborsi, noleggi e variazioni.')) return
    setErrore('')
    const { error } = await supabase.from('consuntivi_evento').delete().eq('evento_id', evento.id)
    if (error) return setErrore(messaggioErrore(error))
    await aggiorna()
  }

  if (!dati) return null
  const c = calcola(r)
  const cons = dati.consuntivo
  // Con il consuntivo chiuso le voci sono quelle congelate alla chiusura
  const d = (cons?.dettaglio ?? {}) as Record<string, number | string | null>
  const voce = (chiave: string, vivo: number) => (cons ? Number(d[chiave] ?? 0) : vivo)
  const ricavoPreventivo = voce('ricavo_preventivo', Number(r.ricavo))
  const varRicavo = voce('variazioni_ricavo', Number(r.variazioni_ricavo ?? 0))
  const varCosto = voce('variazioni_costo', Number(r.variazioni_costo ?? 0))
  const segno = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${formatEuro(Math.abs(n))}`

  return (
    <section id="conti" className="mt-8 scroll-mt-20 space-y-3" aria-label="Conti dell'evento">
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] font-bold">Conti dell’evento</h2>
        {cons && <span className="rounded-full bg-[#34c759] px-3 py-1 text-[13px] font-semibold text-white">✓ Consuntivo chiuso</span>}
      </div>

      <Scheda className="space-y-1.5 text-[15px]">
        <Riga etichetta={`Ricavo da preventivo${r.preventivo_numero ? ` ${r.preventivo_numero}` : ''}`} valore={r.preventivo_id || cons ? formatEuro(ricavoPreventivo) : 'nessun preventivo accettato'} />
        {varRicavo !== 0 && <Riga etichetta="Variazioni al prezzo" valore={segno(varRicavo)} tinta={varRicavo > 0 ? 'text-[#248a3d]' : 'text-red-700'} />}
        <Riga etichetta="Ricavo finale" valore={formatEuro(c.ricavo)} forte />
        <div className="my-1 border-t border-slate-100" />
        <Riga etichetta={`Compensi (${formatOre(voce('ore_lavorate', Number(r.ore_lavorate)))})`} valore={`−${formatEuro(voce('personale', Number(r.costo_personale)))}`} />
        <Riga etichetta="Rimborsi spese" valore={`−${formatEuro(voce('rimborsi', Number(r.costo_rimborsi)))}`} />
        <Riga etichetta="Noleggi confermati" valore={`−${formatEuro(voce('noleggi', Number(r.costo_noleggi ?? 0)))}`} />
        {varCosto !== 0 && <Riga etichetta="Altri costi (variazioni)" valore={varCosto > 0 ? `−${formatEuro(varCosto)}` : `+${formatEuro(-varCosto)}`} />}
        <Riga etichetta="Costi totali" valore={`−${formatEuro(c.costo)}`} forte />
        <div className="flex justify-between border-t border-slate-200 pt-2 text-[17px] font-bold">
          <span>{cons ? 'Margine finale' : c.incompleto ? 'Margine parziale' : 'Margine reale'}</span>
          <span className={`tabular-nums ${c.margine < 0 ? 'text-red-700' : ''}`}>{formatEuro(c.margine)}{c.pct !== null && ` (${formatPercentuale(c.pct)})`}</span>
        </div>
        {r.preventivo_id && !c.incompleto && (
          <p className="text-[13px] text-slate-500">
            Margine previsto nel preventivo {formatEuro(c.preventivato)} · scostamento{' '}
            <span className={c.scostamento < 0 ? 'text-red-700' : 'text-[#248a3d]'}>{c.scostamento >= 0 ? '+' : ''}{formatEuro(c.scostamento)}</span>
          </p>
        )}
        {c.incompleto && <p className="text-[13px] text-orange-700">Costi incompleti ({c.incompleto}): il margine reale sarà più basso. {Number(r.noleggi_da_confermare ?? 0) > 0 ? <>Conferma gli ordini di noleggio dalla <Link to={`/eventi/${r.evento_id}/carico`} className="underline">lista di carico</Link>.</> : 'Registra le ore dei turni per chiuderlo.'}</p>}
      </Scheda>

      <Scheda className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[17px] font-semibold">Variazioni dopo il preventivo</h3>
            <p className="text-[13px] text-slate-500">Ospiti in più, servizi aggiunti, sconti, spese non previste.</p>
          </div>
          {!cons && !aggiungi && <Bottone variante="secondario" className="min-h-10 shrink-0 text-sm" onClick={() => setAggiungi(true)}>+ Variazione</Bottone>}
        </div>
        {aggiungi && <ModuloVariazione eventoId={evento.id} onChiudi={() => setAggiungi(false)} onSalvato={async () => { setAggiungi(false); await aggiorna() }} />}
        {dati.variazioni.length === 0 ? (
          !aggiungi && <p className="text-[14px] text-slate-500">Nessuna variazione: il prezzo è quello del preventivo.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {dati.variazioni.map((v) => (
              <li key={v.id} className="flex items-start gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-medium">{v.descrizione}</p>
                  <p className="text-[13px] text-slate-500">
                    {formatData(v.data)} · {v.tipo === 'ricavo' ? 'Prezzo al cliente' : 'Costo'} · {ETICHETTA_CATEGORIA[v.categoria]}
                    {v.creato_da && dati.nomi.get(v.creato_da) && ` · ${dati.nomi.get(v.creato_da)}`}
                  </p>
                </div>
                <span className={`shrink-0 text-[15px] font-semibold tabular-nums ${(v.tipo === 'ricavo') === (Number(v.importo) > 0) ? 'text-[#248a3d]' : 'text-red-700'}`}>
                  {v.tipo === 'ricavo' ? segno(Number(v.importo)) : segno(-Number(v.importo))}
                </span>
                {!cons && (
                  <button type="button" onClick={() => void eliminaVariazione(v.id)} aria-label={`Elimina la variazione ${v.descrizione}`}
                    className="-mr-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-red-700">✕</button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Scheda>

      <Scheda className="space-y-2">
        <h3 className="text-[17px] font-semibold">Consuntivo</h3>
        {cons ? (
          <>
            <p className="text-[14px] text-slate-600">
              Chiuso il {formatData(cons.chiuso_il.slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' })}
              {cons.chiuso_da && dati.nomi.get(cons.chiuso_da) && ` da ${dati.nomi.get(cons.chiuso_da)}`}. I numeri qui sopra sono quelli definitivi.
            </p>
            {cons.note && <p className="text-[14px] whitespace-pre-line text-slate-600">{cons.note}</p>}
            {isAdmin && <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => void riapri()}>Riapri il consuntivo</Bottone>}
          </>
        ) : evento.stato !== 'concluso' ? (
          <p className="text-[14px] text-slate-500">Si chiude quando l’evento è concluso: allora i conti diventano definitivi e le variazioni si bloccano.</p>
        ) : chiusura ? (
          <ModuloChiusura eventoId={evento.id} avviso={c.incompleto} onChiudi={() => setChiusura(false)} onSalvato={async () => { setChiusura(false); await aggiorna() }} />
        ) : (
          <>
            <p className="text-[14px] text-slate-500">L’evento è concluso: controlla ore, rimborsi, noleggi e variazioni, poi chiudi il consuntivo per fissare i conti.</p>
            <Bottone className="w-full" onClick={() => setChiusura(true)}>Chiudi il consuntivo</Bottone>
          </>
        )}
      </Scheda>
      {errore && <Avviso>{errore}</Avviso>}
    </section>
  )
}

function Riga({ etichetta, valore, forte, tinta = '' }: { etichetta: string; valore: string; forte?: boolean; tinta?: string }) {
  return (
    <div className={`flex justify-between gap-3 ${forte ? 'font-semibold' : ''}`}>
      <span className={forte ? '' : 'text-slate-500'}>{etichetta}</span>
      <span className={`shrink-0 tabular-nums ${tinta}`}>{valore}</span>
    </div>
  )
}

function ModuloVariazione({ eventoId, onChiudi, onSalvato }: { eventoId: string; onChiudi: () => void; onSalvato: () => void | Promise<void> }) {
  const [tipo, setTipo] = useState<TipoVariazione>('ricavo')
  const [verso, setVerso] = useState<'su' | 'giu'>('su')
  const [categoria, setCategoria] = useState<CategoriaVariazione>('ospiti')
  const [descrizione, setDescrizione] = useState('')
  const [importo, setImporto] = useState('')
  const [data, setData] = useState(oggiIso())
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)

  async function salva(e: FormEvent) {
    e.preventDefault()
    // "1.250,50" o "1250.5": con la virgola i punti sono migliaia
    const n = Number(importo.includes(',') ? importo.replace(/\./g, '').replace(',', '.') : importo)
    if (!(n > 0)) return setErrore('Scrivi un importo maggiore di zero')
    setErrore('')
    setInvio(true)
    const { error } = await supabase.from('variazioni_evento').insert({
      evento_id: eventoId, tipo, categoria, data, descrizione: descrizione.trim(), importo: verso === 'su' ? n : -n,
    })
    setInvio(false)
    if (error) return setErrore(messaggioErrore(error))
    await onSalvato()
  }

  const versi = tipo === 'ricavo'
    ? [['su', 'Il prezzo sale'], ['giu', 'Il prezzo scende']]
    : [['su', 'Costo in più'], ['giu', 'Costo in meno']]
  return (
    <form onSubmit={salva} className="space-y-3 rounded-2xl bg-slate-50 p-3">
      <div className="grid grid-cols-2 gap-2">
        {([['ricavo', 'Prezzo al cliente'], ['costo', 'Costo']] as const).map(([v, t]) => (
          <button key={v} type="button" onClick={() => { setTipo(v); setCategoria(v === 'ricavo' ? 'ospiti' : 'fornitori') }} aria-pressed={tipo === v}
            className={`min-h-11 rounded-xl text-sm font-medium ${tipo === v ? 'bg-brand-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200'}`}>{t}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {versi.map(([v, t]) => (
          <button key={v} type="button" onClick={() => setVerso(v as 'su' | 'giu')} aria-pressed={verso === v}
            className={`min-h-11 rounded-xl text-sm font-medium ${verso === v ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200'}`}>{t}</button>
        ))}
      </div>
      <Campo etichetta="Cosa è cambiato">
        <Input required value={descrizione} onChange={(e) => setDescrizione(e.target.value)} placeholder={tipo === 'ricavo' ? 'es. 20 ospiti in più' : 'es. ghiaccio extra'} />
      </Campo>
      <div className="grid grid-cols-2 gap-3">
        <Campo etichetta="Importo (€)">
          <Input required inputMode="decimal" value={importo} onChange={(e) => setImporto(e.target.value)} placeholder="0,00" />
        </Campo>
        <Campo etichetta="Categoria">
          <Select value={categoria} onChange={(e) => setCategoria(e.target.value as CategoriaVariazione)}>
            {(Object.keys(ETICHETTA_CATEGORIA) as CategoriaVariazione[]).map((k) => <option key={k} value={k}>{ETICHETTA_CATEGORIA[k]}</option>)}
          </Select>
        </Campo>
      </div>
      <Campo etichetta="Data">
        <Input type="date" required value={data} onChange={(e) => setData(e.target.value)} />
      </Campo>
      {errore && <Avviso>{errore}</Avviso>}
      <div className="flex gap-2">
        <Bottone type="submit" disabled={invio} className="flex-1">{invio ? 'Salvo…' : 'Salva variazione'}</Bottone>
        <Bottone type="button" variante="secondario" onClick={onChiudi}>Annulla</Bottone>
      </div>
    </form>
  )
}

function ModuloChiusura({ eventoId, avviso, onChiudi, onSalvato }: { eventoId: string; avviso: string | null; onChiudi: () => void; onSalvato: () => void | Promise<void> }) {
  const [note, setNote] = useState('')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)
  async function chiudi(e: FormEvent) {
    e.preventDefault()
    setErrore('')
    setInvio(true)
    const { error } = await supabase.rpc('chiudi_consuntivo', { p_evento: eventoId, p_note: note })
    setInvio(false)
    if (error) return setErrore(messaggioErrore(error))
    await onSalvato()
  }
  return (
    <form onSubmit={chiudi} className="space-y-3">
      {avviso && <Avviso>Attenzione, costi incompleti: {avviso}. Se chiudi adesso il margine resterà così.</Avviso>}
      <Campo etichetta="Note (facoltative)">
        <AreaTesto value={note} onChange={(e) => setNote(e.target.value)} placeholder="es. saldo incassato il 20/12, mancia allo staff" />
      </Campo>
      {errore && <Avviso>{errore}</Avviso>}
      <div className="flex gap-2">
        <Bottone type="submit" disabled={invio} className="flex-1">{invio ? 'Chiudo…' : 'Conferma chiusura'}</Bottone>
        <Bottone type="button" variante="secondario" onClick={onChiudi}>Annulla</Bottone>
      </div>
    </form>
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
      ['Data', 'Evento', 'Cliente', 'Preventivo', 'Ricavo (€)', 'Compensi (€)', 'Rimborsi (€)', 'Noleggi (€)', 'Variazioni ricavo (€)', 'Variazioni costo (€)', 'Margine (€)', 'Margine %', 'Margine previsto (€)', 'Ore lavorate', 'Costi', 'Consuntivo'],
      ...(dati?.righe ?? []).map((r) => {
        const c = calcola(r)
        return [r.data, r.nome, (r.azienda_id && dati?.aziende.get(r.azienda_id)) || '', r.preventivo_numero ?? '', c.ricavo, Number(r.costo_personale), Number(r.costo_rimborsi), Number(r.costo_noleggi ?? 0), Number(r.variazioni_ricavo ?? 0), Number(r.variazioni_costo ?? 0), c.margine, c.pct === null ? '' : Math.round(c.pct * 10) / 10, r.preventivo_id ? c.preventivato : '', Number(r.ore_lavorate), c.incompleto ? `incompleti: ${c.incompleto}` : 'completi', c.chiuso ? 'chiuso' : 'aperto']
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
                          {c.chiuso && <p className="text-xs font-medium text-[#248a3d]">✓ Consuntivo chiuso</p>}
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
