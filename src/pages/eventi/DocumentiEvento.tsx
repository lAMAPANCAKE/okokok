import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { usePermessi } from '../../auth/AuthProvider'
import { Avviso, Bottone, Caricamento, Intestazione, Scheda, Vuoto } from '../../components/ui'
import {
  TIPI_DOCUMENTO, contenutoBeo, hashContenuto, nomeDocumento,
  type DocumentoEvento, type TipoDocumento,
} from '../../lib/beo'
import { formatData, formatOra, intervalloOre, nomeCompleto } from '../../lib/format'
import { generaListaCarico, type VoceCarico } from '../../lib/listaCarico'
import { normalizzaOrdine, totaleOspiti, type OrdineServizio } from '../../lib/ordineServizio'
import { scaricaPdfOrdineServizio, type PersonaTurno } from '../../lib/pdfOrdineServizio'
import { messaggioErrore, supabase } from '../../lib/supabase'
import type { Evento, Turno } from '../../lib/types'
import { oppureErrore, useDati } from '../../lib/useDati'

const quando = (iso: string) =>
  `${formatData(iso.slice(0, 10), { day: 'numeric', month: 'short' })} ${new Date(iso).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}`

const nomeFile = (evento: string, tipo: TipoDocumento, versione: number) =>
  `${evento.replace(/[\\/:*?"<>|]/g, '').trim()} - ${nomeDocumento(tipo).toLowerCase()} v${versione}.pdf`

/**
 * Documenti per reparto (BEO): composti dall'ordine di servizio, dai turni confermati e dalla
 * lista di carico. Ogni generazione è una versione che non cambia più; se l'evento cambia,
 * il reparto interessato risulta "da rigenerare". I collaboratori con turno confermato
 * leggono i documenti interni (mai quello del cliente).
 */
