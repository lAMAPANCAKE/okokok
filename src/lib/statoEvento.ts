// Colore di un evento sul calendario della Home e "a che punto siamo" con ciascuna parte
// dell'evento (dati, personale, ordine di servizio, sala, carico, documenti, preventivo).
import type { Copertura, Evento, StatoPreventivo } from './types'

/** verde = confermato, arancione = da confermare (segnato nella scheda evento), rosso = annullato */
export type ColoreEvento = 'confermato' | 'forse' | 'annullato'

export const STILE_COLORE: Record<ColoreEvento, { etichetta: string; pieno: string; punto: string }> = {
  confermato: { etichetta: 'Confermato', pieno: 'bg-[#34c759] text-white', punto: 'bg-[#34c759]' },
  forse: { etichetta: 'Da confermare', pieno: 'bg-[#ff9500] text-white', punto: 'bg-[#ff9500]' },
  annullato: { etichetta: 'Annullato', pieno: 'bg-[#ff3b30] text-white', punto: 'bg-[#ff3b30]' },
}

/** Annullato è rosso, "da confermare" (scelto nella scheda evento) è arancione, il resto è verde */
export function coloreEvento(e: Pick<Evento, 'stato' | 'da_confermare'>): ColoreEvento {
  if (e.stato === 'annullato') return 'annullato'
  return e.stato === 'pianificato' && e.da_confermare ? 'forse' : 'confermato'
}

/** Per il giorno sul calendario: vince il colore più "vivo" (un confermato batte un annullato) */
export function coloreGiorno(colori: ColoreEvento[]): ColoreEvento | null {
  if (!colori.length) return null
  if (colori.includes('confermato')) return 'confermato'
  if (colori.includes('forse')) return 'forse'
  return 'annullato'
}

export type Completezza = 'completo' | 'parziale' | 'mancante'

export interface VoceStato {
  chiave: string
  etichetta: string
  dettaglio: string
  stato: Completezza
  to: string
}

/** Quello che serve sapere di un evento per dire cosa è completo e cosa manca */
export interface SorgenteStato {
  evento: Evento
  copertura: Copertura | null
  ordine: { menu: unknown[]; scaletta: unknown[]; ospiti_adulti: number | null } | null
  sopralluogo: { id: string; allestimento: boolean } | null
  carico: { totale: number; caricate: number } | null
  documenti: string[]
  preventivi: { id: string; stato: StatoPreventivo }[]
  /** Consuntivo chiuso (conta solo per gli eventi conclusi) */
  consuntivoChiuso: boolean
}

const TIPI_DOCUMENTO = ['beo_sala', 'beo_cucina', 'beo_bar', 'beo_logistica', 'beo_cliente']

/** Da quante cose presenti su quante richieste: tutte, alcune, nessuna */
function perConteggio(presenti: number, totale: number): Completezza {
  return presenti >= totale ? 'completo' : presenti > 0 ? 'parziale' : 'mancante'
}

export function vociStato(s: SorgenteStato): VoceStato[] {
  const { evento: e } = s
  const id = e.id
  const voci: VoceStato[] = []

  const dati = [e.cliente, e.luogo, e.ora_inizio]
  const datiMancanti = [!e.cliente && 'cliente', !e.luogo && 'luogo', !e.ora_inizio && 'orario'].filter(Boolean)
  voci.push({
    chiave: 'dati', etichetta: 'Dati evento', to: `/eventi/${id}/modifica`,
    stato: perConteggio(dati.filter(Boolean).length, dati.length),
    dettaglio: datiMancanti.length ? `Manca: ${datiMancanti.join(', ')}` : 'Cliente, luogo e orario',
  })

  const c = s.copertura
  voci.push({
    chiave: 'personale', etichetta: 'Personale', to: `/eventi/${id}#personale`,
    stato: !c || !c.richiesti ? 'mancante' : c.mancanti > 0 ? (c.confermati > 0 ? 'parziale' : 'mancante') : 'completo',
    dettaglio: !c || !c.richiesti ? 'Nessun fabbisogno inserito' : `${c.confermati}/${c.richiesti} confermati${c.in_attesa ? ` · ${c.in_attesa} in attesa` : ''}`,
  })

  const gruppo = [e.punto_ritrovo, e.ora_ritrovo, e.divisa, e.referente]
  voci.push({
    chiave: 'gruppo', etichetta: 'Gruppo di lavoro', to: `/eventi/${id}/gruppo`,
    stato: perConteggio(gruppo.filter(Boolean).length, gruppo.length),
    dettaglio: `Ritrovo, orario, divisa e referente: ${gruppo.filter(Boolean).length}/4`,
  })

  const o = s.ordine
  const partiOrdine = o ? [o.menu.length > 0, o.scaletta.length > 0, !!o.ospiti_adulti] : []
  voci.push({
    chiave: 'ordine', etichetta: 'Ordine di servizio', to: `/eventi/${id}/ordine`,
    stato: o ? perConteggio(partiOrdine.filter(Boolean).length, 3) : 'mancante',
    dettaglio: !o ? 'Da compilare'
      : [!o.menu.length && 'menù', !o.scaletta.length && 'scaletta', !o.ospiti_adulti && 'ospiti'].filter(Boolean).join(', ').replace(/^(.+)$/, 'Manca: $1') || 'Menù, scaletta e ospiti',
  })

  const sp = s.sopralluogo
  voci.push({
    chiave: 'sala', etichetta: 'Sopralluogo e sala 3D', to: sp ? (sp.allestimento ? `/sopralluoghi/${sp.id}/allestimento` : `/sopralluoghi/${sp.id}`) : '/sopralluoghi/nuovo',
    stato: !sp ? 'mancante' : sp.allestimento ? 'completo' : 'parziale',
    dettaglio: !sp ? 'Nessun sopralluogo' : sp.allestimento ? 'Sala allestita' : 'Sopralluogo senza sala 3D',
  })

  const k = s.carico
  voci.push({
    chiave: 'carico', etichetta: 'Lista di carico', to: `/eventi/${id}/carico`,
    stato: k && k.totale ? 'completo' : 'mancante',
    dettaglio: k && k.totale ? `${k.totale} voci · ${k.caricate} caricate` : 'Da preparare',
  })

  const doc = TIPI_DOCUMENTO.filter((t) => s.documenti.includes(t)).length
  voci.push({
    chiave: 'documenti', etichetta: 'Documenti reparto', to: `/eventi/${id}/documenti`,
    stato: perConteggio(doc, TIPI_DOCUMENTO.length),
    dettaglio: `${doc}/${TIPI_DOCUMENTO.length} generati`,
  })

  const accettato = s.preventivi.find((p) => p.stato === 'accettato')
  const ultimo = accettato ?? s.preventivi[0]
  voci.push({
    chiave: 'preventivo', etichetta: 'Preventivo', to: ultimo ? `/preventivi/${ultimo.id}` : '/preventivi/nuovo',
    stato: accettato ? 'completo' : s.preventivi.length ? 'parziale' : 'mancante',
    dettaglio: accettato ? 'Accettato' : ultimo ? `In corso (${ultimo.stato})` : 'Nessun preventivo collegato',
  })

  if (e.stato === 'concluso') {
    voci.push({
      chiave: 'consuntivo', etichetta: 'Consuntivo', to: `/eventi/${id}#conti`,
      stato: s.consuntivoChiuso ? 'completo' : 'mancante',
      dettaglio: s.consuntivoChiuso ? 'Conti chiusi' : 'Da chiudere: controlla i conti finali',
    })
  }

  return voci
}
