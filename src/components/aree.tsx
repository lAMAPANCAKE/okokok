import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { rimbalza } from '../lib/animazioni'
import { COLORI, TRACCIATI, type Colore, type NomeIcona } from '../lib/aree'

export function Icona({ nome, className = 'h-6 w-6' }: { nome: NomeIcona; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={TRACCIATI[nome]} />
    </svg>
  )
}

/** Icona dell'area: quadratino colorato con il simbolo bianco, come nelle Impostazioni di iPhone */
export function ChipIcona({ icona, colore = 'slate', piccola }: { icona: NomeIcona; colore?: Colore; piccola?: boolean }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${piccola ? 'h-7 w-7 rounded-[7px]' : 'h-10 w-10 rounded-[11px]'} ${COLORI[colore]}`}>
      <Icona nome={icona} className={piccola ? 'h-[17px] w-[17px]' : 'h-[22px] w-[22px]'} />
    </span>
  )
}

/** Riquadro di un'area: Home, menu "Tutto", strumenti dell'evento */
export function Tessera({ to, icona, colore, etichetta, descrizione, badge, allerta }: {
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
      className="premibile group relative flex min-h-[104px] flex-col justify-between gap-3 rounded-[22px] bg-white p-3.5 shadow-sm hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <ChipIcona icona={icona} colore={colore} />
        {badge !== undefined && badge !== null && badge !== '' && (
          <span key={String(badge)} ref={rimbalza} className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[13px] font-semibold tabular-nums ${allerta ? 'bg-[#ff3b30] text-white' : 'bg-slate-100 text-slate-600'}`}>
            {badge}
          </span>
        )}
      </div>
      <span className="min-w-0">
        <span className="block truncate text-[14px] leading-tight font-semibold md:text-[15px]">{etichetta}</span>
        {descrizione && <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">{descrizione}</span>}
      </span>
    </Link>
  )
}
