import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { rimbalza } from '../lib/animazioni'
import { TRACCIATI, type Colore, type NomeIcona } from '../lib/aree'

export function Icona({ nome, className = 'h-6 w-6' }: { nome: NomeIcona; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={TRACCIATI[nome]} />
    </svg>
  )
}

/** Icona dell'area: grigia e senza riquadro colorato, come nelle app di lavoro di oggi */
export function ChipIcona({ icona, piccola }: { icona: NomeIcona; colore?: Colore; piccola?: boolean }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center text-slate-500 ${piccola ? 'h-5 w-5' : 'h-8 w-8 rounded-lg bg-slate-50 ring-1 ring-slate-200'}`}>
      <Icona nome={icona} className={piccola ? 'h-[18px] w-[18px]' : 'h-[18px] w-[18px]'} />
    </span>
  )
}

/** Riquadro di un'area: Home, menu "Tutto", strumenti dell'evento */
export function Tessera({ to, icona, etichetta, descrizione, badge, allerta }: {
  to: string
  icona: NomeIcona
  colore?: Colore
  etichetta: string
  descrizione?: string
  badge?: ReactNode
  allerta?: boolean
}) {
  return (
    <Link
      to={to}
      className="group relative flex min-h-[88px] flex-col justify-between gap-3 rounded-xl bg-white p-3 ring-1 ring-slate-200 transition-colors hover:bg-slate-50 active:bg-slate-100"
    >
      <div className="flex items-start justify-between gap-2">
        <ChipIcona icona={icona} />
        {badge !== undefined && badge !== null && badge !== '' && (
          <span key={String(badge)} ref={rimbalza} className={`inline-flex min-w-5 items-center justify-center gap-1 rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums ${allerta ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>
            {allerta && <span className="puntino h-1.5 w-1.5 bg-amber-500" aria-hidden="true" />}
            {badge}
          </span>
        )}
      </div>
      <span className="min-w-0">
        <span className="block text-sm leading-tight font-medium">{etichetta}</span>
        {descrizione && <span className="mt-0.5 block text-xs leading-snug text-slate-500">{descrizione}</span>}
      </span>
    </Link>
  )
}
