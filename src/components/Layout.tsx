import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth, usePermessi } from '../auth/AuthProvider'
import { apreCassetto, apreFoglio, chiudeCassetto, chiudeFoglio, sfuma, useCambioPagina } from '../lib/animazioni'
import { avviaCoda } from '../lib/coda'
import { nomeCompleto } from '../lib/format'
import { AZIONI_NUOVO, areeVisibili, type Colore, type NomeIcona } from '../lib/aree'
import { ChipIcona, Icona } from './aree'
import { Campanella } from './Notifiche'
import { Commerciale, DaFare } from './RiepilogoStaff'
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
  const [cassettoAperto, setCassettoAperto] = useState(false)
  const location = useLocation()
  // Invia foto e zone salvate senza rete appena c'è connessione
  useEffect(() => (isStaff ? avviaCoda() : undefined), [isStaff])
  // Cambiando pagina il foglio "Nuovo" si chiude
  useEffect(() => {
    setNuovoAperto(false)
    setCassettoAperto(false)
  }, [location.pathname])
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
      <aside className="barra-apple sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto border-r border-slate-900/[0.06] md:flex md:flex-col print:hidden">
        <div className="flex items-center justify-between gap-2 px-3 pt-4 pb-3">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 rounded-xl px-1.5 py-1 hover:bg-slate-900/5">
            <Marchio />
            <span className="min-w-0">
              <span className="block truncate text-[15px] leading-tight font-semibold">Gestionale Eventi</span>
              <span className="block truncate text-[13px] text-slate-500">{nomeCompleto(profilo)}</span>
            </span>
          </Link>
          <Campanella />
        </div>
        {isStaff && (
          <div className="px-3 pb-2">
            <button
              type="button"
              onClick={() => setNuovoAperto(true)}
              className="premibile flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-brand-600 text-[15px] font-medium text-white hover:bg-brand-700"
            >
              <Icona nome="piu" className="h-[18px] w-[18px]" /> Nuovo
            </button>
          </div>
        )}
        <nav className="flex flex-col gap-5 px-3 pt-2 pb-6">
          <VoceLaterale to="/" etichetta="Home" icona="home" colore="sky" />
          {gruppi.map((g) => (
            <div key={g.titolo}>
              <p className="mb-1 px-2.5 text-[13px] font-semibold text-slate-500">{g.titolo}</p>
              <div className="flex flex-col gap-0.5">
                {g.aree.map((a) => <VoceLaterale key={a.to} to={a.to} etichetta={a.etichetta} icona={a.icona} colore={a.colore} />)}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Barra superiore su telefono */}
        <header className="barra-apple sticky top-0 z-10 flex items-center justify-between border-b border-slate-900/[0.06] px-4 py-1.5 md:hidden print:hidden">
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setCassettoAperto(true)} aria-label="Apri il menu" aria-expanded={cassettoAperto}
              className="-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-700 hover:bg-slate-900/5">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
            <Link to="/" className="flex items-center gap-2 text-[17px] font-semibold">
              <Marchio />
              Gestionale Eventi
            </Link>
          </div>
          <Campanella />
        </header>

        <main ref={pagina} className="mx-auto w-full max-w-3xl px-4 pt-4 pb-28 md:px-10 md:pt-10 md:pb-14">
          {/* Le schermate si scaricano a richiesta (React.lazy in App.tsx):
              mentre arrivano, la cornice resta e si vede solo il caricamento */}
          <Suspense fallback={<Caricamento />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      {/* Barra inferiore su telefono: traslucida come la barra delle app di iPhone */}
      <nav className="barra-apple pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-slate-900/[0.08] md:hidden print:hidden" aria-label="Navigazione principale">
        <ul className="mx-auto flex max-w-lg items-end justify-around">
          {barra.map((v) =>
            v === 'nuovo' ? (
              <li key="nuovo" className="flex flex-1 justify-center">
                <button
                  type="button"
                  onClick={() => setNuovoAperto(true)}
                  aria-label="Crea nuovo"
                  className="premibile mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white hover:bg-brand-700"
                >
                  <Icona nome="piu" className="h-6 w-6" />
                </button>
              </li>
            ) : (
              <li key={v.to} className="flex-1">
                <NavLink
                  to={v.to}
                  end={v.to === '/'}
                  className={({ isActive }) => `flex flex-col items-center gap-0.5 pt-1.5 pb-1 text-[10px] font-medium ${isActive ? 'text-brand-600' : 'text-slate-500'}`}
                >
                  {({ isActive }) => (
                    <>
                      <span className="inline-flex h-7 w-12 items-center justify-center">
                        <Icona nome={v.icona} className={`h-[25px] w-[25px] ${isActive ? '[stroke-width:2.2]' : ''}`} />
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
      {cassettoAperto && <Cassetto onChiudi={() => setCassettoAperto(false)} />}
    </div>
  )
}

function VoceLaterale({ to, etichetta, icona, colore }: VoceBarra & { colore: Colore }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => `flex h-9 items-center gap-2.5 rounded-[10px] px-2 text-[14px] transition-colors ${isActive ? 'bg-slate-900/[0.08] font-semibold text-slate-900' : 'text-slate-700 hover:bg-slate-900/[0.04]'}`}
    >
      <ChipIcona icona={icona} colore={colore} piccola />
      {etichetta}
    </NavLink>
  )
}

/** Tendina da sinistra sul telefono: le cose da fare, il commerciale e tutte le aree */
function Cassetto({ onChiudi }: { onChiudi: () => void }) {
  const { profilo, esci } = useAuth()
  const { isStaff, isAdmin } = usePermessi()
  const sfondo = useRef<HTMLDivElement>(null)
  const pannello = useRef<HTMLDivElement>(null)
  const chiudi = () => chiudeCassetto(pannello.current, sfondo.current, onChiudi)
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && chiudeCassetto(pannello.current, sfondo.current, onChiudi)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onChiudi])
  useEffect(() => {
    sfuma(sfondo.current)
    apreCassetto(pannello.current)
  }, [])
  return (
    <div ref={sfondo} className="fixed inset-0 z-40 bg-black/30 md:hidden print:hidden" onClick={chiudi}>
      <div
        ref={pannello}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-slate-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pt-safe sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-slate-900/[0.06] bg-slate-50/95 px-4 py-3 backdrop-blur">
          <span className="flex min-w-0 items-center gap-2.5">
            <Marchio />
            <span className="min-w-0">
              <span className="block truncate text-[15px] leading-tight font-semibold">Gestionale Eventi</span>
              <span className="block truncate text-[13px] text-slate-500">{nomeCompleto(profilo)}</span>
            </span>
          </span>
          <button type="button" onClick={chiudi} className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-sm text-slate-600 hover:bg-slate-200" aria-label="Chiudi il menu">✕</button>
        </div>
        <div className="pb-safe space-y-6 px-4 pt-4">
          {isStaff && <DaFare isAdmin={isAdmin} />}
          {isStaff && <Commerciale />}
          {areeVisibili({ isStaff, isAdmin }).map((g) => (
            <nav key={g.titolo} aria-label={g.titolo}>
              <p className="mb-1.5 px-1 text-[13px] font-semibold text-slate-500">{g.titolo}</p>
              <ul className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {g.aree.map((a) => (
                  <li key={a.to}>
                    <NavLink to={a.to} className="flex min-h-12 items-center gap-3 pl-3 hover:bg-slate-50 active:bg-slate-100">
                      <ChipIcona icona={a.icona} colore={a.colore} piccola />
                      <span className="flex min-h-12 flex-1 items-center justify-between border-b border-slate-100 pr-3 text-[15px] [li:last-child_&]:border-b-0">
                        {a.etichetta}<span aria-hidden="true" className="text-slate-300">›</span>
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <button type="button" onClick={() => void esci()} className="min-h-12 w-full rounded-2xl bg-white text-[15px] font-medium text-[#ff3b30] shadow-sm">Esci</button>
        </div>
      </div>
    </div>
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
    <div ref={sfondo} className="fixed inset-0 z-40 flex items-end justify-center bg-black/30 md:items-center print:hidden" onClick={chiudi}>
      <div
        ref={foglio}
        role="dialog"
        aria-modal="true"
        aria-label="Crea nuovo"
        className="pb-safe w-full max-w-md rounded-t-[28px] bg-slate-50 p-4 shadow-2xl md:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200 md:hidden" />
        <div className="mb-2 flex items-center justify-between px-1">
          <p className="text-[17px] font-semibold">Crea nuovo</p>
          <button type="button" onClick={chiudi} className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200/80 text-sm text-slate-600 hover:bg-slate-200" aria-label="Chiudi">✕</button>
        </div>
        <ul className="grid grid-cols-2 gap-2">
          {AZIONI_NUOVO.map((a) => (
            <li key={a.to}>
              <Link to={a.to} className="premibile flex h-full flex-col gap-2.5 rounded-[18px] bg-white p-3.5 shadow-sm hover:shadow-md">
                <ChipIcona icona={a.icona} colore={a.colore} />
                <span>
                  <span className="block text-[15px] font-semibold">{a.etichetta}</span>
                  <span className="block text-[13px] text-slate-500">{a.descrizione}</span>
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
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-brand-600 text-white">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    </span>
  )
}
