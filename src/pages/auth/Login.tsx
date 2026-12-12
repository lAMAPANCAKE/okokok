import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Avviso, Bottone, Campo, Input } from '../../components/ui'
import { messaggioErrore, supabase } from '../../lib/supabase'
import { useEntrata } from '../../lib/animazioni'

/**
 * Guscio delle pagine di accesso, come la pagina di accesso di Apple: fondo chiaro,
 * marchio e titolo grande al centro, il modulo sotto in una colonna stretta.
 */
export function GuscioAuth({ titolo, sottotitolo, children }: { titolo: string; sottotitolo?: string; children: ReactNode }) {
  const entrata = useEntrata<HTMLDivElement>(true, '[data-entra]')
  return (
    <div className="flex min-h-dvh flex-col bg-white px-5 py-6">
      <div ref={entrata} className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center pb-10">
        <span data-entra className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-[18px] bg-brand-600 text-white shadow-lg">
          <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
            <circle cx="12" cy="12" r="7.5" />
            <circle cx="12" cy="12" r="3.5" />
          </svg>
        </span>
        <h1 data-entra className="mt-7 text-center text-[32px] leading-tight font-bold md:text-[40px]">{titolo}</h1>
        {sottotitolo && <p data-entra className="mt-2 text-center text-[17px] text-slate-500">{sottotitolo}</p>}
        <div data-entra className="mt-9">{children}</div>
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
    <GuscioAuth titolo="Accedi." sottotitolo="Con la tua email o il nome utente.">
      <form onSubmit={accedi} className="space-y-4">
        {errore && <Avviso>{errore}</Avviso>}
        <Campo etichetta="Email o nome utente">
          <Input type="text" autoComplete="username" inputMode="email" autoCapitalize="none" spellCheck={false} required value={email} onChange={(e) => setEmail(e.target.value)} />
        </Campo>
        <Campo etichetta="Password">
          <Input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </Campo>
        <Bottone type="submit" caricamento={invio} className="w-full min-h-12 text-[17px]">
          Accedi
        </Bottone>
        <Link to="/recupera-password" className="block text-center text-[15px] text-brand-600 hover:underline">
          Password dimenticata?
        </Link>
      </form>
      <p className="mt-8 text-center text-[15px] text-slate-500">
        Non hai un account?{' '}
        <Link to="/registrati" className="text-brand-600 hover:underline">
          Crea account
        </Link>
      </p>
    </GuscioAuth>
  )
}