export default function DocumentiEvento() {
  const { id } = useParams() as { id: string }
  const { isStaff } = usePermessi()
  const [generazione, setGenerazione] = useState<TipoDocumento | 'tutti' | null>(null)
  const [messaggio, setMessaggio] = useState<{ tipo: 'errore' | 'successo' | 'info'; testo: string } | null>(null)
  const [hashAttuali, setHashAttuali] = useState<Partial<Record<TipoDocumento, string>>>({})
  const [storico, setStorico] = useState<TipoDocumento | null>(null)

  const { dati, errore, caricamento, ricarica } = useDati(async () => {
    const [ev, docs] = await Promise.all([
      supabase.from('eventi').select('*').eq('id', id).single(),
      supabase.from('documenti_evento').select('*').eq('evento_id', id).order('versione', { ascending: false }),
    ])
    const evento = oppureErrore(ev) as Evento
    const documenti = oppureErrore(docs) as DocumentoEvento[]
    if (!isStaff) return { evento, documenti, sorgente: null, autori: new Map<string, string>() }

    // Solo lo staff compone i documenti: ordine, turni confermati con i nomi, lista di carico
    const [ord, tu, lc] = await Promise.all([
      supabase.from('ordini_servizio').select('*').eq('evento_id', id).maybeSingle(),
      supabase.from('turni').select('*').eq('evento_id', id).in('stato', ['confermato', 'completato']).order('ora_inizio'),
      supabase.from('liste_carico').select('voci').eq('evento_id', id).maybeSingle(),
    ])
    const turni = oppureErrore(tu) as Turno[]
    const idProfili = [...new Set([...turni.map((t) => t.collaboratore_id), ...documenti.map((d) => d.creato_da).filter((x): x is string => !!x)])]
    const pr = idProfili.length ? await supabase.from('profiles').select('id, nome, cognome, email').in('id', idProfili) : { data: [] }
    const nomi = new Map(((pr.data ?? []) as { id: string; nome: string; cognome: string; email: string }[]).map((p) => [p.id, nomeCompleto(p)]))
    const personale: PersonaTurno[] = turni.map((t) => ({
      nome: nomi.get(t.collaboratore_id) ?? 'Collaboratore',
      mansione: t.mansione,
      orario: `${formatOra(t.ora_inizio)}–${formatOra(t.ora_fine)}`,
    }))
    const ordineRiga = oppureErrore(ord) as Partial<OrdineServizio> | null
    const ordine = normalizzaOrdine(id, ordineRiga)
    // Senza lista di carico si stima dall'ordine di servizio; alla generazione diventa la lista dell'evento
    let carico = ((oppureErrore(lc) as { voci: VoceCarico[] } | null)?.voci ?? [])
    const ospiti = totaleOspiti(ordine) ?? 0
    const caricoStimato = !carico.length && !!ordineRiga && ospiti > 0
    if (caricoStimato) carico = generaListaCarico({ allestimento: null, zone: [], menu: ordine.menu, coperti: ospiti, ospiti, scortaPct: 10, ordine })
    return {
      evento,
      documenti,
      autori: nomi,
      sorgente: {
        evento,
        ordine,
        haOrdine: !!ordineRiga,
        personale,
        carico,
        caricoStimato,
        ospiti,
      },
    }
  }, [id, isStaff])

  // Hash del contenuto attuale di ogni reparto: dice se l'ultima versione è ancora valida
  useEffect(() => {
    const s = dati?.sorgente
    if (!s) return
    let attivo = true
    void Promise.all(TIPI_DOCUMENTO.map(async (t) => [t.tipo, await hashContenuto(contenutoBeo(t.tipo, s))] as const))
      .then((coppie) => { if (attivo) setHashAttuali(Object.fromEntries(coppie)) })
    return () => { attivo = false }
  }, [dati])

  if (caricamento && !dati) return <Caricamento />
  if (!dati) return <Avviso>{errore || 'Evento non trovato'}</Avviso>
  const { evento, documenti, sorgente } = dati

  const tipiVisibili = TIPI_DOCUMENTO.filter((t) => isStaff || t.interno)
  const ultimo = (tipo: TipoDocumento) => documenti.find((d) => d.tipo === tipo)

  async function scarica(d: DocumentoEvento) {
    const s = d.snapshot
    await scaricaPdfOrdineServizio(s.evento, normalizzaOrdine(id, s.ordine), s.personale, {
      titolo: `Documento ${nomeDocumento(d.tipo).toLowerCase()} · versione ${d.versione} del ${quando(d.created_at)}`,
      piede: `${nomeDocumento(d.tipo).toLowerCase()} v${d.versione}`,
      nomeFile: nomeFile(s.evento.nome, d.tipo, d.versione),
      ritrovo: d.tipo !== 'beo_cliente',
      titoloCarico: `Lista di carico ${nomeDocumento(d.tipo).toLowerCase()}`,
      carico: s.carico,
    })
  }

  // La lista stimata diventa la lista di carico dell'evento (modificabile dalla sua pagina)
  async function salvaCaricoStimato() {
    if (!sorgente?.caricoStimato) return
    const { error } = await supabase.from('liste_carico').insert({ evento_id: id, voci: sorgente.carico, coperti: sorgente.ospiti, ospiti: sorgente.ospiti, scorta_pct: 10 })
    if (error && error.code !== '23505') throw error
  }

  // Registra una versione del reparto; se il contenuto non è cambiato il server restituisce l'ultima
  async function registra(tipo: TipoDocumento) {
    if (!sorgente) throw new Error('Dati dell’evento non disponibili')
    const contenuto = contenutoBeo(tipo, sorgente)
    const hash = await hashContenuto(contenuto)
    const prima = ultimo(tipo)
    const { data, error } = await supabase.rpc('registra_documento_evento', {
      p_evento: id, p_tipo: tipo, p_snapshot: { ...contenuto, generato_il: new Date().toISOString() }, p_hash: hash,
    })
    if (error) throw error
    const doc = data as DocumentoEvento
    return { doc, nuovo: !(prima && prima.id === doc.id) }
  }

  async function generaTutti() {
    if (!sorgente) return
    setGenerazione('tutti')
    setMessaggio(null)
    const creati: string[] = []
    try {
      await salvaCaricoStimato()
      for (const t of TIPI_DOCUMENTO) {
        const { doc, nuovo } = await registra(t.tipo)
        if (nuovo) creati.push(`${t.nome.toLowerCase()} v${doc.versione}`)
      }
      setMessaggio(creati.length
        ? { tipo: 'successo', testo: `Generati ${creati.length} documenti: ${creati.join(', ')}. Chi ha il turno confermato riceve una notifica. Scarica i PDF dalle schede qui sotto.` }
        : { tipo: 'info', testo: 'Tutti i documenti erano già aggiornati: nessuna nuova versione.' })
    } catch (e) {
      setMessaggio({ tipo: 'errore', testo: `${creati.length ? `Generati ${creati.join(', ')}; poi ` : ''}${messaggioErrore(e)}` })
    } finally {
      await ricarica()
      setGenerazione(null)
    }
  }

  async function genera(tipo: TipoDocumento) {
    if (!sorgente) return
    setGenerazione(tipo)
    setMessaggio(null)
    try {
      await salvaCaricoStimato()
      const { doc, nuovo } = await registra(tipo)
      await ricarica()
      setMessaggio(!nuovo
        ? { tipo: 'info', testo: `Il documento ${nomeDocumento(tipo).toLowerCase()} era già aggiornato (versione ${doc.versione}).` }
        : { tipo: 'successo', testo: `Documento ${nomeDocumento(tipo).toLowerCase()}: creata la versione ${doc.versione}.${tipo !== 'beo_cliente' ? ' Chi ha il turno confermato riceve una notifica.' : ''}` })
      await scarica(doc)
    } catch (e) {
      setMessaggio({ tipo: 'errore', testo: messaggioErrore(e) })
    } finally {
      setGenerazione(null)
    }
  }

  return (
    <div>
      <Intestazione
        titolo="Documenti per reparto"
        sottotitolo={`${evento.nome} · ${formatData(evento.data, { weekday: 'short', day: 'numeric', month: 'long' })}${intervalloOre(evento.ora_inizio, evento.ora_fine) ? ' · ' + intervalloOre(evento.ora_inizio, evento.ora_fine) : ''}`}
        indietro={isStaff ? `/eventi/${id}` : '/turni'}
      />
      <p className="-mt-2 mb-4 text-sm text-slate-600">
        {isStaff
          ? 'Ogni reparto riceve solo ciò che gli serve, preso da ordine di servizio, turni confermati e lista di carico. Il documento per il cliente non contiene personale, carico, contatti né note interne. Si condividono a mano: nessun invio automatico.'
          : 'Le versioni più recenti dei documenti del tuo evento. Se ne arriva una nuova ricevi una notifica: usa sempre l’ultima.'}
      </p>
      {messaggio && <div className="mb-3" onClick={() => setMessaggio(null)}><Avviso tipo={messaggio.tipo}>{messaggio.testo}</Avviso></div>}
      {isStaff && sorgente && !sorgente.haOrdine && (
        <div className="mb-3"><Avviso tipo="info">L’ordine di servizio non è ancora compilato: i documenti avranno solo i dati dell’evento, i turni e il carico.</Avviso></div>
      )}
      {isStaff && sorgente?.caricoStimato && (
        <div className="mb-3"><Avviso tipo="info">Questo evento non ha ancora una lista di carico: la stimo dall’ordine di servizio ({sorgente.ospiti} ospiti, tavoli, momenti e bere) e alla prima generazione la salvo come lista dell’evento. Puoi correggerla da “Lista di carico”.</Avviso></div>
      )}
      {isStaff && sorgente && (
        <Scheda className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-semibold">Tutti i reparti</p>
            <p className="text-sm text-slate-500">
              {(() => {
                const mancanti = TIPI_DOCUMENTO.filter((t) => { const d = ultimo(t.tipo); return !d || (hashAttuali[t.tipo] && hashAttuali[t.tipo] !== d.hash_sorgente) }).length
                return mancanti ? `${mancanti} da generare o aggiornare. Oppure generali uno per uno qui sotto.` : 'Tutti aggiornati. Puoi rigenerarli uno per uno qui sotto.'
              })()}
            </p>
          </div>
          <Bottone className="min-h-10 text-sm" caricamento={generazione === 'tutti'}
            disabled={!!generazione || TIPI_DOCUMENTO.some((t) => !hashAttuali[t.tipo])} onClick={() => void generaTutti()}>
            Genera tutti
          </Bottone>
        </Scheda>
      )}
      {!isStaff && !documenti.length && <Vuoto titolo="Nessun documento ancora" testo="Lo trovi qui appena il responsabile lo genera." />}

      <div className="space-y-3">
        {tipiVisibili.map((t) => {
          const d = ultimo(t.tipo)
          if (!isStaff && !d) return null
          const attuale = hashAttuali[t.tipo]
          const daRigenerare = isStaff && d && attuale && attuale !== d.hash_sorgente
          const versioni = documenti.filter((x) => x.tipo === t.tipo)
          return (
            <Scheda key={t.tipo} className="space-y-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-semibold">{t.nome}{!t.interno && <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">solo staff</span>}</p>
                  {isStaff && <p className="text-sm text-slate-500">{t.descrizione}</p>}
                </div>
                {d ? (
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${daRigenerare ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                    {daRigenerare ? 'Da rigenerare' : `Versione ${d.versione}`}
                  </span>
                ) : (
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">Mai generato</span>
                )}
              </div>
              {d && (
                <p className="text-sm text-slate-600">
                  Versione {d.versione} del {quando(d.created_at)}
                  {isStaff && d.creato_da && dati.autori.get(d.creato_da) ? ` · ${dati.autori.get(d.creato_da)}` : ''}
                  {daRigenerare && ' · i dati dell’evento sono cambiati dopo questa versione'}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {d && <Bottone variante={isStaff ? 'secondario' : 'primario'} className="min-h-10 text-sm" onClick={() => void scarica(d)}>Scarica PDF</Bottone>}
                {isStaff && (
                  <Bottone className="min-h-10 text-sm" caricamento={generazione === t.tipo} disabled={!!generazione || !attuale}
                    variante={d && !daRigenerare ? 'secondario' : 'primario'} onClick={() => void genera(t.tipo)}>
                    {d ? (daRigenerare ? 'Rigenera' : 'Genera di nuovo') : 'Genera'}
                  </Bottone>
                )}
                {versioni.length > 1 && (
                  <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => setStorico(storico === t.tipo ? null : t.tipo)}>
                    {storico === t.tipo ? 'Nascondi versioni' : `Versioni precedenti (${versioni.length - 1})`}
                  </Bottone>
                )}
              </div>
              {storico === t.tipo && (
                <ul className="divide-y divide-slate-100 border-t border-slate-100 text-sm">
                  {versioni.slice(1).map((v) => (
                    <li key={v.id} className="flex items-center justify-between gap-2 py-2">
                      <span className="text-slate-600">v{v.versione} · {quando(v.created_at)}{isStaff && v.creato_da && dati.autori.get(v.creato_da) ? ` · ${dati.autori.get(v.creato_da)}` : ''}</span>
                      <button className="min-h-10 px-2 font-medium text-brand-700" onClick={() => void scarica(v)}>PDF</button>
                    </li>
                  ))}
                </ul>
              )}
            </Scheda>
          )
        })}
      </div>
    </div>
  )
}
