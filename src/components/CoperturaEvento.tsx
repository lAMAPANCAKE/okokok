import { useState, type FormEvent } from 'react'
import { formatData, formatEuro, formatOra } from '../lib/format'
import { MANSIONI } from '../lib/personale'
import { messaggioErrore, supabase } from '../lib/supabase'
import type { CoperturaFabbisogno, Evento, Fabbisogno, GruppoPersonale } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'
import { Avviso, Bottone, Campo, Input, Scheda, Select } from './ui'

const ORE_SCADENZA = [2, 6, 12, 24, 48]

const oraBreve = (iso: string) => new Date(iso).toLocaleString('it-IT', { weekday: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })

/** Semaforo: verde pieno, arancio inviti in corso, rosso scoperto senza nessuno che debba rispondere */
function tono(c: CoperturaFabbisogno) {
  if (c.scoperti === 0) return { barra: 'bg-[#34c759]', testo: 'text-green-700', etichetta: 'Coperto' }
  if (c.in_attesa_risposta > 0) return { barra: 'bg-[#ff9500]', testo: 'text-orange-700', etichetta: `Mancano ${c.scoperti}` }
  return { barra: 'bg-[#ff3b30]', testo: 'text-red-700', etichetta: `Scoperti ${c.scoperti}` }
}

const ETICHETTA_CAMPAGNA: Record<string, string> = {
  attiva: 'Inviti in corso',
  completata: 'Inviti completati',
  esaurita: 'Inviti finiti',
  chiusa: 'Inviti chiusi',
}

/**
 * Fabbisogno di personale per mansione e inviti a ondate con scadenza.
 * All'apertura applica le scadenze (avanza_campagne): niente scheduler da configurare.
 */
