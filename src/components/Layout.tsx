import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth, usePermessi } from '../auth/AuthProvider'
import { apreFoglio, chiudeFoglio, sfuma, useCambioPagina } from '../lib/animazioni'
import { avviaCoda } from '../lib/coda'
import { nomeCompleto } from '../lib/format'
import { AZIONI_NUOVO, areeVisibili, type NomeIcona } from '../lib/aree'
import { ChipIcona, Icona } from './aree'
import { Campanella } from './Notifiche'
import { Caricamento } from './ui'

interface VoceBarra {
  to: string
  etichetta: string
  icona: NomeIcona
}

export function Layout() {
  const { profilo } = useAuth()
  const { isStaff, isAdmin } = usePermessi()
  const [nuovoAperto, setNuovoAperto] = useState(false)
  const location = useLocation()
  // Invia foto e zone salvate senza rete appena c'è connessione
  useEffect(() => (isStaff ? avviaCoda() : undefined), [isStaff])
  // Cambiando pagina il foglio "Nuovo" si chiude
  useEffect(() => setNuovoAperto(false), [location.pathname])
  const pagina = useCambioPagina<HTMLElement>(location.pathname)

  const gruppi = areeVisibili({ isStaff, isAdmin })

  // Barra del telefono: le 4 sezioni più usate; per lo staff il + al centro crea al volo
  const barra: (VoceBarra | 'nuovo')[] = isStaff
    ? [
        { to: '/', etichetta: 'Home', icona: 'home' },
        { to: '/eventi', etichetta: 'Eventi', icona: 'eventi' },
        'nuovo',
        { to: '/disponibilita-personale', etichetta: 'Personale', icona: 'utenti' },
        { to: '/menu', etichetta: 'Tutto', icona: 'altro' },
      ]
    : [
        { to: '/', etichetta: 'Home', icona: 'home' },
        { to: '/turni', etichetta: 'Turni', icona: 'turni' },
        { to: '/compensi', etichetta: 'Compensi', icona: 'compensi' },
        { to: '/documenti', etichetta: 'Documenti', icona: 'documenti' },
        { to: '/menu', etichetta: 'Tutto', icona: 'altro' },
      ]

  return (
    <div className="min-h-dvh md:flex">
      {/* Navigazione laterale su schermi larghi */}
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 overflow-y-auto border-r border-slate-200 bg-slate-50 md:flex md:flex-col print:hidden">
        <div className="flex items-center justify-between gap-2 px-3 pt-3 pb-2">
          <Link to="/" className="flex min-w-0 items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-slate-100">
            <Marchio />
            <span className="min-w-0">
              <span className="block truncate text-[13px] leading-tight font-semibold">Gestionale Eventi</span>
              <span className="block truncate text-xs text-slate-500">{nomeCompleto(profilo)}</span>
            </span>
          </Link>
          <Campanella />
        </div>
        {isStaff && (
          <div className="px-3 pb-2">
            <button
              type="button"
              onClick={() => setNuovoAperto(true)}
              className="flex h-8 w-full items-center gap-2 rounded-lg bg-white px-2 text-[13px] font-medium text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <Icona nome="piu" className="h-4 w-4 text-slate-500" /> Nuovo
            </button>
          </div>
        )}
        <nav className="flex flex-col gap-5 px-3 pt-2 pb-6">
          <VoceLaterale to="/" etichetta="Home" icona="home" />
          {gruppi.map((g) => (
            <div key={g.titolo}>
              <p className="mb-1 px-2 text-xs font-medium text-slate-500">{g.titolo}</p>
              <div className="flex flex-col gap-0.5">
                {g.aree.map((a) => <VoceLaterale key={a.to} to={a.to} etichetta={a.etichetta} icona={a.icona} />)}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Barra superiore su telefono */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-1.5 md:hidden print:hidden">
          <Link to="/" className="flex items-center gap-2 text-[15px] font-semibold">
            <Marchio />
            Gestionale Eventi
          </Link>
          <Campanella />
        </header>

        <main ref={pagina} className="mx-auto w-full max-w-3xl px-4 pt-5 pb-28 md:px-8 md:pt-8 md:pb-12">
          {/* Le schermate si scaricano a richiesta (React.lazy in App.tsx):
              mentre arrivano, la cornice resta e si vede solo il caricamento */}
          <Suspense fallback={<Caricamento />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      {/* Barra inferiore su telefono: piatta, raggiungibile col pollice */}
      <nav className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white md:hidden print:hidden" aria-label="Navigazione principale">
        <ul className="mx-auto flex max-w-lg items-end justify-around">
          {barra.map((v) =>
            v === 'nuovo' ? (
              <li key="nuovo" className="flex flex-1 justify-center">
                <button
                  type="button"
                  onClick={() => setNuovoAperto(true)}
                  aria-label="Crea nuovo"
                  className="mt-1.5 inline-flex h-10 w-12 items-center justify-center rounded-lg bg-brand-600 text-white transition-transform hover:bg-brand-700 active:scale-95"
                >
                  <Icona nome="piu" className="h-5 w-5" />
                </button>
              </li>
            ) : (
              <li key={v.to} className="flex-1">
                <NavLink
                  to={v.to}
                  end={v.to === '/'}
                  className={({ isActive }) => `flex flex-col items-center gap-0.5 pt-1.5 pb-1 text-[11px] font-medium ${isActive ? 'text-slate-900' : 'text-slate-500'}`}
                >
                  {({ isActive }) => (
                    <>
                      <span className={`inline-flex h-7 w-12 items-center justify-center rounded-md ${isActive ? 'bg-slate-100' : ''}`}>
                        <Icona nome={v.icona} className="h-[22px] w-[22px]" />
                      </span>
                      {v.etichetta}
                    </>
                  )}
                </NavLink>
              </li>
            ),
          )}
        </ul>
      </nav>

      {nuovoAperto && <FoglioNuovo onChiudi={() => setNuovoAperto(false)} />}
    </div>
  )
}

function VoceLaterale({ to, etichetta, icona }: VoceBarra) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => `flex h-8 items-center gap-2.5 rounded-lg px-2 text-[13px] font-medium transition-colors ${isActive ? 'bg-slate-200/70 text-slate-900' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
    >
      <ChipIcona icona={icona} piccola />
      {etichetta}
    </NavLink>
  )
}

/** Foglio "Nuovo": dal basso sul telefono, al centro su schermi larghi */
function FoglioNuovo({ onChiudi }: { onChiudi: () => void }) {
  const sfondo = useRef<HTMLDivElement>(null)
  const foglio = useRef<HTMLDivElement>(null)
  // Chiusura animata: il foglio scende (o si ritira), poi viene tolto
  const chiudi = () => chiudeFoglio(foglio.current, sfondo.current, onChiudi)
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && chiudeFoglio(foglio.current, sfondo.current, onChiudi)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onChiudi])
  useEffect(() => {
    sfuma(sfondo.current)
    apreFoglio(foglio.current)
  }, [])
  return (
    <div ref={sfondo} className="fixed inset-0 z-40 flex items-end justify-center bg-slate-950/30 md:items-center print:hidden" onClick={chiudi}>
      <div
        ref={foglio}
        role="dialog"
        aria-modal="true"
        aria-label="Crea nuovo"
        className="pb-safe w-full max-w-md rounded-t-xl bg-white p-3 shadow-2xl md:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 md:hidden" />
        <div className="mb-2 flex items-center justify-between px-1">
          <p className="font-semibold">Crea nuovo</p>
          <button type="button" onClick={chiudi} className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100" aria-label="Chiudi">✕</button>
        </div>
        <ul className="grid grid-cols-2 gap-2">
          {AZIONI_NUOVO.map((a) => (
            <li key={a.to}>
              <Link to={a.to} className="flex h-full flex-col gap-2 rounded-lg p-3 ring-1 ring-slate-200 transition-colors hover:bg-slate-50 active:bg-slate-100">
                <ChipIcona icona={a.icona} />
                <span>
                  <span className="block text-sm font-medium">{a.etichetta}</span>
                  <span className="block text-xs text-slate-500">{a.descrizione}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Il marchio: un piatto visto dall'alto, in bordeaux. Lo stesso nell'icona dell'app */
function Marchio() {
  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-600 text-white">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    </span>
  )
}
