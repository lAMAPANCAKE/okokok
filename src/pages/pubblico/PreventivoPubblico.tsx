import { useCallback, useEffect, useImperativeHandle, useRef, useState, type FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import { AreaTesto, Avviso, Bottone, Campo, Caricamento, Input } from '../../components/ui'
import { formatData, formatEuro } from '../../lib/format'
import { supabase } from '../../lib/supabase'
import type { SnapshotPreventivo } from '../../lib/types'

type StatoPagina = 'attivo' | 'accettato' | 'rifiutato' | 'scaduto' | 'revocato' | 'non_trovato'
interface Vista {
  stato: StatoPagina
  scade_il?: string
  snapshot?: SnapshotPreventivo
  emittente?: SnapshotPreventivo['emittente']
  esito?: { esito: 'accettato' | 'rifiutato'; nome: string; il: string } | null
  acconto_stato?: 'in_attesa' | 'pagata' | null
}

/** Chiama la Edge Function pubblica; gli errori arrivano nel corpo della risposta. */
async function chiama<T>(body: Record<string, unknown>): Promise<{ dati: T | null; errore: string | null; status: number }> {
  const { data, error } = await supabase.functions.invoke('preventivo-pubblico', { body })
  if (!error) return { dati: data as T, errore: null, status: 200 }
  const risposta = (error as { context?: Response }).context
  let corpo: (T & { errore?: string }) | null = null
  try { corpo = await risposta?.json() } catch { /* non JSON */ }
  const status = risposta?.status ?? 0
  return { dati: corpo, errore: corpo?.errore ?? (status ? 'Qualcosa non ha funzionato, riprova' : 'Connessione assente, riprova'), status }
}

const dataLunga = (iso: string) => formatData(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const dataOra = (iso: string) => new Date(iso).toLocaleString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
/** Il link scade a mezzanotte: mostro l'ultimo giorno utile */
const ultimoGiorno = (iso: string) => new Date(new Date(iso).getTime() - 1000).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
const numero = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 2 })

export default function PreventivoPubblico() {
  const { token = '' } = useParams()
  const [vista, setVista] = useState<Vista | null>(null)
  const [errore, setErrore] = useState('')
  const [modo, setModo] = useState<'leggi' | 'accetta' | 'rifiuta' | 'modifiche'>('leggi')
  const [modificaInviata, setModificaInviata] = useState(false)

  const carica = useCallback(async () => {
    const { dati, errore, status } = await chiama<Vista>({ azione: 'leggi', token })
    if (dati?.stato) setVista(dati)
    else if (status === 404) setVista({ stato: 'non_trovato' })
    else setErrore(errore ?? 'Qualcosa non ha funzionato, riprova')
  }, [token])

  useEffect(() => {
    document.title = 'Preventivo'
    void carica()
  }, [carica])

  if (!vista) {
    return <Guscio>{errore ? <Avviso>{errore}</Avviso> : <Caricamento />}</Guscio>
  }

  const s = vista.snapshot
  const emittente = s?.emittente ?? vista.emittente

  if (!s || vista.stato === 'non_trovato' || vista.stato === 'revocato') {
    return (
      <Guscio emittente={emittente}>
        <div className="rounded-[22px] bg-white p-6 text-center shadow-sm">
          <h1 className="text-[22px] font-bold">{vista.stato === 'revocato' ? 'Questo link non è più valido' : 'Link non trovato'}</h1>
          <p className="mt-2 text-slate-600">
            {vista.stato === 'revocato'
              ? 'Il preventivo è stato aggiornato o ritirato. Chiedi a chi te l’ha mandato il link nuovo.'
              : 'Controlla di aver copiato l’indirizzo per intero, oppure chiedi un nuovo link.'}
          </p>
          {emittente?.email && <ContattiEmittente e={emittente} />}
        </div>
      </Guscio>
    )
  }

  const aperto = vista.stato === 'attivo'

  return (
    <Guscio emittente={emittente}>
      {/* Esito */}
      {vista.stato === 'accettato' && <EsitoAccettato vista={vista} s={s} />}
      {vista.stato === 'rifiutato' && (
        <div className="mb-4 rounded-[22px] bg-white p-5 shadow-sm">
          <p className="text-[17px] font-semibold">Preventivo rifiutato</p>
          <p className="mt-1 text-slate-600">Risposta registrata{vista.esito ? ` il ${dataOra(vista.esito.il)}` : ''}. Grazie per averci fatto sapere.</p>
        </div>
      )}
      {vista.stato === 'scaduto' && (
        <div className="mb-4">
          <Avviso tipo="info">Il link è scaduto: il preventivo resta consultabile ma non si può più accettare online. Chiedi un link aggiornato.</Avviso>
        </div>
      )}

      <Documento s={s} />

      {aperto && modo === 'leggi' && (
        <div className="pb-safe sticky bottom-0 -mx-4 mt-6 space-y-2 bg-gradient-to-t from-slate-50 via-slate-50 to-slate-50/0 px-4 pt-6 pb-4">
          <Bottone className="w-full min-h-12 text-[17px]" onClick={() => setModo('accetta')}>Accetta e firma</Bottone>
          <div className="flex gap-2">
            <Bottone variante="secondario" className="flex-1" onClick={() => setModo('modifiche')}>Chiedi modifiche</Bottone>
            <Bottone variante="secondario" className="flex-1" onClick={() => setModo('rifiuta')}>Rifiuta</Bottone>
          </div>
          {vista.scade_il && <p className="text-center text-xs text-slate-500">Puoi rispondere entro il {ultimoGiorno(vista.scade_il)}</p>}
        </div>
      )}

      {aperto && modo === 'accetta' && <ModuloAccetta token={token} s={s} onAnnulla={() => setModo('leggi')} onFatto={() => { setModo('leggi'); void carica() }} />}
      {aperto && modo === 'rifiuta' && <ModuloRifiuta token={token} onAnnulla={() => setModo('leggi')} onFatto={() => { setModo('leggi'); void carica() }} />}
      {aperto && modo === 'modifiche' && (
        modificaInviata
          ? <div className="mt-6"><Avviso tipo="successo">Richiesta inviata: ti ricontatteremo con il preventivo aggiornato.</Avviso></div>
          : <ModuloModifiche token={token} onAnnulla={() => setModo('leggi')} onFatto={() => setModificaInviata(true)} />
      )}
    </Guscio>
  )
}

