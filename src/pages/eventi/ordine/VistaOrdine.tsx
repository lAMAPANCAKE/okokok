import { useState, type ReactNode } from 'react'
import { Scheda } from '../../../components/ui'
import { formatOra } from '../../../lib/format'
import { ALLERGENI, GIORNI, PORTATE, ordinaScaletta, totaleOspiti, type Allegato, type OrdineServizio, type Piatto } from '../../../lib/ordineServizio'
import type { PersonaTurno } from '../../../lib/pdfOrdineServizio'

const nomeAllergene = (n: number) => ALLERGENI.find((a) => a.n === n)?.breve ?? String(n)
const telefonoLink = (t: string) => `tel:${t.replace(/[^\d+]/g, '')}`

/** Titolo di sezione con conteggio facoltativo, uguale in tutta la pagina. */
export function Sezione({ titolo, extra, azione, children }: { titolo: string; extra?: ReactNode; azione?: ReactNode; children: ReactNode }) {
  return (
    <section className="mb-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">
          {titolo}
          {extra != null && extra !== '' && <span className="text-base font-normal text-slate-500"> · {extra}</span>}
        </h2>
        {azione}
      </div>
      {children}
    </section>
  )
}

const Pillola = ({ children, tinta = 'bg-slate-100 text-slate-600' }: { children: ReactNode; tinta?: string }) => (
  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${tinta}`}>{children}</span>
)

const TINTE_CHI: Record<string, string> = {
  Ospiti: 'bg-brand-100 text-brand-700',
  Tutti: 'bg-slate-200 text-slate-700',
  Cucina: 'bg-orange-100 text-orange-700',
  Sala: 'bg-emerald-100 text-emerald-700',
  Bar: 'bg-purple-100 text-purple-700',
  Logistica: 'bg-sky-100 text-sky-700',
  Fornitore: 'bg-amber-100 text-amber-800',
}

interface Props {
  o: OrdineServizio
  isStaff: boolean
  personale: PersonaTurno[]
  /** Spunta di una voce della checklist (solo staff) */
  onSpunta?: (i: number) => void
  /** Attiva o spegne il piano maltempo (solo staff) */
  onMaltempo?: (attivo: boolean) => void
  onApriAllegato: (a: Allegato) => void
}

/**
 * Ordine di servizio da leggere, uguale per staff e collaboratori: prima le informazioni che
 * servono appena arrivati (contatti, accessi, orari), poi spazi, personale, menù, allergie.
 */
export function VistaOrdine({ o, isStaff, personale, onSpunta, onMaltempo, onApriAllegato }: Props) {
  const [filtro, setFiltro] = useState<'tutto' | 'ospiti' | 'staff'>('tutto')
  const ospiti = totaleOspiti(o)
  const pastiStaff = (o.pasti_staff_pranzo ?? 0) + (o.pasti_staff_cena ?? 0)

  const programma = ordinaScaletta(o.scaletta).filter((r) =>
    filtro === 'tutto' ? true : filtro === 'ospiti' ? r.chi === 'Ospiti' || r.chi === 'Tutti' : r.chi !== 'Ospiti',
  )
  const giorniUsati = new Set(o.scaletta.map((r) => r.giorno ?? 'evento'))
  const haChi = o.scaletta.some((r) => r.chi)

  // Il menù si legge per momento (aperitivo, cena, open bar…); i piatti senza momento per portata
  const nomiMomenti = o.momenti.map((m) => m.nome)
  const altrePortate = [...PORTATE, ...new Set(o.menu.map((m) => m.portata))].filter((p, i, a) => a.indexOf(p) === i && !nomiMomenti.includes(p) && o.menu.some((m) => m.portata === p))
  const speciali = o.intolleranze.reduce((s, i) => s + (Number(i.numero) || 0), 0)
  const paxTavoli = o.tavoli.reduce((s, t) => s + (Number(t.pax) || 0), 0)

  const contatti = [
    o.agenzia && { ruolo: 'Agenzia / planner', nome: [o.agenzia, o.agenzia_contatto].filter(Boolean).join(' · '), tel: o.agenzia_telefono },
    (o.location_contatto || o.location_telefono) && { ruolo: 'Referente location', nome: o.location_contatto ?? '', tel: o.location_telefono },
  ].filter(Boolean) as { ruolo: string; nome: string; tel: string | null }[]

  return (
    <>
      {/* Testata */}
      {(o.tipologia || o.stile || o.menu_scelto || ospiti || pastiStaff > 0 || o.riferimento || o.revisione) && (
        <Scheda className="mb-4 space-y-3">
          {(o.tipologia || o.stile || o.menu_scelto) && (
            <div className="flex flex-wrap gap-1.5">
              {o.tipologia && <Pillola tinta="bg-brand-100 text-brand-700">{o.tipologia}</Pillola>}
              {o.stile && <Pillola>{o.stile}</Pillola>}
              {o.menu_scelto && <Pillola tinta="bg-amber-100 text-amber-800">{/^men[uù](\s|$)/i.test(o.menu_scelto) ? o.menu_scelto : `Menù ${o.menu_scelto}`}</Pillola>}
            </div>
          )}
          {(ospiti || pastiStaff > 0) && (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {ospiti != null && ospiti > 0 && <Numero etichetta="Ospiti" valore={ospiti} />}
              {(o.ospiti_bambini ?? 0) > 0 && <Numero etichetta="di cui bambini" valore={o.ospiti_bambini!} />}
              {(o.seggioloni ?? 0) > 0 && <Numero etichetta="Seggioloni" valore={o.seggioloni!} />}
              {pastiStaff > 0 && (
                <Numero etichetta="Pasti staff" valore={pastiStaff} sotto={[o.pasti_staff_pranzo && `${o.pasti_staff_pranzo} pranzo`, o.pasti_staff_cena && `${o.pasti_staff_cena} cena`].filter(Boolean).join(' · ')} />
              )}
            </div>
          )}
          {o.pasti_staff_note && <p className="text-sm text-slate-600">Pasti staff: {o.pasti_staff_note}</p>}
          {(o.riferimento || o.revisione || o.compilato_da) && (
            <p className="text-xs text-slate-500">{[o.riferimento && `Rif. ${o.riferimento}`, o.revisione, o.compilato_da && `a cura di ${o.compilato_da}`].filter(Boolean).join(' · ')}</p>
          )}
        </Scheda>
      )}

      {/* Dove e con chi */}
      {(contatti.length > 0 || o.indirizzo || o.accessi) && (
        <Sezione titolo="Location, accessi e contatti">
          <Scheda className="space-y-3">
            {o.indirizzo && (
              <a className="flex min-h-11 items-center gap-2 text-brand-700" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.indirizzo)}`} target="_blank" rel="noreferrer">
                <span className="font-medium">{o.indirizzo}</span>
                <span className="text-sm">↗ Mappa</span>
              </a>
            )}
            {o.accessi && (
              <div>
                <p className="text-xs font-medium text-slate-500">Accessi, furgoni e parcheggio</p>
                <p className="whitespace-pre-line">{o.accessi}</p>
              </div>
            )}
            {contatti.map((c) => (
              <div key={c.ruolo} className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 first:border-0 first:pt-0">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">{c.ruolo}</p>
                  <p className="truncate">{c.nome || '—'}</p>
                </div>
                {c.tel && (
                  <a href={telefonoLink(c.tel)} className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-emerald-50 px-3.5 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
                    Chiama {c.tel}
                  </a>
                )}
              </div>
            ))}
          </Scheda>
        </Sezione>
      )}

      {/* Programma */}
      {o.scaletta.length > 0 && (
        <Sezione
          titolo="Programma"
          azione={
            haChi && (
              <div className="flex rounded-full bg-slate-100 p-0.5 text-sm" role="group" aria-label="Filtra il programma">
                {(['tutto', 'ospiti', 'staff'] as const).map((f) => (
                  <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)} className={`min-h-9 rounded-full px-3 ${filtro === f ? 'bg-white font-semibold shadow-sm' : 'text-slate-600'}`}>
                    {f === 'tutto' ? 'Tutto' : f === 'ospiti' ? 'Ospiti' : 'Lavori staff'}
                  </button>
                ))}
              </div>
            )
          }
        >
          <Scheda className="p-0">
            {GIORNI.filter((g) => giorniUsati.has(g.v)).map((g) => {
              const righe = programma.filter((r) => (r.giorno ?? 'evento') === g.v)
              if (!righe.length) return null
              return (
                <div key={g.v}>
                  {giorniUsati.size > 1 && <p className="bg-slate-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">{g.nome}</p>}
                  <ul className="divide-y divide-slate-100">
                    {righe.map((r, i) => (
                      <li key={i} className={`flex gap-3 px-4 py-2.5 ${r.chi === 'Ospiti' ? 'bg-brand-50/40' : ''}`}>
                        <span className="w-12 shrink-0 font-semibold tabular-nums">{r.ora}</span>
                        <div className="min-w-0 flex-1">
                          <p>
                            {r.attivita}
                            {r.chi && <> <Pillola tinta={TINTE_CHI[r.chi] ?? undefined}>{r.chi}</Pillola></>}
                          </p>
                          {(r.zona || r.note) && <p className="text-sm text-slate-500">{[r.zona, r.note].filter(Boolean).join(' · ')}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </Scheda>
        </Sezione>
      )}

      {/* Spazi con piano maltempo */}
      {o.spazi.length > 0 && (
        <Sezione
          titolo="Spazi"
          extra={o.spazi.some((s) => s.maltempo) ? (o.maltempo ? 'piano maltempo' : 'piano bel tempo') : undefined}
          azione={
            isStaff && onMaltempo && o.spazi.some((s) => s.maltempo) ? (
              <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
                <input type="checkbox" className="h-5 w-5" checked={o.maltempo} onChange={(e) => onMaltempo(e.target.checked)} />
                Piano maltempo attivo
              </label>
            ) : undefined
          }
        >
          {o.maltempo && <p className="mb-2 rounded-xl bg-sky-50 px-3.5 py-2.5 text-sm font-medium text-sky-800 ring-1 ring-sky-200">Piove: valgono gli spazi del piano maltempo.</p>}
          <Scheda className="p-0">
            <ul className="divide-y divide-slate-100">
              {o.spazi.map((s, i) => {
                const attivo = o.maltempo && s.maltempo ? s.maltempo : s.bel_tempo
                const altro = o.maltempo ? s.bel_tempo : s.maltempo
                return (
                  <li key={i} className="px-4 py-2.5">
                    <p className="text-xs font-medium text-slate-500">{s.momento}</p>
                    <p className="font-medium">{attivo || '—'}</p>
                    {altro && altro !== attivo && <p className="text-sm text-slate-500">{o.maltempo ? 'Con bel tempo' : 'Se piove'}: {altro}</p>}
                    {s.note && <p className="text-sm text-slate-500">{s.note}</p>}
                  </li>
                )
              })}
            </ul>
          </Scheda>
        </Sezione>
      )}

      {/* Personale */}
      {(o.ranghi.length > 0 || personale.length > 0 || o.briefing_ora || o.dress_code || o.regole) && (
        <Sezione titolo="Personale" extra={o.ranghi.length ? `${o.ranghi.reduce((s, r) => s + (Number(r.numero) || 0), 0) || o.ranghi.length} persone` : undefined}>
          <div className="space-y-2">
            {(o.briefing_ora || o.dress_code) && (
              <Scheda className="space-y-1.5">
                {o.briefing_ora && <p><span className="text-slate-500">Briefing:</span> <span className="font-semibold tabular-nums">{formatOra(o.briefing_ora)}</span></p>}
                {o.dress_code && <p><span className="text-slate-500">Divisa:</span> {o.dress_code}</p>}
              </Scheda>
            )}
            {o.ranghi.map((r, i) => (
              <Scheda key={i} className="space-y-1">
                <p className="font-semibold">{r.nome || 'Squadra'}{r.numero ? <span className="font-normal text-slate-500"> · {r.numero} persone</span> : null}</p>
                {(r.arrivo || r.operativi || r.fine) && (
                  <div className="flex flex-wrap gap-1.5 text-sm tabular-nums">
                    {r.arrivo && <span className="rounded-lg bg-slate-100 px-2 py-0.5">Arrivo <b>{r.arrivo}</b></span>}
                    {r.operativi && <span className="rounded-lg bg-slate-100 px-2 py-0.5">Operativi <b>{r.operativi}</b></span>}
                    {r.fine && <span className="rounded-lg bg-slate-100 px-2 py-0.5">Fine <b>{r.fine}</b></span>}
                  </div>
                )}
                {r.compito && <p className="text-sm whitespace-pre-line">{r.compito}</p>}
                {r.referente && <p className="text-sm"><span className="text-slate-500">Referente:</span> {r.referente}</p>}
                {r.membri && <p className="text-sm text-slate-600">{r.membri}</p>}
              </Scheda>
            ))}
            {personale.length > 0 && (
              <Scheda className="p-0">
                <p className="px-4 pt-3 text-xs font-medium text-slate-500">{isStaff ? `Turni nell’app (${personale.length})` : 'Il tuo turno'}</p>
                <ul className="divide-y divide-slate-100 text-sm">
                  {personale.map((p, i) => (
                    <li key={i} className="flex items-center justify-between gap-2 px-4 py-2.5">
                      <span className="min-w-0 truncate">{isStaff && <span className="font-medium">{p.nome} · </span>}{p.mansione}</span>
                      <span className="shrink-0 text-slate-500 tabular-nums">{p.orario}</span>
                    </li>
                  ))}
                </ul>
              </Scheda>
            )}
            {o.regole && (
              <Scheda>
                <p className="mb-1 text-xs font-medium text-slate-500">Regole per tutti</p>
                <p className="text-sm whitespace-pre-line">{o.regole}</p>
              </Scheda>
            )}
          </div>
        </Sezione>
      )}

      {/* Menù e beverage */}
      {o.menu.length > 0 && (
        <Sezione titolo="Menù e beverage">
          <div className="space-y-2">
            {o.momenti.map((m, i) => {
              const piatti = o.menu.filter((p) => p.portata === m.nome)
              return (
                <Scheda key={i} className="space-y-2">
                  <div>
                    <p className="font-semibold">
                      {m.ora && <span className="tabular-nums">{m.ora} · </span>}
                      {m.nome}
                    </p>
                    {(m.durata || m.luogo || m.servizio) && <p className="text-sm text-slate-500">{[m.durata, m.luogo, m.servizio].filter(Boolean).join(' · ')}</p>}
                    {m.note && <p className="text-sm text-slate-600">{m.note}</p>}
                  </div>
                  <ListaPiatti piatti={piatti} />
                </Scheda>
              )
            })}
            {altrePortate.map((p) => (
              <Scheda key={p} className="space-y-2">
                <p className="font-semibold">{p}</p>
                <ListaPiatti piatti={o.menu.filter((m) => m.portata === p)} />
              </Scheda>
            ))}
          </div>
        </Sezione>
      )}

      {/* Allergie e richieste */}
      {o.intolleranze.length > 0 && (
        <Sezione titolo="Allergie e richieste" extra={speciali ? `${speciali} menù speciali` : undefined}>
          <Scheda className="p-0">
            <ul className="divide-y divide-slate-100">
              {o.intolleranze.map((r, i) => (
                <li key={i} className="flex gap-3 px-4 py-2.5">
                  <span className="w-8 shrink-0 text-lg font-semibold tabular-nums">{r.numero}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {r.tipo} {r.staff && <Pillola tinta="bg-orange-100 text-orange-700">Staff</Pillola>}
                    </p>
                    {(r.tavolo || r.persona) && <p className="text-sm text-slate-600">{[r.tavolo, r.persona].filter(Boolean).join(' · ')}</p>}
                    {r.soluzione && <p className="text-sm text-emerald-700">→ {r.soluzione}</p>}
                    {r.note && <p className="text-sm text-slate-500">{r.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Scheda>
        </Sezione>
      )}

      {/* Tavoli */}
      {o.tavoli.length > 0 && (
        <Sezione titolo="Tavoli" extra={`${o.tavoli.length} tavoli${paxTavoli ? ` · ${paxTavoli} posti` : ''}`}>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {o.tavoli.map((t, i) => (
              <div key={i} className="rounded-2xl bg-white p-3 shadow-sm">
                <p className="font-semibold">{t.nome}</p>
                <p className="text-sm text-slate-500 tabular-nums">{t.pax} pax</p>
                {t.note && <p className="mt-1 text-xs text-amber-800">{t.note}</p>}
              </div>
            ))}
          </div>
        </Sezione>
      )}

      {/* Logistica */}
      {o.logistica.length > 0 && (
        <Sezione titolo="Logistica location e cucina">
          <Scheda className="p-0">
            <dl className="divide-y divide-slate-100">
              {o.logistica.map((l, i) => (
                <div key={i} className="px-4 py-2.5 sm:flex sm:gap-4">
                  <dt className="text-sm font-medium text-slate-500 sm:w-44 sm:shrink-0">{l.voce}</dt>
                  <dd className="whitespace-pre-line">{l.valore}</dd>
                </div>
              ))}
            </dl>
          </Scheda>
        </Sezione>
      )}

      {/* Checklist */}
      {o.checklist.length > 0 && (
        <Sezione titolo="Checklist di montaggio" extra={`${o.checklist.filter((c) => c.fatto).length}/${o.checklist.length}`}>
          <Scheda className="space-y-1 p-3">
            {o.checklist.map((c, i) => (
              <label key={i} className="flex min-h-10 items-center gap-3">
                <input type="checkbox" className="h-5 w-5" checked={c.fatto} disabled={!isStaff || !onSpunta} onChange={() => onSpunta?.(i)} />
                <span className={c.fatto ? 'text-slate-400 line-through' : ''}>{c.zona && <span className="text-slate-500">{c.zona}: </span>}{c.voce}</span>
              </label>
            ))}
          </Scheda>
        </Sezione>
      )}

      {/* Note */}
      {o.note && (
        <Sezione titolo="Note">
          <Scheda><p className="whitespace-pre-line">{o.note}</p></Scheda>
        </Sezione>
      )}

      {/* Allegati */}
      {o.allegati.length > 0 && (
        <Sezione titolo="Allegati" extra={o.allegati.length}>
          <Scheda className="p-0">
            <ul className="divide-y divide-slate-100">
              {o.allegati.map((a) => (
                <li key={a.path}>
                  <button type="button" onClick={() => onApriAllegato(a)} className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left">
                    <span className="min-w-0 truncate">{a.nome}</span>
                    <span className="shrink-0 text-sm text-brand-700">Apri ↗</span>
                  </button>
                </li>
              ))}
            </ul>
          </Scheda>
        </Sezione>
      )}
    </>
  )
}

function Numero({ etichetta, valore, sotto }: { etichetta: string; valore: number; sotto?: string }) {
  return (
    <div className="rounded-xl bg-slate-50 px-3 py-2">
      <p className="text-xs font-medium text-slate-500">{etichetta}</p>
      <p className="text-2xl font-semibold tabular-nums">{valore}</p>
      {sotto && <p className="text-xs text-slate-500">{sotto}</p>}
    </div>
  )
}

function ListaPiatti({ piatti }: { piatti: Piatto[] }) {
  const cibo = piatti.filter((p) => p.tipo !== 'bere')
  const bere = piatti.filter((p) => p.tipo === 'bere')
  return (
    <>
      {cibo.length > 0 && <ul className="space-y-2">{cibo.map((p, i) => <RigaPiatto key={i} p={p} />)}</ul>}
      {bere.length > 0 && (
        <div>
          <p className="mb-1 text-xs font-semibold tracking-wide text-purple-700 uppercase">Da bere</p>
          <ul className="space-y-2">{bere.map((p, i) => <RigaPiatto key={i} p={p} />)}</ul>
        </div>
      )}
    </>
  )
}

function RigaPiatto({ p }: { p: Piatto }) {
  const dettagli = [p.quantita, p.stoviglie && `servito in ${p.stoviglie}`, p.a_cura_di && `a cura di ${p.a_cura_di}`].filter(Boolean)
  return (
    <li className="border-l-2 border-slate-200 pl-3">
      <p className="font-medium">{p.piatto}</p>
      {dettagli.length > 0 && <p className="text-sm text-slate-600">{dettagli.join(' · ')}</p>}
      {p.abbinamento && <p className="text-sm text-purple-700">Abbinamento: {p.abbinamento}</p>}
      {p.tipo !== 'bere' && <p className="text-xs text-amber-800">{p.allergeni.length ? `Allergeni: ${[...p.allergeni].sort((a, b) => a - b).map(nomeAllergene).join(', ')}` : 'Allergeni non indicati'}</p>}
      {p.note && <p className="text-xs text-slate-500">{p.note}</p>}
      {p.alternative?.map((a, i) => (
        <p key={i} className="text-sm text-emerald-700">↳ {a.numero ? `${a.numero}× ` : ''}{a.per && `${a.per}: `}{a.piatto}</p>
      ))}
    </li>
  )
}