export function CoperturaEvento({ evento, onCambiato }: { evento: Evento; onCambiato: () => void }) {
  const [modulo, setModulo] = useState<{ tipo: 'fabbisogno'; f?: Fabbisogno } | { tipo: 'inviti'; c: CoperturaFabbisogno } | null>(null)
  const [errore, setErrore] = useState('')
  const [copiato, setCopiato] = useState<string | null>(null)
  const modificabile = evento.stato === 'pianificato'

  const { dati, ricarica } = useDati(async () => {
    if (modificabile) await supabase.rpc('avanza_campagne', { p_evento: evento.id })
    const [cop, fab, gruppi] = await Promise.all([
      supabase.from('copertura_fabbisogno').select('*').eq('evento_id', evento.id).order('ora_inizio').order('mansione'),
      supabase.from('fabbisogno_personale').select('*').eq('evento_id', evento.id),
      supabase.from('gruppi_personale').select('id, nome, descrizione').order('nome'),
    ])
    return {
      copertura: oppureErrore(cop) as CoperturaFabbisogno[],
      fabbisogni: new Map((oppureErrore(fab) as Fabbisogno[]).map((f) => [f.id, f])),
      gruppi: oppureErrore(gruppi) as GruppoPersonale[],
    }
  }, [evento.id])

  async function aggiorna() {
    await ricarica()
    onCambiato()
  }

  async function chiudi(c: CoperturaFabbisogno) {
    if (!c.campagna_id || !confirm(`Chiudere gli inviti per ${c.mansione}? Chi non ha ancora risposto non potrà più accettare.`)) return
    setErrore('')
    const { error } = await supabase.rpc('chiudi_campagna', { p_campagna: c.campagna_id })
    if (error) return setErrore(messaggioErrore(error))
    await aggiorna()
  }

  async function elimina(c: CoperturaFabbisogno) {
    if (!confirm(`Eliminare la mansione “${c.mansione}”? I turni già proposti restano, ma non conteranno più nella copertura.`)) return
    setErrore('')
    if (c.campagna_stato === 'attiva' && c.campagna_id) await supabase.rpc('chiudi_campagna', { p_campagna: c.campagna_id })
    const { error } = await supabase.from('fabbisogno_personale').delete().eq('id', c.fabbisogno_id)
    if (error) return setErrore(messaggioErrore(error))
    await aggiorna()
  }

  async function copiaMessaggio(c: CoperturaFabbisogno) {
    const testo = `Cerchiamo ${c.scoperti} ${c.mansione} per ${evento.nome}, ${formatData(evento.data, { weekday: 'long', day: 'numeric', month: 'long' })}, ore ${formatOra(c.ora_inizio)}–${formatOra(c.ora_fine)}${evento.luogo ? `, ${evento.luogo}` : ''}. Chi è disponibile conferma dall’app nella sezione Turni.`
    try {
      await navigator.clipboard.writeText(testo)
      setCopiato(c.fabbisogno_id)
    } catch {
      setErrore('Non riesco a copiare il messaggio')
    }
  }

  if (!dati) return null
  const { copertura } = dati

  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Copertura per mansione</h2>
        {modificabile && !modulo && (
          <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => setModulo({ tipo: 'fabbisogno' })}>+ Mansione</Bottone>
        )}
      </div>

      {copertura.length === 0 && !modulo && (
        <p className="mb-3 text-sm text-slate-500">
          Indica quante persone servono per mansione (es. 8 camerieri, 2 bartender): potrai invitarle a ondate, prima i tuoi gruppi di fiducia, poi gli altri.
        </p>
      )}

      {modulo?.tipo === 'fabbisogno' && (
        <ModuloFabbisogno evento={evento} esistente={modulo.f} onChiudi={() => setModulo(null)} onSalvato={async () => { setModulo(null); await aggiorna() }} />
      )}

      <ul className="space-y-3">
        {copertura.map((c) => {
          const t = tono(c)
          const pct = (n: number) => `${Math.min(100, (n / Math.max(c.richiesti, 1)) * 100)}%`
          const f = dati.fabbisogni.get(c.fabbisogno_id)
          const invitabile = modificabile && c.scoperti > 0 && c.campagna_stato !== 'attiva'
          return (
            <li key={c.fabbisogno_id}>
              <Scheda className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold">{c.mansione}</p>
                    <p className="text-[13px] text-slate-500">
                      {formatOra(c.ora_inizio)}–{formatOra(c.ora_fine)}
                      {f?.tariffa_proposta !== null && f?.tariffa_proposta !== undefined && ` · ${formatEuro(f.tariffa_proposta)}/h`}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[22px] font-semibold tabular-nums leading-none">{c.confermati}<span className="text-[15px] text-slate-400">/{c.richiesti}</span></p>
                    <p className={`mt-1 text-[12px] font-semibold ${t.testo}`}>{t.etichetta}</p>
                  </div>
                </div>

                <div className="flex h-2 overflow-hidden rounded-full bg-slate-200/70" role="img" aria-label={`${c.confermati} confermati e ${c.in_attesa_risposta} in attesa di risposta su ${c.richiesti}`}>
                  <div className={t.barra} style={{ width: pct(c.confermati) }} />
                  {c.scoperti > 0 && <div className="bg-[#ff9500]/40" style={{ width: pct(Math.min(c.in_attesa_risposta, c.scoperti)) }} />}
                </div>

                <p className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-slate-600">
                  {c.in_attesa_risposta > 0 && <span>{c.in_attesa_risposta} da rispondere{c.prossima_scadenza && ` · scade ${oraBreve(c.prossima_scadenza)}`}</span>}
                  {c.lista_attesa > 0 && <span className="text-sky-700">{c.lista_attesa} in lista d’attesa</span>}
                  {c.rifiutati_scaduti > 0 && <span>{c.rifiutati_scaduti} rifiutati o scaduti</span>}
                  {c.campagna_stato && (
                    <span className={c.campagna_stato === 'esaurita' && c.scoperti > 0 ? 'font-medium text-red-700' : ''}>
                      {ETICHETTA_CAMPAGNA[c.campagna_stato]}{c.campagna_stato === 'attiva' && c.campagna_ondata ? ` · ondata ${c.campagna_ondata}` : ''}
                    </span>
                  )}
                </p>

                {modificabile && (
                  <div className="flex flex-wrap gap-2">
                    {invitabile && <Bottone className="min-h-10 text-sm" onClick={() => setModulo({ tipo: 'inviti', c })}>{c.campagna_stato ? 'Invita ancora' : 'Invita'}</Bottone>}
                    {c.campagna_stato === 'attiva' && <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => void chiudi(c)}>Chiudi inviti</Bottone>}
                    {c.scoperti > 0 && <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => void copiaMessaggio(c)}>{copiato === c.fabbisogno_id ? 'Messaggio copiato ✓' : 'Copia messaggio WhatsApp'}</Bottone>}
                    {f && <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => setModulo({ tipo: 'fabbisogno', f })}>Modifica</Bottone>}
                    <Bottone variante="fantasma" className="min-h-10 text-sm text-red-700" onClick={() => void elimina(c)}>Elimina</Bottone>
                  </div>
                )}

                {modulo?.tipo === 'inviti' && modulo.c.fabbisogno_id === c.fabbisogno_id && (
                  <ModuloInviti c={c} gruppi={dati.gruppi} onChiudi={() => setModulo(null)} onAvviata={async () => { setModulo(null); await aggiorna() }} />
                )}
              </Scheda>
            </li>
          )
        })}
      </ul>
      {errore && <div className="mt-3"><Avviso>{errore}</Avviso></div>}
    </section>
  )
}