function Guscio({ emittente, children }: { emittente?: SnapshotPreventivo['emittente']; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-slate-50">
      <header className="barra-apple sticky top-0 z-10 border-b border-black/5">
        <div className="mx-auto flex h-12 max-w-2xl items-center px-4">
          <span className="truncate text-[15px] font-semibold">{emittente?.ragione_sociale || 'Preventivo'}</span>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-6">{children}</main>
    </div>
  )
}

function ContattiEmittente({ e }: { e: SnapshotPreventivo['emittente'] }) {
  return (
    <p className="mt-3 text-sm text-slate-500">
      {[e.email && <a key="e" className="text-brand-600" href={`mailto:${e.email}`}>{e.email}</a>, e.telefono && <a key="t" className="text-brand-600" href={`tel:${e.telefono.replace(/\s/g, '')}`}>{e.telefono}</a>]
        .filter(Boolean)
        .flatMap((x, i) => (i ? [' · ', x] : [x]))}
    </p>
  )
}

function Documento({ s }: { s: SnapshotPreventivo }) {
  const { preventivo: p, totali: t } = s
  return (
    <article className="space-y-4">
      <div>
        <p className="text-[13px] font-medium text-slate-500">Preventivo n. {p.numero}{p.data_invio ? ` · ${formatData(p.data_invio, { day: 'numeric', month: 'long', year: 'numeric' })}` : ''}</p>
        <h1 className="mt-1 text-[28px] font-bold leading-tight md:text-[34px]">{p.titolo}</h1>
        <p className="mt-1 text-[17px] text-slate-600">Per {s.cliente.nome}{s.cliente.referente ? `, alla c.a. di ${s.cliente.referente}` : ''}</p>
      </div>

      {(p.data_evento || p.luogo || p.ospiti) && (
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-[18px] bg-slate-200/70 shadow-sm sm:grid-cols-3">
          {p.data_evento && <Dato etichetta="Data" valore={dataLunga(p.data_evento)} />}
          {p.luogo && <Dato etichetta="Luogo" valore={p.luogo} />}
          {p.ospiti ? <Dato etichetta="Ospiti" valore={String(p.ospiti)} /> : null}
        </dl>
      )}

      <section className="rounded-[18px] bg-white shadow-sm">
        <ul className="divide-y divide-slate-100">
          {s.voci.map((v, i) => (
            <li key={i} className="flex items-start justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="font-medium">{v.descrizione}</p>
                <p className="text-[13px] text-slate-500">
                  {v.tipo === 'personale' && v.ore
                    ? `${numero.format(v.quantita)} persone × ${numero.format(v.ore)} h × ${formatEuro(v.prezzo_unitario)}/h`
                    : `${numero.format(v.quantita)} × ${formatEuro(v.prezzo_unitario)}`}
                </p>
              </div>
              <p className="shrink-0 tabular-nums">{formatEuro(v.importo)}</p>
            </li>
          ))}
        </ul>
        <dl className="space-y-1 border-t border-slate-100 px-4 py-3 text-[15px]">
          {Number(t.sconto) > 0 && (
            <>
              <Riga etichetta="Subtotale" valore={formatEuro(t.subtotale)} />
              <Riga etichetta={`Sconto ${numero.format(t.sconto_pct)}%`} valore={`−${formatEuro(t.sconto)}`} />
            </>
          )}
          <Riga etichetta="Imponibile" valore={formatEuro(t.imponibile)} />
          <Riga etichetta={`IVA ${numero.format(t.iva_pct)}%`} valore={formatEuro(t.iva)} />
          <div className="flex justify-between pt-1 text-[19px] font-bold"><dt>Totale</dt><dd className="tabular-nums">{formatEuro(t.totale)}</dd></div>
          {Number(s.acconto.importo) > 0 && (
            <Riga etichetta={`Acconto alla conferma (${numero.format(s.acconto.pct)}%)`} valore={formatEuro(s.acconto.importo)} />
          )}
        </dl>
      </section>

      {p.note_cliente && <Testo titolo="Note" testo={p.note_cliente} />}
      {s.condizioni && <Testo titolo="Condizioni" testo={s.condizioni} />}
      {p.valido_fino && <p className="text-[13px] text-slate-500">Offerta valida fino al {formatData(p.valido_fino, { day: 'numeric', month: 'long', year: 'numeric' })}.</p>}

      <footer className="text-[13px] text-slate-500">
        {[s.emittente.ragione_sociale, s.emittente.indirizzo, s.emittente.partita_iva && `P. IVA ${s.emittente.partita_iva}`].filter(Boolean).join(' · ')}
        <ContattiEmittente e={s.emittente} />
      </footer>
    </article>
  )
}

