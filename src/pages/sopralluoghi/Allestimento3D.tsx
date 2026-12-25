import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import PannelloTavoli from '../../components/PannelloTavoli'
import Pianta2D from '../../components/Pianta2D'
import { Avviso, Bottone, Caricamento, Input, Select } from '../../components/ui'
import {
  CATALOGO, PAVIMENTI, SEDIE, TOVAGLIE, allestimentoIniziale, lunghezzaSegmento, normalizzaAllestimento, postiOggetto, postoLibero, riepilogo, sedieMaxImperiale,
  segmentiPareti, stanzaRettangolare, voceCatalogo, type Allestimento, type CategoriaArredo, type Oggetto, type Punto,
} from '../../lib/allestimento'
import { compare, ingrandisce, sfuma } from '../../lib/animazioni'
import { caricaFile, linkFirmati } from '../../lib/file'
import { formatData } from '../../lib/format'
import { MODELLI, type Modello } from '../../lib/modelli'
import { scaricaPdfPianta } from '../../lib/pdfPianta'
import { controllaSala, disponiTavoli, eTavolo, type OpzioniDisposizione } from '../../lib/pianta'
import { scaricaPdfRendering } from '../../lib/pdfRendering'
import { pianificaScatti, type Scatto } from '../../lib/rendering'
import { Scena3D, type Atmosfera, type Modo } from '../../lib/scena3d'
import { messaggioErrore, supabase } from '../../lib/supabase'
import type { FileSopralluogo, Sopralluogo } from '../../lib/types'
import { oppureErrore, useDati } from '../../lib/useDati'
import { Icona } from '../../components/aree'
import Presentazione3D from './Presentazione3D'

/** Sul computer pianta e 3D stanno anche affiancate */
type Vista = '3d' | 'pianta' | 'affiancate'
const VISTE: { valore: Vista; etichetta: string }[] = [{ valore: '3d', etichetta: '3D' }, { valore: 'pianta', etichetta: 'Pianta' }, { valore: 'affiancate', etichetta: 'Insieme' }]
type Pannello = 'tavoli' | 'arredi' | 'modelli' | 'stanza' | 'riepilogo'
const CATEGORIE: CategoriaArredo[] = ['Tavoli', 'Sedute', 'Cerimonia', 'Servizio', 'Intrattenimento', 'Aziendale', 'Decoro', 'Esterno']
const MAX_STORIA = 60

const nuovoId = () => crypto.randomUUID().slice(0, 8)
const arrotonda = (n: number) => Math.round(n * 100) / 100
const immagine = (f: FileSopralluogo) => !f.file_path.endsWith('.pdf')

/**
 * Allestimento 3D del sopralluogo: la sala si ricava dalle misure o dalla planimetria
 * (calibrata sul pavimento), le foto scattate in loco si applicano alle pareti e si
 * dispongono tavoli, sedie e arredi. Il render si scarica o si salva tra le foto.
 */
export default function Allestimento3D() {
  const { id } = useParams() as { id: string }
  const { dati, errore: erroreCaricamento, caricamento, ricarica } = useDati(async () => {
    const [s, file] = await Promise.all([
      supabase.from('sopralluoghi').select('id, titolo, data, misure, evento_id, allestimento').eq('id', id).single(),
      supabase.from('sopralluogo_file').select('*').eq('sopralluogo_id', id).order('created_at'),
    ])
    const sopralluogo = oppureErrore(s) as Pick<Sopralluogo, 'id' | 'titolo' | 'data' | 'misure' | 'evento_id'> & { allestimento: Partial<Allestimento> | null }
    // Ospiti attesi: dal preventivo dell'evento, meglio se già accettato. Se manca, si scrivono a mano.
    const { data: preventivi } = sopralluogo.evento_id
      ? await supabase.from('preventivi').select('ospiti, stato').eq('evento_id', sopralluogo.evento_id).not('ospiti', 'is', null).order('created_at', { ascending: false })
      : { data: [] }
    const preventivo = preventivi?.find((p) => p.stato === 'accettato') ?? preventivi?.find((p) => p.stato !== 'rifiutato')
    const files = (oppureErrore(file) as FileSopralluogo[]).filter(immagine)
    return { s: sopralluogo, ospitiPreventivo: (preventivo?.ospiti as number | undefined) ?? null, file: files, url: await linkFirmati('sopralluoghi', files.map((f) => f.file_path)) }
  }, [id])

  if (caricamento && !dati) return <Caricamento />
  if (!dati) return <Avviso>{erroreCaricamento || 'Sopralluogo non trovato'}</Avviso>
  return <EditorAllestimento key={dati.s.id} {...dati} ricarica={ricarica} />
}

