import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { usePermessi } from '../../auth/AuthProvider'
import { Icona } from '../../components/aree'
import { Avviso, Bottone, Caricamento, Intestazione, Scheda, Select } from '../../components/ui'
import { apriFile, caricaFile, eliminaFile } from '../../lib/file'
import { formatData, formatOra, intervalloOre, nomeCompleto } from '../../lib/format'
import {
  normalizzaOrdine, ordineDaModello, ordineDaSalvare, ordineVuoto, scalettaTipo,
  type Allegato, type OrdineServizio as Ordine, type VoceChecklistMontaggio,
} from '../../lib/ordineServizio'
import { scaricaPdfOrdineServizio, type PersonaTurno } from '../../lib/pdfOrdineServizio'
import { messaggioErrore, supabase } from '../../lib/supabase'
import type { Evento, Turno } from '../../lib/types'
import { oppureErrore, useDati } from '../../lib/useDati'
import type { ZonaSopralluogo } from '../../lib/zone'
import { ModificaOrdine } from './ordine/ModificaOrdine'
import { VistaOrdine } from './ordine/VistaOrdine'

const MAX_ALLEGATO = 20 * 1024 * 1024

interface Modello { evento_id: string; nome: string; data: string }

/**
 * Ordine di servizio dell'evento. Si apre in lettura, ordinato come lo usa chi lavora:
 * contatti e accessi, programma, spazi (con piano maltempo), personale, menù e beverage,
 * allergie, tavoli, logistica, checklist, allegati. Lo staff passa a "Modifica" per compilarlo;
 * i collaboratori con turno confermato lo consultano dal telefono.
 */
