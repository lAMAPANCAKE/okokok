import { lazy, Suspense, useCallback, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Avviso, Bottone, Campo, Input } from '../../components/ui'
import { messaggioErrore, supabase } from '../../lib/supabase'
import { useEntrata } from '../../lib/animazioni'
import type { Luce } from '../../lib/vetrina3d'

const Vetrina3D = lazy(() => import('../../components/Vetrina3D'))

const CHIAVE_LUCE = 'vetrina-luce'
function luceIniziale(): Luce {
  const salvata = localStorage.getItem(CHIAVE_LUCE)
  if (salvata === 'pranzo' || salvata === 'cena') return salvata
  const ora = new Date().getHours()
  return ora >= 17 || ora < 6 ? 'cena' : 'pranzo'
}

/**
 * Guscio delle pagine di accesso: la sala 3D a tutto schermo (Pranzo / Cena),
 * il titolo sulla sala e il modulo su una lastra di vetro.
 */
export function GuscioAuth({ titolo, sottotitolo, children }: { titolo: string; sottotitolo?: string; children: ReactNode }) {
  const [luce, setLuce] = useState<Luce>(luceIniziale)
  const radice = useRef<HTMLDivElement>(null)
  const entrata = useEntrata<HTMLDivElement>()
  // I colori del testo seguono la luce della sala (0 = pranzo, 1 = cena), senza rifare il rendering
  const suColore = useCallback((k: number) => radice.current?.style.setProperty('--k', String(k)), [])

  function scegli(l: Luce) {
    setLuce(l)
    localStorage.setItem(CHIAVE_LUCE, l)
  }

  return (
    <div
      ref={radice}
      className="vetrina relative isolate min-h-dvh overflow-x-hidden"
      style={{ '--k': luce === 'cena' ? 1 : 0 } as CSSProperties}
    >
      <div className="fixed inset-0 -z-10 vetrina-sfondo">
        <Suspense fallback={null}>
          <Vetrina3D luce={luce} suColore={suColore} />
        </Suspense>
        <div className="vetrina-velo absolute inset-0" />
      </div>

      <div ref={entrata} className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-5 pt-5 pb-6 md:px-10 md:pt-8">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="h-9 w-9 rounded-xl shadow-lg shadow-black/10" />
            <span className="vetrina-testo text-sm font-semibold tracking-tight">Gestionale Eventi</span>
          </div>
          <InterruttoreLuce luce={luce} onCambia={scegli} />
        </header>

        <div className="flex flex-1 flex-col justify-between gap-6 pt-7 md:flex-row md:items-center md:gap-16 md:py-12">
          <div className="max-w-xl md:flex-1">
            <p className="vetrina-tenue text-xs font-semibold tracking-[0.18em] uppercase">Catering ed eventi</p>
            <h1 className="vetrina-testo mt-3 text-[2.4rem] leading-[1.02] font-semibold tracking-[-0.03em] md:text-7xl">
              Ogni sala, <span className="font-serif font-normal italic tracking-[-0.01em]">pronta prima degli ospiti.</span>
            </h1>
            <p className="vetrina-tenue mt-4 hidden max-w-md text-lg leading-relaxed md:block">
              Eventi, turni, preventivi e sopralluoghi della brigata, in un posto solo.
            </p>
          </div>

          <section aria-labelledby="titolo-accesso" className="w-full rounded-[28px] bg-[#fbf7f2]/85 p-5 shadow-2xl ring-1 shadow-black/20 ring-white/70 backdrop-blur-2xl md:max-w-sm md:p-7">
            <h2 id="titolo-accesso" className="text-xl font-semibold tracking-tight">{titolo}</h2>
            {sottotitolo && <p className="mt-1 text-sm text-slate-600">{sottotitolo}</p>}
            <div className="mt-5">{children}</div>
          </section>
        </div>
      </div>
    </div>
  )
}

/** Due posizioni su vetro: Pranzo e Cena. La sala affonda nella nebbia e riemerge con l'altra luce. */
function InterruttoreLuce({ luce, onCambia }: { luce: Luce; onCambia: (l: Luce) => void }) {
  return (
    <div role="group" aria-label="Luce della sala" className="flex rounded-full bg-white/25 p-1 ring-1 ring-white/40 backdrop-blur-xl">
      {(['pranzo', 'cena'] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={luce === l}
          onClick={() => onCambia(l)}
          className={`min-h-9 rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            luce === l ? 'bg-white text-slate-900 shadow-sm' : 'vetrina-testo hover:bg-white/20'
          }`}
        >
          {l === 'pranzo' ? 'Pranzo' : 'Cena'}
        </button>
      ))}
    </div>
  )
}

/** Gli account senza email (es. "admin") accedono con un nome utente: internamente diventa nomeutente@utenti.gestionale. */
const DOMINIO_NOMI_UTENTE = 'utenti.gestionale'
const emailDiAccesso = (v: string) => {
  const t = v.trim()
  return t.includes('@') ? t : `${t.toLowerCase()}@${DOMINIO_NOMI_UTENTE}`
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)

  async function accedi(e: FormEvent) {
    e.preventDefault()
    setErrore('')
    setInvio(true)
    const { error } = await supabase.auth.signInWithPassword({ email: emailDiAccesso(email), password })
    setInvio(false)
    if (error) setErrore(messaggioErrore(error))
  }

  return (
    <GuscioAuth titolo="Accedi" sottotitolo="Con la tua email o il nome utente">
      <form onSubmit={accedi} className="space-y-4">
        {errore && <Avviso>{errore}</Avviso>}
        <Campo etichetta="Email o nome utente">
          <Input type="text" autoComplete="username" inputMode="email" autoCapitalize="none" spellCheck={false} required value={email} onChange={(e) => setEmail(e.target.value)} />
        </Campo>
        <Campo etichetta="Password">
          <Input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </Campo>
        <Bottone type="submit" caricamento={invio} className="w-full">
          Accedi
        </Bottone>
        <Link to="/recupera-password" className="block text-center text-sm text-slate-600 underline-offset-2 hover:underline">
          Password dimenticata?
        </Link>
      </form>
      <p className="mt-5 border-t border-slate-900/10 pt-4 text-center text-sm text-slate-600">
        Non hai un account?{' '}
        <Link to="/registrati" className="font-medium text-brand-700 underline-offset-2 hover:underline">
          Crea account
        </Link>
      </p>
    </GuscioAuth>
  )
}
