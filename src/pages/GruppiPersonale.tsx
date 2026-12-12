import { useState, type FormEvent } from 'react'
import { Avviso, Bottone, Campo, Caricamento, Input, Intestazione, Scheda, Vuoto } from '../components/ui'
import { nomeCompleto } from '../lib/format'
import { messaggioErrore, supabase } from '../lib/supabase'
import type { GruppoPersonale, Profilo } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'

/** Gruppi di fiducia: chi invitare per primo quando si cercano persone per un evento. */
export default function GruppiPersonale() {
  const [nome, setNome] = useState('')
  const [aperto, setAperto] = useState<string | null>(null)
  const [cerca, setCerca] = useState('')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)

  const { dati, caricamento, ricarica } = useDati(async () => {
    const [gruppi, membri, persone] = await Promise.all([
      supabase.from('gruppi_personale').select('id, nome, descrizione').order('nome'),
      supabase.from('gruppi_personale_membri').select('gruppo_id, collaboratore_id'),
      supabase.from('profiles').select('id, nome, cognome, email, competenze, ruolo').eq('attivo', true).eq('ruolo', 'collaboratore').order('cognome').order('nome'),
    ])
    const perGruppo = new Map<string, Set<string>>()
    for (const m of oppureErrore(membri) as { gruppo_id: string; collaboratore_id: string }[]) {
      perGruppo.set(m.gruppo_id, (perGruppo.get(m.gruppo_id) ?? new Set()).add(m.collaboratore_id))
    }
    return {
      gruppi: oppureErrore(gruppi) as GruppoPersonale[],
      membri: perGruppo,
      persone: oppureErrore(persone) as Pick<Profilo, 'id' | 'nome' | 'cognome' | 'email' | 'competenze' | 'ruolo'>[],
    }
  }, [])

  async function crea(e: FormEvent) {
    e.preventDefault()
    if (!nome.trim()) return
    setErrore('')
    setInvio(true)
    const { data, error } = await supabase.from('gruppi_personale').insert({ nome: nome.trim() }).select('id').single()
    setInvio(false)
    if (error) return setErrore(/duplicate|unique/i.test(error.message) ? 'Esiste già un gruppo con questo nome' : messaggioErrore(error))
    setNome('')
    await ricarica()
    setAperto(data.id)
  }

  async function cambia(gruppo: string, persona: string, dentro: boolean) {
    setErrore('')
    const { error } = dentro
      ? await supabase.from('gruppi_personale_membri').insert({ gruppo_id: gruppo, collaboratore_id: persona })
      : await supabase.from('gruppi_personale_membri').delete().eq('gruppo_id', gruppo).eq('collaboratore_id', persona)
    if (error) setErrore(messaggioErrore(error))
    await ricarica()
  }

  async function elimina(g: GruppoPersonale) {
    if (!confirm(`Eliminare il gruppo “${g.nome}”? Le persone restano, cambia solo l’ordine degli inviti.`)) return
    const { error } = await supabase.from('gruppi_personale').delete().eq('id', g.id)
    if (error) return setErrore(messaggioErrore(error))
    await ricarica()
  }

  if (caricamento || !dati) return <Caricamento />
  const filtro = cerca.trim().toLowerCase()
  const visibili = dati.persone.filter((p) => !filtro || `${p.nome} ${p.cognome} ${p.competenze.join(' ')}`.toLowerCase().includes(filtro))

  return (
    <>
      <Intestazione titolo="Gruppi" sottotitolo="Le persone di fiducia ricevono l’invito per prime" indietro="/copertura" />

      <Scheda className="mb-4">
        <form onSubmit={crea} className="flex items-end gap-2">
          <div className="min-w-0 flex-1">
            <Campo etichetta="Nuovo gruppo">
              <Input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="es. Camerieri fidati" />
            </Campo>
          </div>
          <Bottone type="submit" caricamento={invio} disabled={!nome.trim()}>Crea</Bottone>
        </form>
      </Scheda>
      {errore && <div className="mb-4"><Avviso>{errore}</Avviso></div>}

      {dati.gruppi.length === 0 ? (
        <Vuoto titolo="Nessun gruppo" testo="Crea ad esempio “Camerieri fidati” e “Bartender fidati”: quando inviti per un evento li puoi chiamare per primi, poi tutti gli altri." />
      ) : (
        <ul className="space-y-3">
          {dati.gruppi.map((g) => {
            const membri = dati.membri.get(g.id) ?? new Set<string>()
            const espanso = aperto === g.id
            return (
              <li key={g.id}>
                <Scheda>
                  <button type="button" className="flex w-full items-center justify-between gap-3 text-left" onClick={() => { setAperto(espanso ? null : g.id); setCerca('') }} aria-expanded={espanso}>
                    <span className="min-w-0">
                      <span className="block font-semibold">{g.nome}</span>
                      <span className="block truncate text-[13px] text-slate-500">
                        {membri.size ? dati.persone.filter((p) => membri.has(p.id)).map((p) => p.nome).join(', ') : 'Nessuno ancora'}
                      </span>
                    </span>
                    <span className="shrink-0 text-[15px] tabular-nums text-slate-500">{membri.size} <span aria-hidden>{espanso ? '▴' : '▾'}</span></span>
                  </button>
                  {espanso && (
                    <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                      <Input value={cerca} onChange={(e) => setCerca(e.target.value)} placeholder="Cerca per nome o competenza" aria-label="Cerca persone" />
                      <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                        {visibili.map((p) => (
                          <li key={p.id}>
                            <label className="flex min-h-11 items-center gap-3 py-1.5">
                              <input type="checkbox" className="h-5 w-5 shrink-0 accent-brand-600" checked={membri.has(p.id)} onChange={(e) => void cambia(g.id, p.id, e.target.checked)} />
                              <span className="min-w-0">
                                <span className="block truncate">{nomeCompleto(p)}</span>
                                {p.competenze.length > 0 && <span className="block truncate text-[13px] text-slate-500">{p.competenze.join(', ')}</span>}
                              </span>
                            </label>
                          </li>
                        ))}
                        {!visibili.length && <li className="py-3 text-sm text-slate-500">Nessuno trovato</li>}
                      </ul>
                      <Bottone variante="fantasma" className="min-h-10 text-sm text-red-700" onClick={() => void elimina(g)}>Elimina gruppo</Bottone>
                    </div>
                  )}
                </Scheda>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
