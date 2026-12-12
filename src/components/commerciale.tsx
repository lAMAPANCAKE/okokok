import { NavLink } from 'react-router-dom'
import { ETICHETTA_FATTURA, ETICHETTA_PIPELINE, ETICHETTA_PREVENTIVO, type StatoFattura, type StatoPipeline, type StatoPreventivo } from '../lib/types'

/** Sotto-navigazione dell'area commerciale */
export function SchedeCommerciale() {
  const voci = [
    { to: '/crm', etichetta: 'Clienti' },
    { to: '/preventivi', etichetta: 'Preventivi' },
    { to: '/sopralluoghi', etichetta: 'Sopralluoghi' },
  ]
  return (
    <nav className="mb-4 grid grid-cols-3 rounded-[10px] bg-slate-200/80 p-0.5 text-[13px] font-semibold" aria-label="Area commerciale">
      {voci.map((v) => (
        <NavLink key={v.to} to={v.to} className={({ isActive }) => `flex min-h-9 items-center justify-center rounded-[8px] ${isActive ? 'bg-white shadow-md' : 'text-slate-700'}`}>
          {v.etichetta}
        </NavLink>
      ))}
    </nav>
  )
}

const coloriPipeline: Record<StatoPipeline, string> = {
  da_contattare: 'bg-slate-100 text-slate-700',
  contattato: 'bg-brand-100 text-brand-700',
  in_trattativa: 'bg-amber-100 text-amber-800',
  cliente_attivo: 'bg-emerald-100 text-emerald-800',
  perso: 'bg-red-100 text-red-800',
}

export function BadgePipeline({ stato }: { stato: StatoPipeline }) {
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${coloriPipeline[stato]}`}>{ETICHETTA_PIPELINE[stato]}</span>
}

const coloriPreventivo: Record<StatoPreventivo, string> = {
  bozza: 'bg-slate-100 text-slate-700',
  inviato: 'bg-brand-100 text-brand-700',
  accettato: 'bg-emerald-100 text-emerald-800',
  rifiutato: 'bg-red-100 text-red-800',
  perso: 'bg-slate-200 text-slate-600',
}

export function BadgePreventivo({ stato }: { stato: StatoPreventivo }) {
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${coloriPreventivo[stato]}`}>{ETICHETTA_PREVENTIVO[stato]}</span>
}

/** Tasso di conversione: accettati sui preventivi con esito (accettati + rifiutati + persi) */
export function tassoConversione(stati: StatoPreventivo[]) {
  const accettati = stati.filter((s) => s === 'accettato').length
  const chiusi = stati.filter((s) => s === 'accettato' || s === 'rifiutato' || s === 'perso').length
  return chiusi ? Math.round((accettati / chiusi) * 100) : null
}

const coloriFattura: Record<StatoFattura, string> = {
  da_incassare: 'bg-brand-100 text-brand-700',
  parziale: 'bg-amber-100 text-amber-800',
  scaduta: 'bg-red-100 text-red-800',
  pagata: 'bg-emerald-100 text-emerald-800',
  annullata: 'bg-slate-100 text-slate-500 line-through',
}

export function BadgeFattura({ stato }: { stato: StatoFattura }) {
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${coloriFattura[stato]}`}>{ETICHETTA_FATTURA[stato]}</span>
}
