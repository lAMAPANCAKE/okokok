import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import type { StatoEvento, StatoTurno } from '../lib/types'
import { Conteggio } from './Conteggio'

type Variante = 'primario' | 'secondario' | 'pericolo' | 'fantasma'

const stiliVariante: Record<Variante, string> = {
  primario: 'bg-brand-600 text-[#fff] hover:bg-brand-700 disabled:bg-slate-200 disabled:text-slate-500',
  secondario: 'bg-slate-200/70 text-slate-900 hover:bg-slate-200 disabled:text-slate-400',
  pericolo: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-300',
  fantasma: 'text-brand-600 hover:bg-brand-50 disabled:text-slate-400',
}

export function Bottone({
  variante = 'primario',
  caricamento,
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante; caricamento?: boolean }) {
  return (
    <button
      {...props}
      disabled={props.disabled || caricamento}
      className={`premibile inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium md:min-h-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${stiliVariante[variante]} ${className}`}
    >
      {caricamento && <Spinner piccolo />}
      {children}
    </button>
  )
}

export function Campo({ etichetta, aiuto, errore, children }: { etichetta: string; aiuto?: string; errore?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block px-1 text-[13px] font-medium text-slate-600">{etichetta}</span>
      {children}
      {aiuto && !errore && <span className="mt-1 block text-xs text-slate-500">{aiuto}</span>}
      {errore && <span className="mt-1 block text-xs text-red-600">{errore}</span>}
    </label>
  )
}

const stileInput =
  'block w-full min-h-12 rounded-xl border-0 bg-white px-3.5 py-2 text-slate-900 ring-1 ring-slate-300 transition-shadow placeholder:text-slate-400 focus:ring-[3px] focus:ring-brand-500/40 focus:outline-none disabled:bg-slate-100 md:min-h-11'

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${stileInput} ${props.className ?? ''}`} />
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${stileInput} ${props.className ?? ''}`} />
}

export function AreaTesto(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={3} {...props} className={`${stileInput} ${props.className ?? ''}`} />
}

export function Scheda({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-4 shadow-sm ${className}`}>{children}</div>
}

export function SchedaLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="premibile relative block rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
      {children}
    </Link>
  )
}

export function Spinner({ piccolo }: { piccolo?: boolean }) {
  return (
    <span
      role="status"
      aria-label="Caricamento"
      className={`inline-block animate-spin rounded-full border-2 border-current border-r-transparent ${piccolo ? 'h-4 w-4' : 'h-8 w-8 text-slate-400'}`}
    />
  )
}

export function Caricamento() {
  return (
    <div className="flex justify-center py-16">
      <Spinner />
    </div>
  )
}

export function Vuoto({ titolo, testo, azione }: { titolo: string; testo?: string; azione?: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white px-4 py-10 text-center shadow-sm">
      <p className="font-medium text-slate-700">{titolo}</p>
      {testo && <p className="mt-1 text-sm text-slate-500">{testo}</p>}
      {azione && <div className="mt-4">{azione}</div>}
    </div>
  )
}

export function Avviso({ tipo = 'errore', children }: { tipo?: 'errore' | 'successo' | 'info'; children: ReactNode }) {
  const stile = {
    errore: 'bg-red-50 text-red-800 ring-red-200',
    successo: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    info: 'bg-brand-50 text-brand-700 ring-brand-100',
  }[tipo]
  return (
    <div role={tipo === 'errore' ? 'alert' : 'status'} className={`rounded-xl px-3.5 py-2.5 text-sm ring-1 ${stile}`}>
      {children}
    </div>
  )
}

export function Intestazione({ titolo, sottotitolo, azione, indietro }: { titolo: string; sottotitolo?: string; azione?: ReactNode; indietro?: string }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        {indietro && (
          <Link to={indietro} className="-ml-1 inline-flex min-h-11 items-center px-1 text-[15px] text-brand-600 hover:underline">
            ← Indietro
          </Link>
        )}
        <h1 className="truncate text-[28px] leading-tight font-bold md:text-[34px]">{titolo}</h1>
        {sottotitolo && <p className="mt-0.5 text-sm text-slate-500">{sottotitolo}</p>}
      </div>
      {azione && <div className="shrink-0">{azione}</div>}
    </div>
  )
}

const tinteTurno: Record<StatoTurno, string> = {
  proposto: 'bg-orange-100 text-orange-700',
  confermato: 'bg-green-100 text-green-700',
  rifiutato: 'bg-red-100 text-red-700',
  completato: 'bg-slate-100 text-slate-600',
  annullato: 'bg-slate-100 text-slate-500',
  scaduto: 'bg-slate-100 text-slate-500',
  in_attesa: 'bg-sky-100 text-sky-700',
}
const etichetteTurno: Record<StatoTurno, string> = {
  proposto: 'Da confermare',
  confermato: 'Confermato',
  rifiutato: 'Rifiutato',
  completato: 'Completato',
  annullato: 'Annullato',
  scaduto: 'Invito scaduto',
  in_attesa: 'Lista d’attesa',
}

/** Etichetta di stato: pillola tinta, come nelle app di Apple */
function Stato({ tinta, barrato, children }: { tinta: string; barrato?: boolean; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${tinta} ${barrato ? 'line-through' : ''}`}>{children}</span>
}

export function BadgeTurno({ stato }: { stato: StatoTurno }) {
  return <Stato tinta={tinteTurno[stato]} barrato={stato === 'annullato'}>{etichetteTurno[stato]}</Stato>
}

const tinteEvento: Record<StatoEvento, string> = {
  pianificato: 'bg-brand-100 text-brand-700',
  concluso: 'bg-slate-100 text-slate-600',
  annullato: 'bg-slate-100 text-slate-500',
}

export function BadgeEvento({ stato }: { stato: StatoEvento }) {
  const testo = { pianificato: 'Pianificato', concluso: 'Concluso', annullato: 'Annullato' }[stato]
  if (!testo) return null
  return <Stato tinta={tinteEvento[stato]}>{testo}</Stato>
}

/** Evento pianificato ma non ancora confermato: arancione come sul calendario */
export function BadgeDaConfermare() {
  return <Stato tinta="bg-orange-100 text-orange-700">Da confermare</Stato>
}

export function Statistica({ etichetta, valore, evidenzia }: { etichetta: string; valore: ReactNode; evidenzia?: boolean }) {
  return (
    <div className="min-w-0 rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-[13px] font-medium text-slate-500">{etichetta}</p>
      <p className={`mt-1 text-[28px] leading-tight font-semibold tracking-tight break-words tabular-nums ${evidenzia ? 'text-orange-600' : ''}`}>{typeof valore === 'number' ? <Conteggio valore={valore} /> : valore}</p>
    </div>
  )
}