const Dato = ({ etichetta, valore }: { etichetta: string; valore: string }) => (
  <div className="bg-white px-4 py-3"><dt className="text-[13px] text-slate-500">{etichetta}</dt><dd className="font-medium">{valore}</dd></div>
)
const Riga = ({ etichetta, valore }: { etichetta: string; valore: string }) => (
  <div className="flex justify-between gap-3"><dt className="text-slate-500">{etichetta}</dt><dd className="tabular-nums">{valore}</dd></div>
)
const Testo = ({ titolo, testo }: { titolo: string; testo: string }) => (
  <section className="rounded-[18px] bg-white p-4 shadow-sm">
    <h2 className="mb-1 font-semibold">{titolo}</h2>
    <p className="whitespace-pre-line text-[15px] text-slate-700">{testo}</p>
  </section>
)

function EsitoAccettato({ vista, s }: { vista: Vista; s: SnapshotPreventivo }) {
  const acconto = Number(s.acconto.importo)
  const pagato = vista.acconto_stato === 'pagata'
  return (
    <div className="mb-6 rounded-[22px] bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#34c759] text-white" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <div>
          <p className="text-[17px] font-semibold">Preventivo accettato</p>
          {vista.esito && <p className="text-[13px] text-slate-500">Firmato da {vista.esito.nome} il {dataOra(vista.esito.il)}</p>}
        </div>
      </div>
      {acconto > 0 && (
        pagato ? (
          <p className="mt-4 text-[15px] text-slate-700">Acconto di {formatEuro(acconto)} ricevuto. Grazie!</p>
        ) : (
          <div className="mt-4 space-y-2">
            <p className="text-[15px]">Per confermare la data, versa l’acconto di <strong>{formatEuro(acconto)}</strong> con un bonifico:</p>
            <dl className="divide-y divide-slate-100 rounded-xl bg-slate-50 text-[15px]">
              {s.pagamento.intestatario && <CampoCopia etichetta="Intestatario" valore={s.pagamento.intestatario} />}
              {s.pagamento.iban && <CampoCopia etichetta="IBAN" valore={s.pagamento.iban} mono />}
              <CampoCopia etichetta="Importo" valore={formatEuro(acconto)} />
              <CampoCopia etichetta="Causale" valore={s.pagamento.causale} />
            </dl>
            <p className="text-[13px] text-slate-500">Quando riceviamo il bonifico lo vedrai segnato qui.</p>
          </div>
        )
      )}
    </div>
  )
}