function ModuloFabbisogno({ evento, esistente, onChiudi, onSalvato }: { evento: Evento; esistente?: Fabbisogno; onChiudi: () => void; onSalvato: () => Promise<void> }) {
  const [mansione, setMansione] = useState(esistente?.mansione ?? '')
  const [quantita, setQuantita] = useState(String(esistente?.quantita_richiesta ?? ''))
  const [inizio, setInizio] = useState(formatOra(esistente?.ora_inizio ?? evento.ora_inizio) || '')
  const [fine, setFine] = useState(formatOra(esistente?.ora_fine ?? evento.ora_fine) || '')
  const [tariffa, setTariffa] = useState(esistente?.tariffa_proposta === null || esistente?.tariffa_proposta === undefined ? '' : String(esistente.tariffa_proposta))
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)

  async function salva(e: FormEvent) {
    e.preventDefault()
    const q = parseInt(quantita, 10)
    if (!mansione.trim()) return setErrore('Scrivi la mansione')
    if (!(q >= 1 && q <= 500)) return setErrore('Quante persone servono? (da 1 a 500)')
    if (!inizio || !fine) return setErrore('Indica orario di inizio e fine')
    setErrore('')
    setInvio(true)
    const riga = {
      evento_id: evento.id, mansione: mansione.trim(), quantita_richiesta: q, ora_inizio: inizio, ora_fine: fine,
      tariffa_proposta: tariffa.trim() ? Math.max(0, Number(tariffa.replace(',', '.')) || 0) : null,
    }
    const { error } = esistente
      ? await supabase.from('fabbisogno_personale').update(riga).eq('id', esistente.id)
      : await supabase.from('fabbisogno_personale').insert(riga)
    setInvio(false)
    if (error) return setErrore(/duplicate|unique/i.test(error.message) ? 'Questa mansione con questo orario c’è già' : messaggioErrore(error))
    await onSalvato()
  }

  return (
    <Scheda className="mb-3">
      <form onSubmit={salva} className="space-y-4">
        <h3 className="font-semibold">{esistente ? 'Modifica mansione' : 'Nuova mansione'}</h3>
        <div className="grid grid-cols-[1fr_6rem] gap-3">
          <Campo etichetta="Mansione">
            <Input list="mansioni-fabbisogno" value={mansione} onChange={(e) => setMansione(e.target.value)} placeholder="es. cameriere di sala" />
            <datalist id="mansioni-fabbisogno">{MANSIONI.map((m) => <option key={m} value={m} />)}</datalist>
          </Campo>
          <Campo etichetta="Persone">
            <Input type="number" inputMode="numeric" min={1} max={500} value={quantita} onChange={(e) => setQuantita(e.target.value)} />
          </Campo>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Campo etichetta="Inizio"><Input type="time" value={inizio} onChange={(e) => setInizio(e.target.value)} /></Campo>
          <Campo etichetta="Fine"><Input type="time" value={fine} onChange={(e) => setFine(e.target.value)} /></Campo>
          <Campo etichetta="€/ora"><Input inputMode="decimal" value={tariffa} onChange={(e) => setTariffa(e.target.value)} placeholder="di ognuno" /></Campo>
        </div>
        <p className="-mt-2 text-xs text-slate-500">Se lasci vuoto €/ora, a ciascuno si propone la sua tariffa. Fine prima dell’inizio = finisce dopo mezzanotte.</p>
        {errore && <Avviso>{errore}</Avviso>}
        <div className="flex gap-2">
          <Bottone type="submit" caricamento={invio}>Salva</Bottone>
          <Bottone type="button" variante="fantasma" onClick={onChiudi}>Annulla</Bottone>
        </div>
      </form>
    </Scheda>
  )
}

interface Ondata { gruppo: string; max: string }

