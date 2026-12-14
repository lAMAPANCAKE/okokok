import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ChipIcona } from '../../components/aree'
import { PartiEvento } from '../../components/PartiEvento'
import { STILE_COLORE, coloreEvento } from '../../lib/statoEvento'
import { CoperturaEvento } from '../../components/CoperturaEvento'
import { FotoProfilo } from '../../components/ModuloProfilo'
import { Avviso, BadgeTurno, Bottone, Campo, Caricamento, Input, Intestazione, Scheda, Select, Vuoto } from '../../components/ui'
import { durataOre, formatData, formatEuro, formatOra, formatOre, intervalloOre, nomeCompleto } from '../../lib/format'
import { messaggioErrore, supabase } from '../../lib/supabase'
import { MANSIONI } from '../../lib/personale'
import { COMPETENZE, type Copertura, type Evento, type Fabbisogno, type MediaValutazioni, type Profilo, type ReportEvento, type Turno, type Valutazione } from '../../lib/types'
import { EconomiaEvento } from '../Report'
import { ValutazioniEvento } from './ValutazioniEvento'
import { oppureErrore, useDati } from '../../lib/useDati'

interface DatiEvento {
  evento: Evento
  copertura: Copertura | undefined
  turni: Turno[]
  roster: Profilo[]
  /** collaboratori già impegnati in altri eventi nella stessa data */
  impegnati: Set<string>
  /** collaboratori che si sono segnati non disponibili nella data (con eventuale motivo) */
  indisponibili: Map<string, string | null>
  medie: Map<string, MediaValutazioni>
  valutazioni: Map<string, Valutazione>
  report: ReportEvento | null
  /** sopralluogo collegato con la sala 3D, per aprirla dall'evento */
  sala3d: string | null
  haOrdine: boolean
  carico: { caricate: number; totale: number } | null
  fabbisogni: Fabbisogno[]
}