function EditorAllestimento({ s, ospitiPreventivo, file, url, ricarica }: {
  s: Pick<Sopralluogo, 'id' | 'titolo' | 'data' | 'misure'> & { allestimento: Partial<Allestimento> | null }
  ospitiPreventivo: number | null
  file: FileSopralluogo[]
  url: Map<string, string>
  ricarica: () => Promise<void>
}) {
  const [allestimento, setAllestimento] = useState<Allestimento>(() => normalizzaAllestimento(s.allestimento, s.misure))
  const [storia, setStoria] = useState<Allestimento[]>([])
  const [modificato, setModificato] = useState(false)
  const [selezionato, setSelezionato] = useState<string | null>(null)
  const [vista, setVista] = useState<Vista>(() => (window.matchMedia('(min-width: 1200px)').matches ? 'affiancate' : '3d'))
  const [inquadrata, setInquadrata] = useState(0)
  const [atmosfera, setAtmosfera] = useState<Atmosfera>('giorno')
  const [modo, setModo] = useState<Modo>('sposta')
  const [aggancio, setAggancio] = useState(true)
  const [numeri, setNumeri] = useState(true)
  const [presenta, setPresenta] = useState(false)
  const [pannello, setPannello] = useState<Pannello>('arredi')
  const [pannelloAperto, setPannelloAperto] = useState(true)
  const [calibrazione, setCalibrazione] = useState<Punto[]>([])
  const [salvataggio, setSalvataggio] = useState(false)
  const [galleria, setGalleria] = useState<Galleria | null>(null)
  const [messaggio, setMessaggio] = useState<{ tipo: 'errore' | 'successo' | 'info'; testo: string } | null>(null)
  const contenitore = useRef<HTMLDivElement>(null)
  const scena = useRef<Scena3D | null>(null)
  // I gestori della scena leggono sempre lo stato più recente
  const stato = useRef({ allestimento, modo, calibrazione, storia })
  stato.current = { allestimento, modo, calibrazione, storia }

  /** Applica una modifica registrandola nella cronologia per "Annulla". */
  const modifica = useCallback((cambia: (a: Allestimento) => Allestimento) => {
    const prima = stato.current.allestimento
    const dopo = cambia(prima)
    if (dopo === prima) return
    setStoria((h) => [...h.slice(-MAX_STORIA + 1), prima])
    setAllestimento(dopo)
    setModificato(true)
  }, [])

  const modificaOggetto = useCallback((oid: string, campi: Partial<Oggetto>) => {
    modifica((a) => ({ ...a, oggetti: a.oggetti.map((o) => (o.id === oid ? { ...o, ...campi } : o)) }))
  }, [modifica])

  const annulla = useCallback(() => {
    const h = stato.current.storia
    if (!h.length) return
    setAllestimento(h[h.length - 1])
    setStoria(h.slice(0, -1))
    setModificato(true)
  }, [])

  // Creazione della scena (una volta)
  useEffect(() => {
    const sc = new Scena3D(contenitore.current!, {
      onSeleziona: setSelezionato,
      onSposta: (oid, x, z) => {
        const o = stato.current.allestimento.oggetti.find((v) => v.id === oid)
        if (o && (o.x !== x || o.z !== z)) modificaOggetto(oid, { x, z })
      },
      onPunto: (x, z) => {
        const { modo: m, allestimento: a, calibrazione: c } = stato.current
        if (m === 'pareti') {
          const punti = a.pareti.punti
          if (a.pareti.chiusa) return
          if (punti.length > 2 && punti[0][0] === x && punti[0][1] === z) {
            modifica((v) => ({ ...v, pareti: { ...v.pareti, chiusa: true } }))
            setModo('sposta')
            setMessaggio({ tipo: 'successo', testo: 'Stanza chiusa. Ora puoi aggiungere gli arredi.' })
            return
          }
          modifica((v) => ({ ...v, pareti: { ...v.pareti, punti: [...v.pareti.punti, [x, z]] } }))
        } else if (m === 'calibra') {
          if (c.length === 0) return setCalibrazione([[x, z]])
          const misurata = Math.hypot(x - c[0][0], z - c[0][1])
          setCalibrazione([])
          setModo('sposta')
          const testo = prompt('Distanza reale tra i due punti, in metri (es. 12,5)')
          const reale = Number((testo ?? '').replace(',', '.'))
          if (!a.planimetria || !(reale > 0) || misurata < 0.05) return setMessaggio({ tipo: 'info', testo: 'Calibrazione annullata.' })
          const fattore = reale / misurata
          modifica((v) => v.planimetria ? {
            ...v,
            planimetria: {
              ...v.planimetria,
              larghezza: arrotonda(v.planimetria.larghezza * fattore),
              // La scala parte dal primo punto, che resta fermo
              x: arrotonda(c[0][0] + (v.planimetria.x - c[0][0]) * fattore),
              z: arrotonda(c[0][1] + (v.planimetria.z - c[0][1]) * fattore),
            },
          } : v)
          setMessaggio({ tipo: 'successo', testo: `Planimetria in scala: larghezza ${arrotonda(a.planimetria.larghezza * fattore)} m.` })
        }
      },
    })
    scena.current = sc
    return () => {
      sc.distruggi()
      scena.current = null
    }
  }, [modifica, modificaOggetto])

  // Dopo aver caricato un modello la vista si adatta alla nuova location
  const daInquadrare = useRef(false)
  useEffect(() => {
    scena.current?.aggiorna(allestimento, url)
    if (daInquadrare.current) {
      daInquadrare.current = false
      scena.current?.inquadra()
      setInquadrata((n) => n + 1)
    }
  }, [allestimento, url])
  useEffect(() => scena.current?.seleziona(selezionato), [selezionato])
  // Per disegnare i muri e mettere in scala la planimetria si lavora sulla scena vista dall'alto
  const disegnaDaAlto = modo !== 'sposta'
  const mostraPianta = !disegnaDaAlto && !presenta && vista !== '3d'
  const affiancate = mostraPianta && vista === 'affiancate'
  useEffect(() => scena.current?.impostaVista(disegnaDaAlto ? 'pianta' : '3d'), [disegnaDaAlto])
  // Quando lo spazio della scena cambia, la sala torna tutta visibile
  useEffect(() => {
    const t = requestAnimationFrame(() => scena.current?.inquadra())
    return () => cancelAnimationFrame(t)
  }, [affiancate])
  useEffect(() => scena.current?.impostaModo(modo), [modo])
  useEffect(() => scena.current?.impostaAggancio(aggancio), [aggancio])
  useEffect(() => scena.current?.impostaNumeri(numeri), [numeri])
  useEffect(() => scena.current?.marcatori(calibrazione), [calibrazione])

  // I messaggi di conferma spariscono da soli
  useEffect(() => {
    if (messaggio?.tipo !== 'successo') return
    const t = setTimeout(() => setMessaggio(null), 5000)
    return () => clearTimeout(t)
  }, [messaggio])

  // Avviso prima di chiudere la pagina con modifiche non salvate
  useEffect(() => {
    if (!modificato) return
    const avvisa = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', avvisa)
    return () => window.removeEventListener('beforeunload', avvisa)
  }, [modificato])

  const oggetto = allestimento.oggetti.find((o) => o.id === selezionato) ?? null

  function aggiungi(tipo: Oggetto['tipo']) {
    const v = voceCatalogo(tipo)
    const [cx, cz] = scena.current?.centro() ?? [0, 0]
    const [x, z] = postoLibero(allestimento.oggetti, { tipo, lunghezza: v.lunghezza?.iniziale }, cx, cz)
    const nuovo: Oggetto = { id: nuovoId(), tipo, x, z, rot: 0 }
    if (v.sedie) nuovo.sedie = v.sedie.iniziali
    if (v.lunghezza) nuovo.lunghezza = v.lunghezza.iniziale
    modifica((a) => ({ ...a, oggetti: [...a.oggetti, nuovo] }))
    setSelezionato(nuovo.id)
    if (window.matchMedia('(max-width: 767px)').matches) setPannelloAperto(false)
  }

  function duplica() {
    if (!oggetto) return
    const [x, z] = postoLibero(allestimento.oggetti, oggetto, oggetto.x, oggetto.z)
    const copia = { ...oggetto, id: nuovoId(), x, z }
    modifica((a) => ({ ...a, oggetti: [...a.oggetti, copia] }))
    setSelezionato(copia.id)
  }

  const elimina = useCallback(() => {
    if (!selezionato) return
    modifica((a) => ({ ...a, oggetti: a.oggetti.filter((o) => o.id !== selezionato) }))
    setSelezionato(null)
  }, [modifica, selezionato])

  const ruota = useCallback((gradi: number) => {
    const o = stato.current.allestimento.oggetti.find((v) => v.id === selezionato)
    if (o) modificaOggetto(o.id, { rot: (((o.rot + gradi) % 360) + 360) % 360 })
  }, [modificaOggetto, selezionato])

  // Scorciatoie da tastiera: Canc elimina, R ruota, Ctrl+Z annulla
  useEffect(() => {
    const tasto = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, select, textarea')) return
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        annulla()
      } else if (e.key === 'Delete' || e.key === 'Backspace') elimina()
      else if (e.key.toLowerCase() === 'r') ruota(e.shiftKey ? -15 : 15)
      else if (e.key === 'Escape') {
        setSelezionato(null)
        setModo('sposta')
        setCalibrazione([])
      }
    }
    window.addEventListener('keydown', tasto)
    return () => window.removeEventListener('keydown', tasto)
  }, [annulla, elimina, ruota])

  const ospiti = allestimento.ospiti ?? ospitiPreventivo
  const controlli = useMemo(() => controllaSala(allestimento, ospiti), [allestimento, ospiti])
  const problemi = useMemo(() => new Set(controlli.filter((c) => c.livello === 'errore').flatMap((c) => c.ids)), [controlli])
  const sposta = useCallback((oid: string, x: number, z: number) => modificaOggetto(oid, { x, z }), [modificaOggetto])

  function disponi(opz: OpzioniDisposizione) {
    try {
      const esito = disponiTavoli(allestimento, opz, nuovoId)
      if (!esito.tavoli && esito.mancano) return setMessaggio({ tipo: 'errore', testo: 'Nessun tavolo ci sta: libera spazio, scegli un tavolo più piccolo o un passaggio più stretto.' })
      modifica((a) => ({ ...a, ospiti: opz.ospiti, oggetti: esito.oggetti }))
      setSelezionato(null)
      if (vista === '3d') setVista('pianta')
      const passaggio = `${Math.round(esito.passaggio * 100)} cm di passaggio`
      setMessaggio(esito.mancano
        ? { tipo: 'errore', testo: `In questa sala ci stanno ${esito.seduti} ospiti: ne restano fuori ${esito.mancano}. Prova più posti per tavolo o un passaggio più stretto.` }
        : { tipo: 'successo', testo: `${esito.seduti} ospiti seduti in ${esito.oggetti.filter(eTavolo).length} tavoli, almeno ${passaggio}.` })
    } catch (e) {
      setMessaggio({ tipo: 'errore', testo: messaggioErrore(e) })
    }
  }

  /** Numera da sinistra a destra, partendo dal fondo della sala. */
  function rinumera() {
    const ordine = allestimento.oggetti.filter((o) => eTavolo(o) && o.tipo !== 'sposi').sort((p, q) => Math.round(p.z - q.z) || p.x - q.x)
    const numeri = new Map(ordine.map((o, i) => [o.id, i + 1]))
    modifica((a) => ({ ...a, oggetti: a.oggetti.map((o) => (numeri.has(o.id) ? { ...o, numero: numeri.get(o.id) } : o)) }))
    setMessaggio({ tipo: 'successo', testo: `${ordine.length} tavoli rinumerati.` })
  }

  function applicaModello(m: Modello) {
    const vuoto = !allestimento.oggetti.length
    if (!vuoto && !confirm(`Caricare “${m.nome}”? Pareti e arredi attuali vengono sostituiti (puoi sempre annullare).`)) return
    // La planimetria e le foto restano disponibili: si tolgono solo dalla scena
    modifica(() => m.crea())
    daInquadrare.current = true
    setSelezionato(null)
    setModo('sposta')
    setMessaggio({ tipo: 'successo', testo: `${m.nome}: trascina, ruota o elimina gli arredi per adattarlo alla tua location.` })
    if (window.matchMedia('(max-width: 767px)').matches) setPannelloAperto(false)
  }

  async function salva() {
    setSalvataggio(true)
    setMessaggio(null)
    const { error } = await supabase.from('sopralluoghi').update({ allestimento }).eq('id', s.id)
    setSalvataggio(false)
    if (error) return setMessaggio({ tipo: 'errore', testo: messaggioErrore(error) })
    setModificato(false)
    setMessaggio({ tipo: 'successo', testo: 'Allestimento salvato.' })
  }

  /** Render realistico della sola vista corrente, con le proporzioni dello schermo. */
  async function scattaRender() {
    const sc = scena.current
    if (!sc || !contenitore.current) return
    setSelezionato(null)
    const { clientWidth: w, clientHeight: h } = contenitore.current
    await avviaRendering([sc.scattoCorrente()], Math.round(Math.max(1600, w * 2)), w / h)
  }

  /** Apre la scelta delle inquadrature del rendering finale. */
  function apriRenderingFinale() {
    setSelezionato(null)
    setModo('sposta')
    const scatti = pianificaScatti(allestimento)
    setAtmosfera('giorno')
    setGalleria({ fase: 'scelta', scatti, scelti: scatti.map(() => true), qualita: window.matchMedia('(max-width: 767px)').matches ? 1280 : 1920, foto: [], aperta: null, salvataggio: false })
  }

  async function avviaRendering(scatti: Scatto[], larghezza: number, rapporto?: number) {
    const sc = scena.current
    if (!sc || !scatti.length) return
    setGalleria((g) => ({ ...(g ?? { scelti: [], qualita: larghezza, aperta: null, salvataggio: false }), fase: 'in_corso', scatti, foto: [] }))
    // Attende che il riquadro di avanzamento compaia prima di occupare la GPU
    await new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 0)))
    try {
      await sc.rendering(scatti, larghezza, (n, blob) => {
        const foto = { titolo: scatti[n - 1].titolo, blob, url: URL.createObjectURL(blob) }
        setGalleria((g) => g && { ...g, foto: [...g.foto, foto] })
      }, rapporto, atmosfera)
      setGalleria((g) => g && { ...g, fase: 'pronta' })
    } catch (e) {
      setGalleria((g) => g && { ...g, fase: 'pronta' })
      setMessaggio({ tipo: 'errore', testo: `Rendering interrotto: ${messaggioErrore(e)}` })
    }
  }

  function chiudiGalleria() {
    galleria?.foto.forEach((f) => URL.revokeObjectURL(f.url))
    setGalleria(null)
  }

  async function salvaRendering() {
    if (!galleria?.foto.length) return
    setGalleria({ ...galleria, salvataggio: true })
    try {
      const giorno = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')
      for (const [i, f] of galleria.foto.entries()) {
        const percorso = await caricaFile('sopralluoghi', s.id, new File([f.blob], `render-${giorno}-${i + 1}.jpg`, { type: 'image/jpeg' }), 15 * 1024 * 1024)
        const { error } = await supabase.from('sopralluogo_file').insert({ sopralluogo_id: s.id, file_path: percorso, tipo: 'foto', didascalia: `Render · ${f.titolo}` })
        if (error) throw error
      }
      setMessaggio({ tipo: 'successo', testo: `${galleria.foto.length === 1 ? 'Render salvato' : `${galleria.foto.length} render salvati`} tra le foto del sopralluogo.` })
      chiudiGalleria()
      await ricarica()
    } catch (e) {
      setGalleria((g) => g && { ...g, salvataggio: false })
      setMessaggio({ tipo: 'errore', testo: messaggioErrore(e) })
    }
  }

  async function pdfRendering() {
    if (!galleria?.foto.length) return
    const righe = [
      r.coperti ? `${r.coperti} coperti · ${r.tavoli} tavoli` : '',
      r.cerimonia ? `${r.cerimonia} posti in platea o cerimonia` : '',
      r.area ? `Superficie sala ${Math.round(r.area)} m²` : '',
      ...r.righe.slice(0, 14).map(({ voce, quantita }) => `${quantita} × ${voce.nome}`),
    ].filter(Boolean)
    await scaricaPdfRendering(s.titolo, s.data, righe, galleria.foto)
  }

  const r = useMemo(() => riepilogo(allestimento), [allestimento])
  const voce = oggetto ? voceCatalogo(oggetto.tipo) : null
  const sedieMax = oggetto && voce?.sedie ? (oggetto.tipo === 'imperiale' ? sedieMaxImperiale(oggetto.lunghezza ?? 4.8) : voce.sedie.max) : 0

  return (
    <div className={`fixed inset-0 z-40 flex flex-col md:flex-row ${presenta ? 'bg-[#0d0d0f]' : 'bg-slate-100'}`}>
      <div className="relative min-h-0 flex-1">
        <div ref={contenitore} className={`absolute inset-y-0 right-0 ${affiancate ? 'left-0 md:left-1/2' : 'left-0'}`} />
        {mostraPianta && (
          <div className={`absolute inset-y-0 left-0 ${affiancate ? 'right-0 border-slate-300 md:right-1/2 md:border-r' : 'right-0'}`}>
            <Pianta2D
              allestimento={allestimento}
              selezionato={selezionato}
              problemi={problemi}
              aggancio={aggancio}
              numeri={numeri}
              urlPlanimetria={allestimento.planimetria ? url.get(allestimento.planimetria.file_path) : undefined}
              inquadra={inquadrata}
              onSeleziona={setSelezionato}
              onSposta={sposta}
            />
          </div>
        )}

        {presenta && (
          <Presentazione3D allestimento={allestimento} titolo={s.titolo} scena={scena.current} numeri={numeri} onNumeri={setNumeri} onEsci={() => setPresenta(false)} />
        )}

        {!presenta && <>
        {/* Barra superiore */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 max-sm:flex-wrap">
          <div className="pointer-events-auto flex min-w-0 items-center gap-2 max-sm:w-full rounded-2xl bg-white/90 px-3 py-2 shadow-sm ring-1 ring-slate-200 backdrop-blur">
            <Link
              to={`/sopralluoghi/${s.id}`}
              onClick={(e) => { if (modificato && !confirm('Uscire senza salvare le modifiche?')) e.preventDefault() }}
              className="text-sm text-slate-500 hover:text-slate-800"
              aria-label="Torna al sopralluogo"
            >
              ←
            </Link>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{s.titolo}</p>
              <p className="truncate text-xs text-slate-500">{r.coperti ? `${r.coperti} coperti` : 'Allestimento'} · {formatData(s.data)}</p>
            </div>
          </div>
          <div className="pointer-events-auto ml-auto flex gap-2">
            <span className="hidden sm:block"><BottoneMappa onClick={annulla} disabled={!storia.length} etichetta="Annulla (Ctrl+Z)">↶</BottoneMappa></span>
            <Bottone
              variante="secondario"
              className="min-h-10 px-3 text-sm shadow-sm"
              aria-label="Presenta al cliente"
              title="Presenta al cliente: viste pronte, tour e livelli"
              disabled={!allestimento.oggetti.length}
              onClick={() => { setSelezionato(null); setModo('sposta'); setVista('3d'); setPresenta(true) }}
            >
              ▶<span className="hidden sm:inline"> Presenta</span>
            </Bottone>
            <Bottone variante="secondario" className="min-h-10 px-3 text-sm shadow-sm" aria-label="Rendering finale" title="Rendering finale" onClick={apriRenderingFinale} disabled={!allestimento.oggetti.length && !allestimento.pareti.punti.length}>
              <Icona nome="scintille" className="h-4 w-4" /><span className="hidden sm:inline"> Rendering</span>
            </Bottone>
            <Bottone className="min-h-10 px-3 text-sm shadow-sm" caricamento={salvataggio} disabled={!modificato} onClick={() => void salva()}>
              {modificato ? 'Salva' : 'Salvato'}
            </Bottone>
          </div>
        </div>

        {/* Vista e opzioni */}
        <div className="absolute top-[72px] left-3 flex flex-col items-start gap-2 sm:top-20">
          <div className="flex overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            {VISTE.map((v) => (
              <button
                key={v.valore}
                aria-pressed={vista === v.valore}
                onClick={() => { setVista(v.valore); setModo('sposta') }}
                className={`min-h-10 px-3 text-sm font-medium ${v.valore === 'affiancate' ? 'hidden md:block' : ''} ${vista === v.valore ? 'bg-slate-900 text-white' : 'text-slate-700'}`}
              >
                {v.etichetta}
              </button>
            ))}
          </div>
          <span className="contents sm:hidden"><BottoneMappa onClick={annulla} disabled={!storia.length} etichetta="Annulla l'ultima modifica">↶</BottoneMappa></span>
          <BottoneMappa onClick={() => { scena.current?.inquadra(); setInquadrata((n) => n + 1) }} etichetta="Inquadra la sala">⤢</BottoneMappa>
          <BottoneMappa onClick={() => setAggancio((v) => !v)} attivo={aggancio} etichetta="Griglia e aggancio a 25 cm">#</BottoneMappa>
          <BottoneMappa onClick={() => setNumeri((v) => !v)} attivo={numeri} etichetta="Numeri dei tavoli">T1</BottoneMappa>
          {(!mostraPianta || affiancate) && <BottoneMappa onClick={() => void scattaRender()} etichetta="Render realistico della vista 3D"><Icona nome="fotocamera" className="h-5 w-5" /></BottoneMappa>}
        </div>

        {/* Messaggi e istruzioni */}
        <div className="pointer-events-none absolute top-32 right-3 left-16 flex sm:top-20 sm:left-36 justify-center">
          <div className="pointer-events-auto w-full max-w-sm space-y-2">
            {modo === 'pareti' && (
              <Avviso tipo="info">
                Tocca il pavimento per aggiungere gli angoli della sala. Tocca il punto verde per chiuderla.{' '}
                <button className="font-semibold underline" onClick={() => setModo('sposta')}>Fine</button>
              </Avviso>
            )}
            {modo === 'calibra' && (
              <Avviso tipo="info">
                {calibrazione.length ? 'Ora tocca il secondo punto.' : 'Tocca due punti della planimetria di cui conosci la distanza (es. i due lati di una parete).'}{' '}
                <button className="font-semibold underline" onClick={() => { setModo('sposta'); setCalibrazione([]) }}>Annulla</button>
              </Avviso>
            )}
            {messaggio && (
              <div onClick={() => setMessaggio(null)}>
                <Avviso tipo={messaggio.tipo}>{messaggio.testo}</Avviso>
              </div>
            )}
          </div>
        </div>

        {/* Comandi dell'arredo selezionato */}
        {oggetto && voce && (
          <div className="absolute inset-x-3 bottom-3 mx-auto max-w-xl rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-slate-200 backdrop-blur">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="truncate text-sm font-semibold">
                {voce.nome}
                {voce.sedie && <span className="font-normal text-slate-500"> · {postiOggetto(oggetto)} posti</span>}
              </p>
              <button className="text-sm text-slate-500" onClick={() => setSelezionato(null)} aria-label="Deseleziona">✕</button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <BottonePiccolo onClick={() => ruota(-15)} etichetta="Ruota a sinistra">⟲ 15°</BottonePiccolo>
              <BottonePiccolo onClick={() => ruota(15)} etichetta="Ruota a destra">⟳ 15°</BottonePiccolo>
              <BottonePiccolo onClick={() => ruota(90)} etichetta="Ruota di 90°">90°</BottonePiccolo>
              {voce.sedie && (
                <Contatore
                  etichetta="Sedie"
                  valore={oggetto.sedie ?? voce.sedie.iniziali}
                  min={0}
                  max={sedieMax}
                  onChange={(n) => modificaOggetto(oggetto.id, { sedie: n })}
                />
              )}
              {voce.categoria === 'Tavoli' && voce.sedie && oggetto.tipo !== 'sposi' && (
                <label className="flex items-center gap-1 text-xs text-slate-600">
                  N°
                  <input
                    key={oggetto.id}
                    inputMode="numeric"
                    className="h-9 w-14 rounded-lg border border-slate-300 px-2 text-sm"
                    placeholder="auto"
                    defaultValue={oggetto.numero ?? ''}
                    aria-label="Numero del tavolo come sulla planimetria"
                    onBlur={(e) => {
                      const n = Number(e.target.value)
                      const numero = e.target.value.trim() && Number.isInteger(n) && n > 0 && n < 1000 ? n : undefined
                      if (numero !== oggetto.numero) modificaOggetto(oggetto.id, { numero })
                    }}
                  />
                </label>
              )}
              {voce.lunghezza && (
                <Contatore
                  etichetta="Lungh."
                  valore={oggetto.lunghezza ?? voce.lunghezza.iniziale}
                  min={voce.lunghezza.min}
                  max={voce.lunghezza.max}
                  passo={oggetto.tipo === 'imperiale' ? 0.6 : 0.5}
                  unita=" m"
                  onChange={(n) => {
                    const campi: Partial<Oggetto> = { lunghezza: arrotonda(n) }
                    // Una tavolata più lunga si riempie di sedie, una più corta le perde
                    if (oggetto.tipo === 'imperiale') campi.sedie = Math.min(sedieMaxImperiale(n), Math.max(0, (oggetto.sedie ?? 0) + Math.round((n - (oggetto.lunghezza ?? n)) / 0.6) * 2))
                    modificaOggetto(oggetto.id, campi)
                  }}
                />
              )}
              <div className="ml-auto flex gap-2">
                <BottonePiccolo onClick={() => modificaOggetto(oggetto.id, { bloccato: !oggetto.bloccato })} etichetta={oggetto.bloccato ? 'Sblocca' : 'Blocca'}>
                  {oggetto.bloccato ? 'Sblocca' : 'Blocca'}
                </BottonePiccolo>
                <BottonePiccolo onClick={duplica} etichetta="Duplica">Duplica</BottonePiccolo>
                <BottonePiccolo onClick={elimina} etichetta="Elimina" pericolo>Elimina</BottonePiccolo>
              </div>
            </div>
          </div>
        )}
        </>}
      </div>

      {/* Pannello laterale (in basso sul telefono) */}
      <aside className={`${presenta ? 'hidden' : 'flex'} flex-col border-slate-200 bg-white md:h-full md:w-80 md:border-l ${pannelloAperto ? 'max-h-[45vh] md:max-h-none' : ''} border-t md:border-t-0`}>
        <div className="flex items-center border-b border-slate-200">
          {(['tavoli', 'arredi', 'modelli', 'stanza', 'riepilogo'] as Pannello[]).map((p) => (
            <button
              key={p}
              onClick={() => { setPannello(p); setPannelloAperto(true) }}
              className={`min-h-11 flex-1 text-sm font-medium capitalize ${pannello === p && pannelloAperto ? 'border-b-2 border-slate-900 text-slate-900' : 'text-slate-500'}`}
            >
              {p === 'riepilogo' ? 'Totale' : p === 'stanza' ? 'Sala' : p}
            </button>
          ))}
          <button className="min-h-11 px-3 text-slate-500 md:hidden" onClick={() => setPannelloAperto((v) => !v)} aria-label={pannelloAperto ? 'Chiudi pannello' : 'Apri pannello'}>
            {pannelloAperto ? '▾' : '▴'}
          </button>
        </div>
        {pannelloAperto && (
          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            {pannello === 'tavoli' && (
              <PannelloTavoli
                allestimento={allestimento}
                ospiti={ospiti}
                daPreventivo={allestimento.ospiti === undefined}
                controlli={controlli}
                onOspiti={(n) => modifica((a) => ({ ...a, ospiti: n }))}
                onDisponi={disponi}
                onSeleziona={(oid) => { setSelezionato(oid); if (vista === '3d') setVista('pianta') }}
                onRinumera={rinumera}
                onStile={(st) => modifica((a) => ({ ...a, stile: { ...a.stile, ...st } }))}
                onPdf={async (formato) => {
                  try {
                    await scaricaPdfPianta(allestimento, { titolo: s.titolo, data: s.data, ospiti, formato })
                  } catch (e) {
                    setMessaggio({ tipo: 'errore', testo: `PDF non creato: ${messaggioErrore(e)}` })
                  }
                }}
              />
            )}
            {pannello === 'arredi' && <PannelloArredi onAggiungi={aggiungi} vuoto={!allestimento.oggetti.length} onModelli={() => setPannello('modelli')} />}
            {pannello === 'modelli' && <PannelloModelli onScegli={applicaModello} />}
            {pannello === 'stanza' && (
              <PannelloStanza
                allestimento={allestimento}
                file={file}
                url={url}
                misure={s.misure}
                modo={modo}
                modifica={modifica}
                onDisegna={() => {
                  modifica((a) => ({ ...a, pareti: { ...a.pareti, punti: [], chiusa: false }, foto_pareti: {} }))
                  setModo('pareti')
                  setSelezionato(null)
                }}
                onContinua={() => setModo('pareti')}
                onCalibra={() => { setModo('calibra'); setCalibrazione([]); setSelezionato(null) }}
              />
            )}
            {pannello === 'riepilogo' && <PannelloRiepilogo r={r} />}
          </div>
        )}
      </aside>

      {galleria && (
        <FinestraRendering
          galleria={galleria}
          titolo={s.titolo}
          atmosfera={atmosfera}
          onAtmosfera={setAtmosfera}
          onCambia={setGalleria}
          onAvvia={() => void avviaRendering(galleria.scatti.filter((_, i) => galleria.scelti[i]), galleria.qualita)}
          onPdf={() => void pdfRendering()}
          onSalva={() => void salvaRendering()}
          onChiudi={chiudiGalleria}
        />
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Rendering finale
// ---------------------------------------------------------------------------
interface Galleria {
  fase: 'scelta' | 'in_corso' | 'pronta'
  scatti: Scatto[]
  scelti: boolean[]
  qualita: number
  foto: { titolo: string; blob: Blob; url: string }[]
  /** Indice della foto ingrandita */
  aperta: number | null
  salvataggio: boolean
}

const QUALITA = [
  { valore: 1280, etichetta: 'Standard · 1280×720', nota: 'veloce, adatta al telefono' },
  { valore: 1920, etichetta: 'Alta · Full HD', nota: 'per presentazioni e PDF' },
  { valore: 2560, etichetta: 'Massima · 2560×1440', nota: 'più lenta' },
]

const ATMOSFERE: { valore: Atmosfera; etichetta: string }[] = [{ valore: 'giorno', etichetta: 'Giorno' }, { valore: 'tramonto', etichetta: 'Tramonto' }, { valore: 'sera', etichetta: 'Sera' }]

function FinestraRendering({ galleria: g, titolo, atmosfera, onAtmosfera, onCambia, onAvvia, onPdf, onSalva, onChiudi }: {
  galleria: Galleria
  titolo: string
  atmosfera: Atmosfera
  onAtmosfera: (a: Atmosfera) => void
  onCambia: (g: Galleria) => void
  onAvvia: () => void
  onPdf: () => void
  onSalva: () => void
  onChiudi: () => void
}) {
  const scelti = g.scelti.filter(Boolean).length
  const aperta = g.aperta !== null ? g.foto[g.aperta] : null
  return (
    <div ref={sfuma} className="fixed inset-0 z-50 flex flex-col bg-slate-950 text-white" role="dialog" aria-modal="true" aria-label="Rendering finale">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 p-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">Rendering finale · {titolo}</p>
          <p className="text-xs text-slate-400">
            {g.fase === 'scelta' && `${scelti} inquadrature scelte`}
            {g.fase === 'in_corso' && `Scatto ${Math.min(g.foto.length + 1, g.scatti.length)} di ${g.scatti.length}: ${g.scatti[g.foto.length]?.titolo ?? ''}…`}
            {g.fase === 'pronta' && `${g.foto.length} immagini pronte`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {g.fase === 'scelta' && <Bottone variante="secondario" className="min-h-10 text-sm" disabled={!scelti} onClick={onAvvia}>Avvia rendering</Bottone>}
          {g.fase === 'pronta' && g.foto.length > 0 && (
            <>
              <Bottone variante="secondario" className="min-h-10 text-sm" onClick={onPdf}>Scarica PDF</Bottone>
              <Bottone variante="secondario" className="min-h-10 text-sm" caricamento={g.salvataggio} onClick={onSalva}>Salva nel sopralluogo</Bottone>
            </>
          )}
          <Bottone variante="fantasma" className="min-h-10 text-sm text-white hover:bg-white/10" disabled={g.fase === 'in_corso'} onClick={onChiudi}>Chiudi</Bottone>
        </div>
      </div>

      {g.fase === 'in_corso' && (
        <div className="h-1 bg-white/10">
          <div className="h-1 bg-brand-500 transition-all" style={{ width: `${(g.foto.length / g.scatti.length) * 100}%` }} />
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {g.fase === 'scelta' ? (
          <div className="mx-auto max-w-xl space-y-4">
            <p className="text-sm text-slate-300">
              Le inquadrature sono calcolate dalla tua sala: vista d’insieme, pianta, viste ad altezza d’occhio dall’ingresso e per ogni zona.
              Il rendering aggiunge soffitto con luci calde, riflessi, ombre morbide e cielo. Qui sotto scegli anche l’ora del giorno.
            </p>
            <ul className="divide-y divide-white/10 rounded-xl ring-1 ring-white/10">
              {g.scatti.map((sc, i) => (
                <li key={i}>
                  <label className="flex min-h-11 items-center gap-3 px-3">
                    <input type="checkbox" className="h-5 w-5" checked={g.scelti[i]} onChange={(e) => onCambia({ ...g, scelti: g.scelti.map((v, k) => (k === i ? e.target.checked : v)) })} />
                    <span className="text-sm">{sc.titolo}</span>
                    <span className="ml-auto text-xs text-slate-400">{sc.casaDiBambola || sc.posizione[1] > 4 ? 'dall’alto' : 'altezza occhi'}</span>
                  </label>
                </li>
              ))}
            </ul>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Luce</legend>
              <div className="grid grid-cols-3 gap-2">
                {ATMOSFERE.map((t) => (
                  <label key={t.valore} className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl text-sm font-medium has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white ${atmosfera === t.valore ? 'bg-white text-slate-900' : 'bg-white/10'}`}>
                    <input type="radio" name="luce" className="sr-only" checked={atmosfera === t.valore} onChange={() => onAtmosfera(t.valore)} />
                    {t.etichetta}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="space-y-2">
              <legend className="mb-1 text-sm font-medium">Qualità</legend>
              {QUALITA.map((q) => (
                <label key={q.valore} className="flex items-center gap-3 text-sm">
                  <input type="radio" name="qualita" className="h-4 w-4" checked={g.qualita === q.valore} onChange={() => onCambia({ ...g, qualita: q.valore })} />
                  {q.etichetta} <span className="text-xs text-slate-400">{q.nota}</span>
                </label>
              ))}
            </fieldset>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.foto.map((f, i) => (
              <li key={i} ref={compare}>
                <button className="block w-full overflow-hidden rounded-xl bg-black text-left ring-1 ring-white/10" onClick={() => onCambia({ ...g, aperta: i })}>
                  <img src={f.url} alt={f.titolo} className="aspect-video w-full object-cover" />
                  <span className="block px-3 py-2 text-sm">{f.titolo}</span>
                </button>
              </li>
            ))}
            {g.fase === 'in_corso' && g.scatti.slice(g.foto.length).map((sc, i) => (
              <li key={`attesa-${i}`} className="flex aspect-video items-center justify-center rounded-xl text-sm text-slate-500 ring-1 ring-white/10">
                {i === 0 ? 'In corso…' : sc.titolo}
              </li>
            ))}
          </ul>
        )}
      </div>

      {aperta && g.aperta !== null && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black p-3" role="dialog" aria-modal="true" aria-label={aperta.titolo}>
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="truncate text-sm font-medium">{aperta.titolo} · {g.aperta + 1}/{g.foto.length}</p>
            <div className="flex gap-2">
              <a href={aperta.url} download={`${titolo} - ${aperta.titolo}.jpg`} className="inline-flex min-h-10 items-center rounded-xl bg-white px-3 text-sm font-medium text-slate-900">Scarica</a>
              <Bottone variante="fantasma" className="min-h-10 text-sm text-white hover:bg-white/10" onClick={() => onCambia({ ...g, aperta: null })}>Chiudi</Bottone>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <img key={g.aperta} ref={ingrandisce} src={aperta.url} alt={aperta.titolo} className="max-h-full max-w-full object-contain" />
            {g.aperta > 0 && <button className="absolute left-1 h-12 w-12 rounded-full bg-white/15 text-2xl" onClick={() => onCambia({ ...g, aperta: g.aperta! - 1 })} aria-label="Precedente">‹</button>}
            {g.aperta < g.foto.length - 1 && <button className="absolute right-1 h-12 w-12 rounded-full bg-white/15 text-2xl" onClick={() => onCambia({ ...g, aperta: g.aperta! + 1 })} aria-label="Successiva">›</button>}
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Pannelli
// ---------------------------------------------------------------------------
function PannelloModelli({ onScegli }: { onScegli: (m: Modello) => void }) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500">Location complete già allestite: caricane una e adattala trascinando, ruotando o eliminando gli arredi.</p>
      {(['Feste private', 'Eventi aziendali'] as const).map((g) => (
        <section key={g} className="space-y-2 pt-1">
          <h3 className="text-xs font-medium text-slate-500">{g}</h3>
          {MODELLI.filter((m) => m.gruppo === g).map((m) => (
            <button key={m.chiave} onClick={() => onScegli(m)} className="block w-full rounded-xl p-3 text-left ring-1 ring-slate-200 hover:bg-slate-50 active:bg-slate-100">
              <span className="block text-sm font-semibold">{m.nome}</span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">{m.descrizione}</span>
            </button>
          ))}
        </section>
      ))}
    </div>
  )
}

function PannelloArredi({ onAggiungi, vuoto, onModelli }: { onAggiungi: (tipo: Oggetto['tipo']) => void; vuoto: boolean; onModelli: () => void }) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-500">Tocca un arredo per aggiungerlo al centro della vista, poi trascinalo nella sala.</p>
      {vuoto && (
        <button onClick={onModelli} className="block w-full rounded-xl bg-slate-900 p-3 text-left text-white">
          <span className="block text-sm font-semibold">Parti da una location completa →</span>
          <span className="block text-xs text-slate-300">Matrimonio, compleanno, anniversario, convention, aperitivo, cena di gala</span>
        </button>
      )}
      {CATEGORIE.map((c) => (
        <section key={c}>
          <h3 className="mb-1.5 text-xs font-medium text-slate-500">{c}</h3>
          <div className="grid grid-cols-2 gap-2">
            {CATALOGO.filter((v) => v.categoria === c).map((v) => (
              <button key={v.tipo} onClick={() => onAggiungi(v.tipo)} className="rounded-xl p-2 text-left ring-1 ring-slate-200 hover:bg-slate-50 active:bg-slate-100">
                <span className="block text-sm leading-tight font-medium">{v.nome}</span>
                <span className="block text-[11px] leading-tight text-slate-500">{v.dettaglio}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function PannelloStanza({ allestimento: a, file, url, misure, modo, modifica, onDisegna, onContinua, onCalibra }: {
  allestimento: Allestimento
  file: FileSopralluogo[]
  url: Map<string, string>
  misure: string | null
  modo: Modo
  modifica: (cambia: (a: Allestimento) => Allestimento) => void
  onDisegna: () => void
  onContinua: () => void
  onCalibra: () => void
}) {
  const xs = a.pareti.punti.map((p) => p[0]), zs = a.pareti.punti.map((p) => p[1])
  const [larghezza, setLarghezza] = useState(String(xs.length ? arrotonda(Math.max(...xs) - Math.min(...xs)) : allestimentoIniziale(misure).pareti.punti[1][0] * 2))
  const [profondita, setProfondita] = useState(String(zs.length ? arrotonda(Math.max(...zs) - Math.min(...zs)) : 10))
  const segmenti = segmentiPareti(a.pareti)
  const planimetrie = [...file].sort((x, y) => (x.tipo === 'planimetria' ? 0 : 1) - (y.tipo === 'planimetria' ? 0 : 1))
  const foto = file.filter((f) => f.tipo === 'foto')
  const numero = (v: string) => Number(v.replace(',', '.'))

  return (
    <div className="space-y-5">
      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Pareti</h3>
        <div className="grid grid-cols-3 gap-2">
          <MiniCampo etichetta="Larghezza m"><Input inputMode="decimal" className="min-h-10" value={larghezza} onChange={(e) => setLarghezza(e.target.value)} /></MiniCampo>
          <MiniCampo etichetta="Profondità m"><Input inputMode="decimal" className="min-h-10" value={profondita} onChange={(e) => setProfondita(e.target.value)} /></MiniCampo>
          <MiniCampo etichetta="Altezza m">
            <Input
              inputMode="decimal"
              className="min-h-10"
              defaultValue={a.pareti.altezza}
              onBlur={(e) => {
                const h = numero(e.target.value)
                if (h >= 2 && h <= 20 && h !== a.pareti.altezza) modifica((v) => ({ ...v, pareti: { ...v.pareti, altezza: h } }))
              }}
            />
          </MiniCampo>
        </div>
        <Bottone
          variante="secondario"
          className="min-h-10 w-full text-sm"
          onClick={() => {
            const l = numero(larghezza), p = numero(profondita)
            if (!(l >= 1 && l <= 200 && p >= 1 && p <= 200)) return alert('Inserisci larghezza e profondità tra 1 e 200 m')
            modifica((v) => ({ ...v, pareti: { ...v.pareti, punti: stanzaRettangolare(l, p), chiusa: true }, foto_pareti: {} }))
          }}
        >
          Sala rettangolare {larghezza}×{profondita} m
        </Bottone>
        <div className="grid grid-cols-2 gap-2">
          <Bottone variante="secondario" className="min-h-10 text-sm" onClick={onDisegna}>Disegna a mano</Bottone>
          {!a.pareti.chiusa && a.pareti.punti.length > 0 && modo !== 'pareti' ? (
            <Bottone variante="secondario" className="min-h-10 text-sm" onClick={onContinua}>Continua</Bottone>
          ) : (
            <Bottone
              variante="secondario"
              className="min-h-10 text-sm"
              disabled={!a.pareti.punti.length}
              onClick={() => modifica((v) => ({ ...v, pareti: { ...v.pareti, punti: v.pareti.chiusa ? v.pareti.punti : v.pareti.punti.slice(0, -1), chiusa: false } }))}
            >
              {a.pareti.chiusa ? 'Apri un lato' : 'Togli ultimo punto'}
            </Bottone>
          )}
        </div>
        <p className="text-xs text-slate-500">Per sale non rettangolari usa “Disegna a mano” sopra la planimetria: gli angoli si agganciano ogni 10 cm e alle linee dritte.</p>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Pavimento</h3>
        <Select className="min-h-10" value={a.pavimento} onChange={(e) => modifica((v) => ({ ...v, pavimento: e.target.value as Allestimento['pavimento'] }))}>
          {PAVIMENTI.map((p) => <option key={p.valore} value={p.valore}>{p.etichetta}</option>)}
        </Select>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Tovaglie e sedie</h3>
        <Campioni
          etichetta="Tovaglie"
          voci={TOVAGLIE}
          valore={a.stile?.tovaglia ?? 'bianco'}
          onChange={(tovaglia) => modifica((v) => ({ ...v, stile: { ...v.stile, tovaglia } }))}
        />
        <Campioni
          etichetta="Sedie"
          voci={SEDIE}
          valore={a.stile?.sedie ?? 'naturale'}
          onChange={(sedie) => modifica((v) => ({ ...v, stile: { ...v.stile, sedie } }))}
        />
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Planimetria sul pavimento</h3>
        {file.length === 0 ? (
          <p className="text-xs text-slate-500">Carica la planimetria o una foto dall’alto nella scheda del sopralluogo.</p>
        ) : (
          <>
            <Select
              className="min-h-10"
              value={a.planimetria?.file_path ?? ''}
              onChange={(e) => {
                const percorso = e.target.value
                modifica((v) => ({
                  ...v,
                  planimetria: percorso ? { file_path: percorso, larghezza: v.planimetria?.larghezza ?? 20, x: v.planimetria?.x ?? 0, z: v.planimetria?.z ?? 0, opacita: v.planimetria?.opacita ?? 0.7 } : null,
                }))
              }}
            >
              <option value="">Nessuna</option>
              {planimetrie.map((f, i) => <option key={f.id} value={f.file_path}>{f.tipo === 'planimetria' ? 'Planimetria' : 'Foto'} {i + 1} · {formatData(f.created_at.slice(0, 10))}</option>)}
            </Select>
            {a.planimetria && (
              <>
                <div className="grid grid-cols-3 gap-2">
                  <CampoNumero etichetta="Larghezza m" valore={a.planimetria.larghezza} min={1} onChange={(n) => modifica((v) => v.planimetria ? { ...v, planimetria: { ...v.planimetria, larghezza: n } } : v)} />
                  <CampoNumero etichetta="Sposta X" valore={a.planimetria.x} onChange={(n) => modifica((v) => v.planimetria ? { ...v, planimetria: { ...v.planimetria, x: n } } : v)} />
                  <CampoNumero etichetta="Sposta Z" valore={a.planimetria.z} onChange={(n) => modifica((v) => v.planimetria ? { ...v, planimetria: { ...v.planimetria, z: n } } : v)} />
                </div>
                <label className="block text-xs text-slate-600">
                  Trasparenza
                  <input
                    type="range"
                    min={0.2}
                    max={1}
                    step={0.05}
                    value={a.planimetria.opacita}
                    onChange={(e) => modifica((v) => v.planimetria ? { ...v, planimetria: { ...v.planimetria, opacita: Number(e.target.value) } } : v)}
                    className="block w-full"
                  />
                </label>
                <Bottone variante="secondario" className="min-h-10 w-full text-sm" onClick={onCalibra}>Metti in scala con due punti</Bottone>
              </>
            )}
          </>
        )}
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Foto sulle pareti</h3>
        {foto.length === 0 ? (
          <p className="text-xs text-slate-500">Scatta una foto frontale di ogni parete durante il sopralluogo: qui la applichi al lato interno della parete corrispondente.</p>
        ) : segmenti.length === 0 ? (
          <p className="text-xs text-slate-500">Prima crea le pareti.</p>
        ) : (
          <ul className="space-y-2">
            {segmenti.map((seg, i) => {
              const scelta = a.foto_pareti[String(i)] ?? ''
              return (
                <li key={i} className="flex items-center gap-2">
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200">
                    {scelta && url.get(scelta) && <img src={url.get(scelta)} alt="" className="h-full w-full object-cover" />}
                  </span>
                  <Select
                    className="min-h-10 text-sm"
                    aria-label={`Foto della parete ${i + 1}`}
                    value={scelta}
                    onChange={(e) => {
                      const percorso = e.target.value
                      modifica((v) => {
                        const fp = { ...v.foto_pareti }
                        if (percorso) fp[String(i)] = percorso
                        else delete fp[String(i)]
                        return { ...v, foto_pareti: fp }
                      })
                    }}
                  >
                    <option value="">Parete {i + 1} · {lunghezzaSegmento(seg).toFixed(1)} m · intonaco</option>
                    {foto.map((f, k) => <option key={f.id} value={f.file_path}>Parete {i + 1} · foto {k + 1}{f.didascalia ? ` (${f.didascalia})` : ''}</option>)}
                  </Select>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}

function PannelloRiepilogo({ r }: { r: ReturnType<typeof riepilogo> }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        <Dato valore={r.coperti} etichetta="coperti" />
        <Dato valore={r.tavoli} etichetta="tavoli" />
        <Dato valore={r.area ? `${Math.round(r.area)} m²` : '—'} etichetta="superficie" />
      </div>
      {r.area > 0 && r.coperti > 0 && (
        <p className="text-sm text-slate-600">
          {(r.area / r.coperti).toFixed(2)} m² per ospite seduto
          {r.area / r.coperti < 1.2 && <span className="text-amber-700"> · sala affollata (per una cena servita si consigliano 1,4–1,8 m²)</span>}
        </p>
      )}
      {r.righe.length === 0 ? (
        <p className="text-sm text-slate-500">Nessun arredo: aggiungili dalla scheda Arredi.</p>
      ) : (
        <table className="w-full text-sm">
          <tbody>
            {r.righe.map(({ voce, quantita }) => (
              <tr key={voce.tipo} className="border-b border-slate-100">
                <td className="py-1.5">{voce.nome}</td>
                <td className="py-1.5 text-right font-medium tabular-nums">{quantita}</td>
              </tr>
            ))}
            {r.appoggio > 0 && (
              <tr className="border-b border-slate-100">
                <td className="py-1.5">Posti lounge e sgabelli</td>
                <td className="py-1.5 text-right font-medium tabular-nums">{r.appoggio}</td>
              </tr>
            )}
            {r.cerimonia > 0 && (
              <tr className="border-b border-slate-100">
                <td className="py-1.5">Posti in platea o cerimonia</td>
                <td className="py-1.5 text-right font-medium tabular-nums">{r.cerimonia}</td>
              </tr>
            )}
            {r.sedie > 0 && (
              <tr>
                <td className="py-1.5">Sedie totali</td>
                <td className="py-1.5 text-right font-medium tabular-nums">{r.sedie}</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Piccoli componenti
// ---------------------------------------------------------------------------
function Campioni<T extends string>({ etichetta, voci, valore, onChange }: { etichetta: string; voci: { valore: T; etichetta: string; colore: string }[]; valore: T; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={etichetta}>
      <p className="mb-1 text-xs text-slate-600">{etichetta} · {voci.find((v) => v.valore === valore)?.etichetta}</p>
      <div className="flex flex-wrap gap-2">
        {voci.map((v) => (
          <button
            key={v.valore}
            role="radio"
            aria-checked={v.valore === valore}
            aria-label={v.etichetta}
            title={v.etichetta}
            onClick={() => onChange(v.valore)}
            className={`h-9 w-9 rounded-full ring-1 ring-slate-300 ${v.valore === valore ? 'outline-2 outline-offset-2 outline-slate-900' : ''}`}
            style={{ background: v.colore }}
          />
        ))}
      </div>
    </div>
  )
}

function BottoneMappa({ children, onClick, attivo, disabled, etichetta }: { children: ReactNode; onClick: () => void; attivo?: boolean; disabled?: boolean; etichetta: string }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={etichetta}
      aria-label={etichetta}
      aria-pressed={attivo}
      className={`flex h-10 min-w-10 items-center justify-center rounded-xl px-2 text-sm font-semibold shadow-sm ring-1 ring-slate-200 disabled:opacity-40 ${attivo ? 'bg-slate-900 text-white' : 'bg-white text-slate-700'}`}
    >
      {children}
    </button>
  )
}

function BottonePiccolo({ children, onClick, etichetta, pericolo }: { children: ReactNode; onClick: () => void; etichetta: string; pericolo?: boolean }) {
  return (
    <button onClick={onClick} aria-label={etichetta} className={`min-h-10 rounded-xl px-3 text-sm font-medium ring-1 ${pericolo ? 'text-red-700 ring-red-200' : 'text-slate-700 ring-slate-300'}`}>
      {children}
    </button>
  )
}

function Contatore({ etichetta, valore, min, max, passo = 1, unita = '', onChange }: { etichetta: string; valore: number; min: number; max: number; passo?: number; unita?: string; onChange: (n: number) => void }) {
  const cambia = (d: number) => onChange(Math.min(max, Math.max(min, arrotonda(valore + d))))
  return (
    <div className="flex items-center rounded-xl ring-1 ring-slate-300">
      <button className="min-h-10 px-3 text-lg disabled:opacity-30" disabled={valore <= min} onClick={() => cambia(-passo)} aria-label={`${etichetta}: meno`}>−</button>
      <span className="min-w-16 text-center text-xs text-slate-500">{etichetta}<br /><b className="text-sm text-slate-900">{passo < 1 ? valore.toFixed(1) : valore}{unita}</b></span>
      <button className="min-h-10 px-3 text-lg disabled:opacity-30" disabled={valore >= max} onClick={() => cambia(passo)} aria-label={`${etichetta}: più`}>+</button>
    </div>
  )
}

function MiniCampo({ etichetta, children }: { etichetta: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-0.5 block text-[11px] text-slate-500">{etichetta}</span>
      {children}
    </label>
  )
}

function CampoNumero({ etichetta, valore, min, onChange }: { etichetta: string; valore: number; min?: number; onChange: (n: number) => void }) {
  return (
    <MiniCampo etichetta={etichetta}>
      <Input
        key={valore}
        inputMode="decimal"
        className="min-h-10"
        defaultValue={valore}
        onBlur={(e) => {
          const n = Number(e.target.value.replace(',', '.'))
          if (Number.isFinite(n) && (min === undefined || n >= min) && n !== valore) onChange(arrotonda(n))
        }}
      />
    </MiniCampo>
  )
}

function Dato({ valore, etichetta }: { valore: string | number; etichetta: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200">
      <p className="text-lg font-semibold tabular-nums">{valore}</p>
      <p className="text-xs text-slate-500">{etichetta}</p>
    </div>
  )
}