function ModuloInviti({ c, gruppi, onChiudi, onAvviata }: { c: CoperturaFabbisogno; gruppi: GruppoPersonale[]; onChiudi: () => void; onAvviata: () => Promise<void> }) {
  const [ondate, setOndate] = useState<Ondata[]>(gruppi.length ? [{ gruppo: gruppi[0].id, max: '' }, { gruppo: '', max: '' }] : [{ gruppo: '', max: '' }])
  const [ore, setOre] = useState('12')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)
  const nomeGruppo = (id: string) => (id ? gruppi.find((g) => g.id === id)?.nome ?? 'gruppo' : 'tutti gli altri disponibili')
  const imposta = (i: number, campo: keyof Ondata, v: string) => setOndate((oo) => oo.map((o, j) => (j === i ? { ...o, [campo]: v } : o)))

  async function avvia(e: FormEvent) {
    e.preventDefault()
    setErrore('')
    if (ondate.some((o) => o.max && !(parseInt(o.max, 10) >= 1))) return setErrore('Il massimo per ondata deve essere almeno 1 (o lascialo vuoto)')
    setInvio(true)
    const { error } = await supabase.rpc('avvia_campagna', {
      p_fabbisogno: c.fabbisogno_id,
      p_ondate: ondate.map((o) => ({ gruppo_id: o.gruppo || null, max_inviti: o.max ? parseInt(o.max, 10) : null })),
      p_ore_scadenza: Number(ore),
    })
    setInvio(false)
    if (error) return setErrore(messaggioErrore(error))
    await onAvviata()
  }

  return (
    <form onSubmit={avvia} className="space-y-3 rounded-xl bg-slate-50 p-3">
      <p className="text-sm font-medium">Invita per {c.mansione}: mancano {c.scoperti}</p>
      <ol className="space-y-2">
        {ondate.map((o, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="w-6 shrink-0 text-center text-[13px] font-semibold text-slate-500">{i + 1}</span>
            <Select className="min-w-0 flex-1" value={o.gruppo} onChange={(e) => imposta(i, 'gruppo', e.target.value)} aria-label={`Chi invitare nell’ondata ${i + 1}`}>
              {gruppi.map((g) => <option key={g.id} value={g.id}>{g.nome}</option>)}
              <option value="">Tutti gli altri disponibili</option>
            </Select>
            <Input className="w-16! shrink-0 px-2! text-center" inputMode="numeric" placeholder="max" value={o.max} onChange={(e) => imposta(i, 'max', e.target.value)} aria-label={`Massimo inviti nell’ondata ${i + 1}`} />
            {ondate.length > 1 && (
              <button type="button" className="shrink-0 rounded-full px-2 text-lg text-slate-400 hover:text-red-600" onClick={() => setOndate((oo) => oo.filter((_, j) => j !== i))} aria-label={`Togli l’ondata ${i + 1}`}>×</button>
            )}
          </li>
        ))}
      </ol>
      {ondate.length < 6 && (
        <button type="button" className="text-sm font-medium text-brand-600" onClick={() => setOndate((oo) => [...oo, { gruppo: '', max: '' }])}>+ Aggiungi ondata</button>
      )}
      <Campo etichetta="Tempo per rispondere">
        <Select value={ore} onChange={(e) => setOre(e.target.value)}>
          {ORE_SCADENZA.map((h) => <option key={h} value={h}>{h} ore</option>)}
        </Select>
      </Campo>
      <p className="text-[13px] text-slate-600">
        Si invita prima {nomeGruppo(ondate[0].gruppo)}{ondate[0].max ? ` (al massimo ${ondate[0].max})` : ''}.
        {ondate.length > 1 && ` Se dopo ${ore} ore mancano ancora persone, si passa a ${ondate.slice(1).map((o) => nomeGruppo(o.gruppo)).join(', poi ')}.`}
        {' '}Mai a chi è indisponibile, già impegnato in quell’orario o non attivo. Chi conferma oltre il necessario va in lista d’attesa.
      </p>
      {gruppi.length === 0 && <p className="text-[13px] text-slate-500">Puoi creare gruppi di fiducia (es. “Camerieri fidati”) nella pagina Personale.</p>}
      {errore && <Avviso>{errore}</Avviso>}
      <div className="flex gap-2">
        <Bottone type="submit" className="min-h-10 text-sm" caricamento={invio}>Avvia inviti</Bottone>
        <Bottone type="button" variante="fantasma" className="min-h-10 text-sm" onClick={onChiudi}>Annulla</Bottone>
      </div>
    </form>
  )
}