function CampoCopia({ etichetta, valore, mono }: { etichetta: string; valore: string; mono?: boolean }) {
  const [ok, setOk] = useState(false)
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2">
      <div className="min-w-0">
        <dt className="text-[13px] text-slate-500">{etichetta}</dt>
        <dd className={`break-all ${mono ? 'font-mono text-[14px]' : ''}`}>{valore}</dd>
      </div>
      <button
        type="button"
        className="premibile shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium text-brand-600 hover:bg-brand-50"
        onClick={() => void navigator.clipboard?.writeText(valore).then(() => setOk(true), () => {})}
      >
        {ok ? 'Copiato' : 'Copia'}
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Moduli di risposta
// ---------------------------------------------------------------------------
function ModuloAccetta({ token, s, onAnnulla, onFatto }: { token: string; s: SnapshotPreventivo; onAnnulla: () => void; onFatto: () => void }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [letto, setLetto] = useState(false)
  const [firmato, setFirmato] = useState(false)
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)
  const firma = useRef<FirmaApi>(null)
  const inizio = useRef<HTMLFormElement>(null)
  useEffect(() => { inizio.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, [])

  async function invia(e: FormEvent) {
    e.preventDefault()
    setErrore('')
    if (nome.trim().length < 2) return setErrore('Scrivi nome e cognome')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErrore('Controlla l’email')
    if (!firmato || !firma.current) return setErrore('Firma nel riquadro')
    if (!letto) return setErrore('Conferma di aver letto preventivo e condizioni')
    setInvio(true)
    const { errore, dati } = await chiama<{ ok: boolean; stato?: string }>({
      azione: 'accetta', token, nome: nome.trim(), email: email.trim(), condizioni: true, firma: firma.current.png(),
    })
    setInvio(false)
    if (errore && !dati?.stato) return setErrore(errore)
    onFatto()
  }

  return (
    <form ref={inizio} onSubmit={invia} className="mt-6 scroll-mt-16 space-y-4 rounded-[22px] bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-[20px] font-bold">Accetta il preventivo</h2>
        <p className="text-[15px] text-slate-600">Totale {formatEuro(s.totali.totale)}{Number(s.acconto.importo) > 0 ? ` · acconto ${formatEuro(s.acconto.importo)}` : ''}</p>
      </div>
      <Campo etichetta="Nome e cognome">
        <Input autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} />
      </Campo>
      <Campo etichetta="Email" aiuto="Per ricevere conferme e istruzioni">
        <Input type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Campo>
      <div>
        <div className="mb-1.5 flex items-center justify-between px-1">
          <span className="text-[13px] font-medium text-slate-600">Firma qui col dito o col mouse</span>
          {firmato && <button type="button" className="text-[13px] font-medium text-brand-600" onClick={() => { firma.current?.cancella(); setFirmato(false) }}>Cancella</button>}
        </div>
        <Firma ref={firma} onTratto={() => setFirmato(true)} />
      </div>
      <label className="flex items-start gap-3 text-[15px]">
        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-brand-600" checked={letto} onChange={(e) => setLetto(e.target.checked)} />
        <span>Ho letto il preventivo{s.condizioni ? ' e le condizioni' : ''} e li accetto.</span>
      </label>
      <p className="text-xs text-slate-500">
        La firma disegnata è una firma elettronica semplice. Registriamo nome, email, data e ora, indirizzo IP e una copia del documento che hai visto.
      </p>
      {errore && <Avviso>{errore}</Avviso>}
      <div className="flex gap-2">
        <Bottone type="submit" className="flex-1 min-h-12 text-[17px]" caricamento={invio}>Firma e accetta</Bottone>
        <Bottone type="button" variante="fantasma" onClick={onAnnulla}>Annulla</Bottone>
      </div>
    </form>
  )
}