export default function EventoDettaglio() {
  const { id } = useParams() as { id: string }
  const [assegna, setAssegna] = useState(false)
  const [oreAperte, setOreAperte] = useState<string | null>(null)
  const [errore, setErrore] = useState('')

  const { dati, errore: erroreCaricamento, caricamento, ricarica } = useDati<DatiEvento>(async () => {
    const evento = oppureErrore(await supabase.from('eventi').select('*').eq('id', id).single()) as Evento
    const [cop, turni, roster, altri, indisponibili, medie, valutazioni, report, sopralluogo, ordine, carico, fabbisogni] = await Promise.all([
      supabase.from('eventi_copertura').select('*').eq('evento_id', id).maybeSingle(),
      supabase.from('turni').select('*').eq('evento_id', id).order('ora_inizio'),
      supabase.from('profiles').select('*').eq('attivo', true).order('cognome').order('nome'),
      supabase.from('turni').select('collaboratore_id').eq('data', evento.data).neq('evento_id', id).in('stato', ['proposto', 'confermato']),
      supabase.from('indisponibilita').select('collaboratore_id, nota').eq('data', evento.data),
      supabase.from('valutazioni_medie').select('*'),
      supabase.from('valutazioni').select('*').eq('evento_id', id),
      supabase.from('report_eventi').select('*').eq('evento_id', id).maybeSingle(),
      supabase.from('sopralluoghi').select('id').eq('evento_id', id).not('allestimento', 'is', null).limit(1),
      supabase.from('ordini_servizio').select('evento_id', { count: 'exact', head: true }).eq('evento_id', id),
      supabase.from('liste_carico').select('voci').eq('evento_id', id).maybeSingle(),
      supabase.from('fabbisogno_personale').select('*').eq('evento_id', id).order('ora_inizio'),
    ])
    const voci = ((oppureErrore(carico) as { voci: { caricato: boolean }[] } | null)?.voci ?? [])
    if (ordine.error) throw ordine.error
    return {
      evento,
      copertura: oppureErrore(cop) as Copertura | undefined,
      turni: oppureErrore(turni) as Turno[],
      roster: oppureErrore(roster) as Profilo[],
      impegnati: new Set((oppureErrore(altri) as { collaboratore_id: string }[]).map((t) => t.collaboratore_id)),
      indisponibili: new Map((oppureErrore(indisponibili) as { collaboratore_id: string; nota: string | null }[]).map((i) => [i.collaboratore_id, i.nota])),
      medie: new Map((oppureErrore(medie) as MediaValutazioni[]).map((m) => [m.collaboratore_id, m])),
      valutazioni: new Map((oppureErrore(valutazioni) as Valutazione[]).map((v) => [v.collaboratore_id, v])),
      report: oppureErrore(report) as ReportEvento | null,
      sala3d: (oppureErrore(sopralluogo) as { id: string }[])[0]?.id ?? null,
      haOrdine: (ordine.count ?? 0) > 0,
      carico: voci.length ? { caricate: voci.filter((v) => v.caricato).length, totale: voci.length } : null,
      fabbisogni: oppureErrore(fabbisogni) as Fabbisogno[],
    }
  }, [id])

  // Dal link "Personale" (in Home o qui sopra) si scende alla sezione del personale
  const { hash } = useLocation()
  const pronto = !caricamento && !!dati
  useEffect(() => {
    if (pronto && hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [pronto, hash])

  const perId = useMemo(() => new Map((dati?.roster ?? []).map((p) => [p.id, p])), [dati?.roster])

  async function aggiornaTurno(turnoId: string, modifiche: Partial<Turno>) {
    setErrore('')
    const { error } = await supabase.from('turni').update(modifiche).eq('id', turnoId)
    if (error) setErrore(messaggioErrore(error))
    await ricarica()
  }

  async function cambiaConferma(daConfermare: boolean) {
    setErrore('')
    const { error } = await supabase.from('eventi').update({ da_confermare: daConfermare }).eq('id', id)
    if (error) setErrore(messaggioErrore(error))
    await ricarica()
  }

  async function eliminaTurno(turnoId: string) {
    if (!confirm('Eliminare questo turno?')) return
    setErrore('')
    const { error } = await supabase.from('turni').delete().eq('id', turnoId)
    if (error) setErrore(messaggioErrore(error))
    await ricarica()
  }

  if (caricamento) return <Caricamento />
  if (!dati) return <Avviso>{erroreCaricamento || 'Evento non trovato'}</Avviso>
  const { evento, turni } = dati
  const colore = coloreEvento(evento)

  return (
    <>
      <Intestazione
        titolo={evento.nome}
        sottotitolo={`${formatData(evento.data, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} ${intervalloOre(evento.ora_inizio, evento.ora_fine) && '· ' + intervalloOre(evento.ora_inizio, evento.ora_fine)}`}
        indietro="/eventi"
        azione={
          <Link to={`/eventi/${id}/modifica`} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-slate-700 ring-1 ring-slate-300">
            Modifica
          </Link>
        }
      />

      {/* In cima, come in Home: lo stato dell'evento a colori e cosa è pronto o manca */}
      <section aria-label="Stato dell'evento" className="mb-6 overflow-hidden rounded-[22px] bg-white shadow-sm">
        <div className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 text-[14px] font-semibold ${STILE_COLORE[colore].pieno}`}>
              {evento.stato === 'concluso' ? 'Concluso' : STILE_COLORE[colore].etichetta}
            </span>
            {evento.stato === 'pianificato' && (
              <button type="button" onClick={() => void cambiaConferma(!evento.da_confermare)}
                className={`inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium ${evento.da_confermare ? 'bg-[#34c759] text-white' : 'text-orange-700 ring-1 ring-orange-300'}`}>
                {evento.da_confermare ? 'Segna come confermato' : 'Rimetti da confermare'}
              </button>
            )}
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-[15px] sm:grid-cols-3">
            {[
              ['Cliente', evento.cliente],
              ['Luogo', evento.luogo],
              ['Persone', evento.personale_richiesto ? String(evento.personale_richiesto) : ''],
            ].filter(([, v]) => v).map(([k, v]) => (
              <div key={k}>
                <dt className="text-[13px] text-slate-500">{k}</dt>
                <dd className="truncate font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {evento.note && <p className="text-[14px] whitespace-pre-line text-slate-600">{evento.note}</p>}
        </div>
        <PartiEvento key={`${dati.turni.map((t) => t.stato).join()}|${evento.da_confermare}`} evento={evento} inScheda />
      </section>

      {dati.sala3d && (
        <Link to={`/sopralluoghi/${dati.sala3d}/allestimento`} className="premibile mb-6 flex items-center gap-3 rounded-[22px] bg-white p-3.5 shadow-sm hover:shadow-md">
          <ChipIcona icona="sala3d" colore="orange" />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold">Apri la sala 3D</span>
            <span className="block text-[13px] text-slate-500">Allestimento, rendering e presentazione</span>
          </span>
          <span aria-hidden="true" className="text-slate-300">›</span>
        </Link>
      )}

      {errore && <div className="mb-4"><Avviso>{errore}</Avviso></div>}

      <h2 id="personale" className="mb-3 scroll-mt-20 text-[20px] font-bold">Personale</h2>
      <CoperturaEvento evento={evento} onCambiato={() => void ricarica()} />

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[17px] font-semibold">Turni ({turni.length})</h2>
        {evento.stato === 'pianificato' && !assegna && (
          <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => setAssegna(true)}>
            + Assegna
          </Bottone>
        )}
      </div>

      {assegna && (
        <ModuloAssegnazione
          evento={evento}
          roster={dati.roster}
          giaAssegnati={new Set(turni.filter((t) => !['rifiutato', 'annullato', 'scaduto'].includes(t.stato)).map((t) => t.collaboratore_id))}
          impegnati={dati.impegnati}
          indisponibili={dati.indisponibili}
          medie={dati.medie}
          fabbisogni={dati.fabbisogni}
          onChiudi={() => setAssegna(false)}
          onSalvato={async () => {
            setAssegna(false)
            await ricarica()
          }}
        />
      )}

      {turni.length === 0 ? (
        <Vuoto titolo="Nessun turno assegnato" testo="Assegna il personale: riceverà il turno da confermare nell’app." />
      ) : (
        <ul className="space-y-3">
          {turni.map((t) => {
            const p = perId.get(t.collaboratore_id)
            return (
              <li key={t.id}>
                <Scheda>
                  <div className="flex items-start gap-3">
                    {p && <FotoProfilo profilo={p} dimensione="h-10 w-10" />}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {p ? (
                          <Link to={`/personale/${p.id}`} className="font-medium hover:underline">{nomeCompleto(p)}</Link>
                        ) : (
                          <p className="font-medium">Utente non attivo</p>
                        )}
                        <BadgeTurno stato={t.stato} />
                      </div>
                      {dati.indisponibili.has(t.collaboratore_id) && (t.stato === 'proposto' || t.stato === 'confermato') && (
                        <p className="mt-1 text-sm font-medium text-red-700">
                          Si è segnato non disponibile in questa data{dati.indisponibili.get(t.collaboratore_id) && `: ${dati.indisponibili.get(t.collaboratore_id)}`}
                        </p>
                      )}
                      <p className="text-sm text-slate-500">
                        {t.mansione} · {formatOra(t.ora_inizio)}–{formatOra(t.ora_fine)} · {formatEuro(t.tariffa_oraria)}/h
                      </p>
                      {t.motivo_rifiuto && <p className="mt-1 text-sm text-red-700">Motivo: {t.motivo_rifiuto}</p>}
                      {t.stato === 'completato' && (
                        <p className="mt-1 text-sm">
                          {formatOre(t.ore_totali)} registrate · <span className="font-medium">{formatEuro(t.compenso_lordo)}</span>
                        </p>
                      )}
                      {p?.telefono && (
                        <a href={`tel:${p.telefono}`} className="mt-1 inline-block text-sm text-brand-700 underline-offset-2 hover:underline">
                          {p.telefono}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {(t.stato === 'confermato' || t.stato === 'completato') && (
                      <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => setOreAperte(oreAperte === t.id ? null : t.id)}>
                        {t.stato === 'completato' ? 'Correggi ore' : 'Registra ore'}
                      </Bottone>
                    )}
                    {(t.stato === 'rifiutato' || t.stato === 'scaduto') && (
                      <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => void aggiornaTurno(t.id, { stato: 'proposto', motivo_rifiuto: null, scade_il: null })}>
                        Riproponi
                      </Bottone>
                    )}
                    {(t.stato === 'proposto' || t.stato === 'confermato') && (
                      <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => confirm('Annullare il turno? Il collaboratore lo vedrà come annullato.') && void aggiornaTurno(t.id, { stato: 'annullato' })}>
                        Annulla
                      </Bottone>
                    )}
                    {t.stato !== 'completato' && t.stato !== 'confermato' && (
                      <Bottone variante="fantasma" className="min-h-10 text-sm text-red-700" onClick={() => void eliminaTurno(t.id)}>
                        Elimina
                      </Bottone>
                    )}
                  </div>

                  {oreAperte === t.id && (
                    <ModuloOre
                      turno={t}
                      onChiudi={() => setOreAperte(null)}
                      onSalvato={async () => {
                        setOreAperte(null)
                        await ricarica()
                      }}
                    />
                  )}
                </Scheda>
              </li>
            )
          })}
        </ul>
      )}

      <ValutazioniEvento
        evento={evento}
        lavoratori={[...new Set(turni.filter((t) => t.stato === 'confermato' || t.stato === 'completato').map((t) => t.collaboratore_id))]
          .map((cid) => perId.get(cid))
          .filter((p): p is Profilo => Boolean(p))}
        valutazioni={dati.valutazioni}
        onSalvato={() => void ricarica()}
      />

      {dati.report && <EconomiaEvento r={dati.report} evento={evento} onCambiato={() => void ricarica()} />}
    </>
  )
}

function ModuloAssegnazione({
  evento,
  roster,
  giaAssegnati,
  impegnati,
  indisponibili,
  medie,
  fabbisogni,
  onChiudi,
  onSalvato,
}: {
  evento: Evento
  roster: Profilo[]
  giaAssegnati: Set<string>
  impegnati: Set<string>
  indisponibili: Map<string, string | null>
  medie: Map<string, MediaValutazioni>
  fabbisogni: Fabbisogno[]
  onChiudi: () => void
  onSalvato: () => Promise<void>
}) {
  const [filtro, setFiltro] = useState('')
  const [collaboratoreId, setCollaboratoreId] = useState('')
  const [mansione, setMansione] = useState('')
  const [inizio, setInizio] = useState(formatOra(evento.ora_inizio) || '')
  const [fine, setFine] = useState(formatOra(evento.ora_fine) || '')
  const [tariffa, setTariffa] = useState('')
  const [fabbisognoId, setFabbisognoId] = useState('')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)

  // Scegliere la mansione dal fabbisogno precompila orari e tariffa e fa contare il turno nella copertura
  function scegliFabbisogno(idScelto: string) {
    setFabbisognoId(idScelto)
    const f = fabbisogni.find((x) => x.id === idScelto)
    if (!f) return
    setMansione(f.mansione)
    setInizio(formatOra(f.ora_inizio))
    setFine(formatOra(f.ora_fine))
    if (f.tariffa_proposta !== null) setTariffa(String(f.tariffa_proposta))
  }

  const [mostraIndisponibili, setMostraIndisponibili] = useState(false)
  // Prima i disponibili, poi i migliori per valutazione media
  const candidati = roster
    .filter((p) => p.profilo_completo && !giaAssegnati.has(p.id) && (!filtro || p.competenze.includes(filtro)))
    .filter((p) => mostraIndisponibili || !indisponibili.has(p.id))
    .sort((a, b) => Number(indisponibili.has(a.id)) - Number(indisponibili.has(b.id)) || (medie.get(b.id)?.media ?? 0) - (medie.get(a.id)?.media ?? 0))
  const nascosti = roster.filter((p) => p.profilo_completo && !giaAssegnati.has(p.id) && indisponibili.has(p.id)).length

  function scegli(idScelto: string) {
    setCollaboratoreId(idScelto)
    const p = roster.find((x) => x.id === idScelto)
    const f = fabbisogni.find((x) => x.id === fabbisognoId)
    if (p && f?.tariffa_proposta == null) setTariffa(String(p.tariffa_oraria))
  }

  async function salva(e: FormEvent) {
    e.preventDefault()
    setErrore('')
    if (!collaboratoreId) return setErrore('Scegli un collaboratore')
    if (!inizio || !fine) return setErrore('Indica orario di inizio e fine')
    setInvio(true)
    const { error } = await supabase.from('turni').insert({
      evento_id: evento.id,
      collaboratore_id: collaboratoreId,
      data: evento.data,
      ora_inizio: inizio,
      ora_fine: fine,
      mansione: mansione.trim(),
      tariffa_oraria: Number(tariffa) || 0,
      fabbisogno_id: fabbisognoId || null,
    })
    setInvio(false)
    if (error) return setErrore(messaggioErrore(error))
    await onSalvato()
  }

  return (
    <Scheda className="mb-4">
      <form onSubmit={salva} className="space-y-4">
        <h3 className="font-semibold">Assegna un turno</h3>
        <Campo etichetta="Filtra per competenza">
          <Select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
            <option value="">Tutte</option>
            {COMPETENZE.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
        </Campo>
        <Campo etichetta="Collaboratore" aiuto="⚠ = già impegnato quel giorno · ★ = media valutazioni · (non disp.) = non disponibile">
          <Select required value={collaboratoreId} onChange={(e) => scegli(e.target.value)}>
            <option value="">Scegli…</option>
            {[
              { etichetta: 'Collaboratori', persone: candidati.filter((p) => p.ruolo === 'collaboratore') },
              { etichetta: 'Responsabili e admin', persone: candidati.filter((p) => p.ruolo !== 'collaboratore') },
            ]
              .filter((g) => g.persone.length > 0)
              .map((g) => (
                <optgroup key={g.etichetta} label={g.etichetta}>
                  {g.persone.map((p) => (
                    <option key={p.id} value={p.id}>
                      {indisponibili.has(p.id) ? '(non disp.) ' : impegnati.has(p.id) ? '⚠ ' : ''}
                      {nomeCompleto(p)}
                      {medie.get(p.id) ? ` ★${String(medie.get(p.id)!.media).replace('.', ',')}` : ''}
                      {p.competenze.length ? ` — ${p.competenze.join(', ')}` : ''}
                    </option>
                  ))}
                </optgroup>
              ))}
          </Select>
        </Campo>
        {nascosti > 0 && (
          <label className="flex min-h-10 items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" className="h-5 w-5" checked={mostraIndisponibili} onChange={(e) => setMostraIndisponibili(e.target.checked)} />
            Mostra anche chi non è disponibile ({nascosti})
          </label>
        )}
        {collaboratoreId && indisponibili.has(collaboratoreId) && (
          <Avviso>
            Questa persona si è segnata NON disponibile in questa data{indisponibili.get(collaboratoreId) ? `: ${indisponibili.get(collaboratoreId)}` : ''}. Proponile il turno solo se ne avete parlato.
          </Avviso>
        )}
        {collaboratoreId && impegnati.has(collaboratoreId) && <Avviso tipo="info">Questa persona ha già un turno in un altro evento in questa data.</Avviso>}
        {fabbisogni.length > 0 && (
          <Campo etichetta="Per la mansione" aiuto="Così il turno conta nella copertura">
            <Select value={fabbisognoId} onChange={(e) => scegliFabbisogno(e.target.value)}>
              <option value="">Fuori dal fabbisogno</option>
              {fabbisogni.map((f) => <option key={f.id} value={f.id}>{f.mansione} · {formatOra(f.ora_inizio)}–{formatOra(f.ora_fine)}</option>)}
            </Select>
          </Campo>
        )}
        <Campo etichetta="Mansione">
          <Input required list="mansioni" value={mansione} onChange={(e) => { setMansione(e.target.value); setFabbisognoId('') }} placeholder="es. cameriere di sala" />
          <datalist id="mansioni">
            {MANSIONI.map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </Campo>
        <div className="grid grid-cols-3 gap-3">
          <Campo etichetta="Inizio">
            <Input type="time" required value={inizio} onChange={(e) => setInizio(e.target.value)} />
          </Campo>
          <Campo etichetta="Fine">
            <Input type="time" required value={fine} onChange={(e) => setFine(e.target.value)} />
          </Campo>
          <Campo etichetta="€/ora">
            <Input type="number" inputMode="decimal" min={0} step="0.5" required value={tariffa} onChange={(e) => setTariffa(e.target.value)} />
          </Campo>
        </div>
        {errore && <Avviso>{errore}</Avviso>}
        <div className="flex gap-2">
          <Bottone type="submit" caricamento={invio}>Proponi turno</Bottone>
          <Bottone type="button" variante="fantasma" onClick={onChiudi}>Annulla</Bottone>
        </div>
      </form>
    </Scheda>
  )
}

function ModuloOre({ turno, onChiudi, onSalvato }: { turno: Turno; onChiudi: () => void; onSalvato: () => Promise<void> }) {
  const [ore, setOre] = useState({
    totali: String(turno.ore_totali ?? durataOre(turno.ora_inizio, turno.ora_fine)),
    notturne: String(turno.ore_notturne || 0),
    festive: String(turno.ore_festive || 0),
    straordinarie: String(turno.ore_straordinarie || 0),
  })
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)
  const imposta = (campo: keyof typeof ore) => (v: string) => setOre((o) => ({ ...o, [campo]: v }))

  async function salva(e: FormEvent) {
    e.preventDefault()
    const n = (v: string) => Number(v.replace(',', '.')) || 0
    const totali = n(ore.totali)
    if (totali <= 0 || totali > 24) return setErrore('Le ore totali devono essere tra 0 e 24')
    if ([ore.notturne, ore.festive, ore.straordinarie].some((v) => n(v) > totali)) return setErrore('Le ore con maggiorazione non possono superare le ore totali')
    setErrore('')
    setInvio(true)
    const { error } = await supabase
      .from('turni')
      .update({ ore_totali: totali, ore_notturne: n(ore.notturne), ore_festive: n(ore.festive), ore_straordinarie: n(ore.straordinarie) })
      .eq('id', turno.id)
    setInvio(false)
    if (error) return setErrore(messaggioErrore(error))
    await onSalvato()
  }

  return (
    <form onSubmit={salva} className="mt-4 space-y-3 border-t border-slate-100 pt-4">
      <p className="text-sm text-slate-600">Ore effettive. Le ore notturne, festive e straordinarie sono la parte delle ore totali a cui si applica la maggiorazione.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Campo etichetta="Totali">
          <Input inputMode="decimal" required value={ore.totali} onChange={(e) => imposta('totali')(e.target.value)} />
        </Campo>
        <Campo etichetta="Di cui notturne">
          <Input inputMode="decimal" value={ore.notturne} onChange={(e) => imposta('notturne')(e.target.value)} />
        </Campo>
        <Campo etichetta="Di cui festive">
          <Input inputMode="decimal" value={ore.festive} onChange={(e) => imposta('festive')(e.target.value)} />
        </Campo>
        <Campo etichetta="Di cui straord.">
          <Input inputMode="decimal" value={ore.straordinarie} onChange={(e) => imposta('straordinarie')(e.target.value)} />
        </Campo>
      </div>
      {errore && <Avviso>{errore}</Avviso>}
      <div className="flex gap-2">
        <Bottone type="submit" caricamento={invio}>Salva ore</Bottone>
        <Bottone type="button" variante="fantasma" onClick={onChiudi}>Chiudi</Bottone>
      </div>
    </form>
  )
}
