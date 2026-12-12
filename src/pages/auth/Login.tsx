import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Avviso, Bottone, Campo, Input } from '../../components/ui'
import { messaggioErrore, supabase } from '../../lib/supabase'
import { useEntrata } from '../../lib/animazioni'

/**
 * Guscio delle pagine di accesso: fondo scuro, una colonna stretta al centro,
 * il marchio, il titolo e il modulo. Niente decorazioni.
 */
export function GuscioAuth({ titolo, sottotitolo, children }: { titolo: string; sottotitolo?: string; children: ReactNode }) {
  const entrata = useEntrata<HTMLDivElement>(true, '[data-entra]')
  return (
    <div className="tema-scuro flex min-h-dvh flex-col px-5 py-6">
      <div ref={entrata} className="mx-auto flex w-full max-w-[360px] flex-1 flex-col justify-center pb-10">
        <span data-entra className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-[#fff]">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <circle cx="12" cy="12" r="7.5" />
            <circle cx="12" cy="12" r="3.5" />
          </svg>
        </span>
        <h1 data-entra className="mt-6 text-2xl font-semibold tracking-tight">{titolo}</h1>
        {sottotitolo && <p data-entra className="mt-1.5 text-sm text-slate-500">{sottotitolo}</p>}
        <div data-entra className="mt-8">{children}</div>
      </div>
      <p className="text-center text-xs text-slate-400">Gestionale Eventi · catering ed eventi</p>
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
    <GuscioAuth titolo="Accedi a Gestionale Eventi" sottotitolo="Con la tua email o il nome utente">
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
        <Link to="/recupera-password" className="block text-center text-sm text-slate-500 transition-colors hover:text-slate-900">
          Password dimenticata?
        </Link>
      </form>
      <p className="mt-8 text-center text-sm text-slate-500">
        Non hai un account?{' '}
        <Link to="/registrati" className="font-medium text-slate-900 underline-offset-2 hover:underline">
          Crea account
        </Link>
      </p>
    </GuscioAuth>
  )
}