function ModuloRifiuta({ token, onAnnulla, onFatto }: { token: string; onAnnulla: () => void; onFatto: () => void }) {
  const [nome, setNome] = useState('')
  const [motivo, setMotivo] = useState('')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)
  async function invia(e: FormEvent) {
    e.preventDefault()
    if (nome.trim().length < 2) return setErrore('Scrivi nome e cognome')
    if (!confirm('Confermi di voler rifiutare il preventivo?')) return
    setInvio(true)
    const { errore, dati } = await chiama<{ ok: boolean; stato?: string }>({ azione: 'rifiuta', token, nome: nome.trim(), motivo: motivo.trim() })
    setInvio(false)
    if (errore && !dati?.stato) return setErrore(errore)
    onFatto()
  }
  return (
    <form onSubmit={invia} className="mt-6 space-y-4 rounded-[22px] bg-white p-5 shadow-sm">
      <h2 className="text-[20px] font-bold">Rifiuta il preventivo</h2>
      <Campo etichetta="Nome e cognome"><Input autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} /></Campo>
      <Campo etichetta="Motivo" aiuto="Facoltativo, ci aiuta a migliorare"><AreaTesto rows={3} value={motivo} onChange={(e) => setMotivo(e.target.value)} /></Campo>
      {errore && <Avviso>{errore}</Avviso>}
      <div className="flex gap-2">
        <Bottone type="submit" variante="secondario" className="flex-1 text-red-700" caricamento={invio}>Rifiuta</Bottone>
        <Bottone type="button" variante="fantasma" onClick={onAnnulla}>Annulla</Bottone>
      </div>
    </form>
  )
}

function ModuloModifiche({ token, onAnnulla, onFatto }: { token: string; onAnnulla: () => void; onFatto: () => void }) {
  const [nome, setNome] = useState('')
  const [testo, setTesto] = useState('')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)
  async function invia(e: FormEvent) {
    e.preventDefault()
    if (testo.trim().length < 3) return setErrore('Scrivi cosa vorresti cambiare')
    setInvio(true)
    const { errore } = await chiama<{ ok: boolean }>({ azione: 'modifiche', token, nome: nome.trim(), testo: testo.trim() })
    setInvio(false)
    if (errore) return setErrore(errore)
    onFatto()
  }
  return (
    <form onSubmit={invia} className="mt-6 space-y-4 rounded-[22px] bg-white p-5 shadow-sm">
      <h2 className="text-[20px] font-bold">Chiedi una modifica</h2>
      <Campo etichetta="Nome"><Input autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} /></Campo>
      <Campo etichetta="Cosa vorresti cambiare?"><AreaTesto rows={4} value={testo} onChange={(e) => setTesto(e.target.value)} /></Campo>
      {errore && <Avviso>{errore}</Avviso>}
      <div className="flex gap-2">
        <Bottone type="submit" className="flex-1" caricamento={invio}>Invia richiesta</Bottone>
        <Bottone type="button" variante="fantasma" onClick={onAnnulla}>Annulla</Bottone>
      </div>
    </form>
  )
}

// ---------------------------------------------------------------------------
// Firma disegnata (tocco, penna o mouse)
// ---------------------------------------------------------------------------
interface FirmaApi { png: () => string; cancella: () => void }

function Firma({ ref, onTratto }: { ref: React.Ref<FirmaApi>; onTratto: () => void }) {
  const tela = useRef<HTMLCanvasElement>(null)
  const ultimo = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const c = tela.current!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const { width, height } = c.getBoundingClientRect()
    c.width = Math.round(width * dpr)
    c.height = Math.round(height * dpr)
    const ctx = c.getContext('2d')!
    ctx.scale(dpr, dpr)
    ctx.lineWidth = 2.2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#1d1d1f'
  }, [])

  useImperativeHandle(ref, () => ({
    png: () => tela.current!.toDataURL('image/png'),
    cancella: () => {
      const c = tela.current!
      c.getContext('2d')!.clearRect(0, 0, c.width, c.height)
    },
  }), [])

  const punto = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  return (
    <canvas
      ref={tela}
      aria-label="Riquadro per la firma"
      className="block h-44 w-full touch-none rounded-xl bg-slate-50 ring-1 ring-slate-300"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        ultimo.current = punto(e)
        const ctx = e.currentTarget.getContext('2d')!
        ctx.beginPath()
        ctx.arc(ultimo.current.x, ultimo.current.y, 1.1, 0, Math.PI * 2)
        ctx.fillStyle = '#1d1d1f'
        ctx.fill()
        onTratto()
      }}
      onPointerMove={(e) => {
        if (!ultimo.current) return
        const p = punto(e)
        const ctx = e.currentTarget.getContext('2d')!
        ctx.beginPath()
        ctx.moveTo(ultimo.current.x, ultimo.current.y)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
        ultimo.current = p
      }}
      onPointerUp={() => { ultimo.current = null }}
      onPointerCancel={() => { ultimo.current = null }}
    />
  )
}