export default function OrdineServizio() {
  const { id } = useParams() as { id: string }
  const { isStaff } = usePermessi()
  const [o, setO] = useState<Ordine>(() => ordineVuoto(id))
  const [modifica, setModifica] = useState(false)
  const [modificato, setModificato] = useState(false)
  const [salvataggio, setSalvataggio] = useState(false)
  const [caricamentoAllegati, setCaricamentoAllegati] = useState(false)
  const [messaggio, setMessaggio] = useState<{ tipo: 'errore' | 'successo' | 'info'; testo: string } | null>(null)
  const [modelli, setModelli] = useState<Modello[] | null>(null)

  const { dati, errore, caricamento, ricarica } = useDati(async () => {
    const [ev, ord, tu] = await Promise.all([
      supabase.from('eventi').select('*').eq('id', id).single(),
      supabase.from('ordini_servizio').select('*').eq('evento_id', id).maybeSingle(),
      supabase.from('turni').select('*').eq('evento_id', id).in('stato', ['proposto', 'confermato', 'completato']).order('ora_inizio'),
    ])
    const turni = oppureErrore(tu) as Turno[]
    let nomi = new Map<string, string>()
    let zone: ZonaSopralluogo[] = []
    if (isStaff) {
      // Nomi del personale e zone del sopralluogo collegato (direttamente o tramite il preventivo)
      const [pr, so, pv] = await Promise.all([
        turni.length ? supabase.from('profiles').select('id, nome, cognome, email').in('id', turni.map((t) => t.collaboratore_id)) : Promise.resolve({ data: [], error: null }),
        supabase.from('sopralluoghi').select('id').eq('evento_id', id),
        supabase.from('preventivi').select('sopralluogo_id').eq('evento_id', id),
      ])
      nomi = new Map(((pr.data ?? []) as { id: string; nome: string; cognome: string; email: string }[]).map((p) => [p.id, nomeCompleto(p)]))
      const idSopralluoghi = [...new Set([...((so.data ?? []) as { id: string }[]).map((s) => s.id), ...((pv.data ?? []) as { sopralluogo_id: string | null }[]).map((p) => p.sopralluogo_id).filter((x): x is string => !!x)])]
      if (idSopralluoghi.length) zone = ((await supabase.from('sopralluogo_zone').select('*').in('sopralluogo_id', idSopralluoghi).order('ordine')).data ?? []) as ZonaSopralluogo[]
    }
    return { evento: oppureErrore(ev) as Evento, ordine: oppureErrore(ord) as Partial<Ordine> | null, turni, nomi, zone }
  }, [id, isStaff])

  useEffect(() => {
    if (!dati) return
    setO(normalizzaOrdine(id, dati.ordine))
    setModificato(false)
  }, [dati, id])

  if (caricamento && !dati) return <Caricamento />
  if (!dati) return <Avviso>{errore || 'Evento non trovato'}</Avviso>
  const { evento } = dati
  // Lo staff compila subito un ordine nuovo; uno già scritto si apre in lettura
  const inModifica = isStaff && (modifica || !dati.ordine)

  const personale: PersonaTurno[] = dati.turni.map((t) => ({
    nome: dati.nomi.get(t.collaboratore_id) ?? (isStaff ? 'Collaboratore' : 'Tu'),
    mansione: t.mansione + (t.stato === 'proposto' ? ' (da confermare)' : ''),
    orario: `${formatOra(t.ora_inizio)}–${formatOra(t.ora_fine)}`,
  }))

  const cambia = (campi: Partial<Ordine>) => {
    setO((x) => ({ ...x, ...campi }))
    setModificato(true)
  }

  async function salva() {
    setSalvataggio(true)
    setMessaggio(null)
    const { error } = await supabase.from('ordini_servizio').upsert(ordineDaSalvare(o))
    if (error) {
      setSalvataggio(false)
      return setMessaggio({ tipo: 'errore', testo: messaggioErrore(error) })
    }
    // Il salvataggio finisce dopo il ricaricamento: una spunta fatta nel frattempo non va persa
    await ricarica()
    setSalvataggio(false)
    setModifica(false)
    setMessaggio({ tipo: 'successo', testo: 'Ordine di servizio salvato.' })
  }

  function annulla() {
    if (modificato && !confirm('Annullare le modifiche non salvate?')) return
    setO(normalizzaOrdine(id, dati!.ordine))
    setModificato(false)
    setModifica(false)
  }

  /** Salva subito un campo (spunta, maltempo, allegati) se il resto è già salvato. */
  async function salvaSubito(campi: Partial<Ordine>) {
    const nuovo = { ...o, ...campi }
    setO(nuovo)
    if (modificato) return
    const { error } = dati!.ordine
      ? await supabase.from('ordini_servizio').update(campi).eq('evento_id', id)
      : await supabase.from('ordini_servizio').upsert(ordineDaSalvare(nuovo))
    if (error) setMessaggio({ tipo: 'errore', testo: messaggioErrore(error) })
    else if (!dati!.ordine) await ricarica()
  }

  const spunta = (i: number) => void salvaSubito({ checklist: o.checklist.map((c, k) => (k === i ? { ...c, fatto: !c.fatto } : c)) })

  async function caricaAllegati(file: FileList) {
    setCaricamentoAllegati(true)
    setMessaggio(null)
    const nuovi: Allegato[] = []
    try {
      for (const f of Array.from(file)) {
        const path = await caricaFile('ordini-servizio', id, f, MAX_ALLEGATO)
        nuovi.push({ nome: f.name, path, tipo: f.type || undefined, dimensione: f.size })
      }
    } catch (e) {
      setMessaggio({ tipo: 'errore', testo: messaggioErrore(e) })
    }
    if (nuovi.length) await salvaSubito({ allegati: [...o.allegati, ...nuovi] })
    setCaricamentoAllegati(false)
  }

  async function eliminaAllegato(a: Allegato) {
    if (!confirm(`Eliminare “${a.nome}”?`)) return
    await eliminaFile('ordini-servizio', a.path)
    await salvaSubito({ allegati: o.allegati.filter((x) => x.path !== a.path) })
  }

  const apriAllegato = (a: Allegato) => void apriFile('ordini-servizio', a.path).catch((e) => setMessaggio({ tipo: 'errore', testo: messaggioErrore(e) }))

  function importaDalleZone() {
    const esistenti = new Set(o.checklist.map((c) => `${c.zona}|${c.voce}`.toLowerCase()))
    const nuove: VoceChecklistMontaggio[] = dati!.zone.flatMap((z) => z.voci.map((v) => ({ zona: z.nome, voce: v, fatto: false }))).filter((c) => !esistenti.has(`${c.zona}|${c.voce}`.toLowerCase()))
    if (!nuove.length) return setMessaggio({ tipo: 'info', testo: 'Nessuna nuova voce nelle zone del sopralluogo.' })
    cambia({ checklist: [...o.checklist, ...nuove] })
  }

  function applicaScaletta(nome: string) {
    if (!nome) return
    if (o.scaletta.length && !confirm('Sostituire il programma attuale con la scaletta tipo?')) return
    cambia({ scaletta: scalettaTipo(nome, evento.ora_inizio) })
  }

  async function apriModelli() {
    const { data, error } = await supabase.from('ordini_servizio').select('evento_id, eventi(nome, data)').neq('evento_id', id)
    if (error) return setMessaggio({ tipo: 'errore', testo: messaggioErrore(error) })
    const lista = ((data ?? []) as unknown as { evento_id: string; eventi: { nome: string; data: string } | null }[])
      .filter((r) => r.eventi)
      .map((r) => ({ evento_id: r.evento_id, nome: r.eventi!.nome, data: r.eventi!.data }))
      .sort((a, b) => b.data.localeCompare(a.data))
    if (!lista.length) return setMessaggio({ tipo: 'info', testo: 'Non ci sono ancora altri ordini di servizio da usare come modello.' })
    setModelli(lista)
  }

  async function usaModello(eventoModello: string) {
    if (!eventoModello) return
    const { data, error } = await supabase.from('ordini_servizio').select('*').eq('evento_id', eventoModello).single()
    if (error) return setMessaggio({ tipo: 'errore', testo: messaggioErrore(error) })
    if (!confirm('Copiare questo ordine di servizio? Sostituisce quello che hai scritto qui (gli allegati restano).')) return
    cambia({ ...ordineDaModello(id, normalizzaOrdine(eventoModello, data as Partial<Ordine>)), allegati: o.allegati })
    setModelli(null)
    setMessaggio({ tipo: 'info', testo: 'Copiato. Controlla orari, numeri e nomi, poi salva.' })
  }

  const vuoto = !dati.ordine && !inModifica
  const nomiZone = [...new Set(dati.zone.map((z) => z.nome))]

  return (
    <>
      <Intestazione
        titolo="Ordine di servizio"
        sottotitolo={`${evento.nome} · ${formatData(evento.data, { weekday: 'short', day: 'numeric', month: 'long' })}${intervalloOre(evento.ora_inizio, evento.ora_fine) ? ' · ' + intervalloOre(evento.ora_inizio, evento.ora_fine) : ''}`}
        indietro={isStaff ? `/eventi/${id}` : '/turni'}
      />
      {evento.luogo && <p className="-mt-2 mb-3 flex items-center gap-1.5 text-sm text-slate-600"><Icona nome="pin" className="h-4 w-4" />{evento.luogo}</p>}
      {/* Azioni sotto il titolo: sul telefono il titolo resta intero */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {isStaff && dati.ordine && !inModifica && <Bottone className="min-h-10 text-sm" onClick={() => setModifica(true)}>Modifica</Bottone>}
        {isStaff && inModifica && dati.ordine && <Bottone variante="secondario" className="min-h-10 text-sm" onClick={annulla}>Annulla modifiche</Bottone>}
        {!inModifica && <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => void scaricaPdfOrdineServizio(evento, o, personale)}>PDF</Bottone>}
        {!inModifica && (
          <Link to={`/eventi/${id}/carico`} className="inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium text-brand-700 ring-1 ring-brand-200"><Icona nome="carico" className="h-4 w-4" />Lista di carico →</Link>
        )}
        {!inModifica && (
          <Link to={`/eventi/${id}/documenti`} className="inline-flex min-h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium text-brand-700 ring-1 ring-brand-200"><Icona nome="documenti" className="h-4 w-4" />Documenti reparto →</Link>
        )}
      </div>
      {messaggio && <div className="mb-3" onClick={() => setMessaggio(null)}><Avviso tipo={messaggio.tipo}>{messaggio.testo}</Avviso></div>}
      {vuoto && <Avviso tipo="info">L’ordine di servizio non è ancora pronto: lo trovi qui appena il responsabile lo compila.</Avviso>}

      {modelli && inModifica && (
        <Scheda className="mb-4 space-y-2">
          <p className="font-medium">Da quale evento copiare l’ordine di servizio?</p>
          <Select defaultValue="" onChange={(e) => void usaModello(e.target.value)} aria-label="Evento da usare come modello">
            <option value="">Scegli un evento…</option>
            {modelli.map((m) => <option key={m.evento_id} value={m.evento_id}>{formatData(m.data, { day: 'numeric', month: 'short', year: 'numeric' })} · {m.nome}</option>)}
          </Select>
          <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => setModelli(null)}>Chiudi</Bottone>
        </Scheda>
      )}

      {inModifica ? (
        <ModificaOrdine
          o={o}
          cambia={cambia}
          nomiZone={nomiZone}
          haZone={dati.zone.some((z) => z.voci.length > 0)}
          onScalettaTipo={applicaScaletta}
          onImportaZone={importaDalleZone}
          onModello={() => void apriModelli()}
          onCaricaAllegati={(f) => void caricaAllegati(f)}
          onEliminaAllegato={(a) => void eliminaAllegato(a)}
          caricamentoAllegati={caricamentoAllegati}
        />
      ) : (
        <VistaOrdine
          o={o}
          isStaff={isStaff}
          personale={personale}
          onSpunta={isStaff ? spunta : undefined}
          onMaltempo={isStaff ? (maltempo) => void salvaSubito({ maltempo }) : undefined}
          onApriAllegato={apriAllegato}
        />
      )}

      {inModifica && (
        <div className="pb-safe sticky bottom-20 z-10 md:bottom-4">
          <Bottone className="w-full shadow-lg" caricamento={salvataggio} disabled={!modificato && !!dati.ordine} onClick={() => void salva()}>Salva ordine di servizio</Bottone>
        </div>
      )}
    </>
  )
}
