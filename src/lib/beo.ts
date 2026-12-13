// Documenti per reparto (BEO / function sheet) composti dai dati dell'evento:
// ordine di servizio, turni confermati e lista di carico. Ogni reparto riceve solo ciò
// che gli serve; il documento per il cliente non ha personale, carico, note interne né contatti.
import type { VoceCarico } from './listaCarico'
import { ordineVuoto, type OrdineServizio, type Piatto, type RigaScaletta } from './ordineServizio'
import type { PersonaTurno } from './pdfOrdineServizio'
import type { Evento } from './types'

export type TipoDocumento = 'beo_sala' | 'beo_cucina' | 'beo_bar' | 'beo_logistica' | 'beo_cliente'

export const TIPI_DOCUMENTO: { tipo: TipoDocumento; nome: string; descrizione: string; interno: boolean }[] = [
  { tipo: 'beo_sala', nome: 'Sala', descrizione: 'Programma, spazi, menù con allergeni, tavoli, personale e carico di sala', interno: true },
  { tipo: 'beo_cucina', nome: 'Cucina', descrizione: 'Menù con quantità e alternative, allergie, pasti staff, logistica e carico cucina', interno: true },
  { tipo: 'beo_bar', nome: 'Bar', descrizione: 'Beverage per momento, spazi, allergie, personale e carico bar', interno: true },
  { tipo: 'beo_logistica', nome: 'Logistica', descrizione: 'Accessi e contatti, montaggio e smontaggio, checklist, carico di allestimento e consumabili', interno: true },
  { tipo: 'beo_cliente', nome: 'Cliente', descrizione: 'Programma per gli ospiti, spazi, menù e allergie: niente dati interni', interno: false },
]

export const nomeDocumento = (tipo: TipoDocumento) => TIPI_DOCUMENTO.find((t) => t.tipo === tipo)?.nome ?? tipo

export interface EventoBeo {
  nome: string
  data: string
  ora_inizio: string | null
  ora_fine: string | null
  luogo: string | null
  cliente: string | null
  punto_ritrovo?: string | null
  ora_ritrovo?: string | null
  divisa?: string | null
  referente?: string | null
}

export interface ContenutoBeo {
  tipo: TipoDocumento
  evento: EventoBeo
  ordine: OrdineServizio
  personale: PersonaTurno[]
  carico: Pick<VoceCarico, 'reparto' | 'voce' | 'quantita' | 'unita' | 'note'>[]
}

export interface DocumentoEvento {
  id: string
  evento_id: string
  tipo: TipoDocumento
  versione: number
  snapshot: ContenutoBeo & { generato_il: string }
  hash_sorgente: string
  creato_da: string | null
  created_at: string
}

const MANSIONI: Partial<Record<TipoDocumento, RegExp>> = {
  beo_cucina: /cuc|chef|cuoc|lavapiatt|pasticc|plonge/i,
  beo_bar: /bar|sommelier|barman|cocktail/i,
  beo_logistica: /logist|autist|facchin|montag|allest|magazz|runner/i,
}
const CONSUMABILI_BAR = /ghiaccio|cannucc|agitator|garnish|cocktail|lime|limon/i
const CHI_REPARTO: Record<TipoDocumento, string[]> = {
  beo_sala: ['Ospiti', 'Tutti', 'Sala'],
  beo_cucina: ['Ospiti', 'Tutti', 'Cucina'],
  beo_bar: ['Ospiti', 'Tutti', 'Bar'],
  beo_logistica: ['Ospiti', 'Tutti', 'Logistica', 'Fornitore'],
  beo_cliente: ['Ospiti', 'Tutti'],
}

function scalettaPer(tipo: TipoDocumento, s: RigaScaletta[]): RigaScaletta[] {
  const ammessi = CHI_REPARTO[tipo]
  return s
    .filter((r) => (r.chi ? ammessi.includes(r.chi) : tipo !== 'beo_cliente' || (r.giorno ?? 'evento') === 'evento'))
    // Il cliente non vede chi fa cosa né le note di lavoro
    .map((r) => (tipo === 'beo_cliente' ? { ora: r.ora, attivita: r.attivita, zona: r.zona, giorno: r.giorno } : r))
}

const piattoCliente = (m: Piatto): Piatto => ({
  portata: m.portata,
  piatto: m.piatto,
  allergeni: m.allergeni,
  tipo: m.tipo,
  abbinamento: m.abbinamento,
  alternative: m.alternative?.map((a) => ({ numero: a.numero, per: a.per, piatto: a.piatto })),
})

/** Compone il contenuto del documento di un reparto. Funzione pura: stessi dati, stesso contenuto. */
export function contenutoBeo(
  tipo: TipoDocumento,
  dati: { evento: Evento; ordine: OrdineServizio; personale: PersonaTurno[]; carico: VoceCarico[] },
): ContenutoBeo {
  const { evento, ordine: o } = dati
  const cliente = tipo === 'beo_cliente'
  const sala = tipo === 'beo_sala'
  const cucina = tipo === 'beo_cucina'
  const bar = tipo === 'beo_bar'
  const logistica = tipo === 'beo_logistica'
  const filtro = MANSIONI[tipo]
  const vuoto = ordineVuoto(o.evento_id)

  const ordine: OrdineServizio = {
    ...vuoto,
    // Testata e numeri: a tutti
    tipologia: o.tipologia,
    stile: o.stile,
    menu_scelto: logistica ? null : o.menu_scelto,
    ospiti_adulti: o.ospiti_adulti,
    ospiti_bambini: o.ospiti_bambini,
    seggioloni: sala || cucina || cliente ? o.seggioloni : null,
    maltempo: o.maltempo,
    indirizzo: o.indirizzo,
    scaletta: scalettaPer(tipo, o.scaletta),
    // Spazi e momenti
    spazi: cucina ? [] : o.spazi.map((s) => (cliente ? { momento: s.momento, bel_tempo: s.bel_tempo, maltempo: s.maltempo } : s)),
    momenti: logistica ? [] : o.momenti.map((m) => (cliente ? { nome: m.nome, ora: m.ora, luogo: m.luogo } : m)),
    // Menù: la cucina il cibo, il bar il bere, la sala tutto, il cliente senza dettagli di lavoro
    menu: logistica ? []
      : cucina ? o.menu.filter((m) => m.tipo !== 'bere')
      : bar ? o.menu.filter((m) => m.tipo === 'bere')
      : cliente ? o.menu.map(piattoCliente)
      : o.menu,
    intolleranze: logistica ? []
      : cliente ? o.intolleranze.filter((i) => !i.staff).map((i) => ({ tipo: i.tipo, numero: i.numero, tavolo: i.tavolo, persona: i.persona, soluzione: i.soluzione }))
      : o.intolleranze,
    tavoli: sala || cucina || cliente ? o.tavoli.map((t) => (cliente ? { nome: t.nome, pax: t.pax } : t)) : [],
  }

  if (!cliente) {
    Object.assign(ordine, {
      riferimento: o.riferimento,
      revisione: o.revisione,
      compilato_da: o.compilato_da,
      agenzia: o.agenzia,
      agenzia_contatto: o.agenzia_contatto,
      agenzia_telefono: o.agenzia_telefono,
      location_contatto: o.location_contatto,
      location_telefono: o.location_telefono,
      accessi: o.accessi,
      briefing_ora: o.briefing_ora,
      dress_code: o.dress_code,
      regole: o.regole,
      note: o.note,
      pasti_staff_pranzo: cucina ? o.pasti_staff_pranzo : null,
      pasti_staff_cena: cucina ? o.pasti_staff_cena : null,
      pasti_staff_note: cucina ? o.pasti_staff_note : null,
      logistica: cucina || logistica ? o.logistica : [],
      checklist: sala || logistica ? o.checklist : [],
      ranghi: sala || !filtro ? o.ranghi : o.ranghi.filter((r) => filtro.test(`${r.nome} ${r.compito ?? ''}`)),
      // Solo i nomi: i file restano nell'app
      allegati: o.allegati.map((a) => ({ nome: a.nome, path: '' })),
    } satisfies Partial<OrdineServizio>)
  }

  const personale = cliente ? [] : sala || !filtro ? dati.personale : dati.personale.filter((p) => filtro.test(p.mansione))
  // I consumabili del bar (ghiaccio, cannucce, garnish…) vanno nel BEO bar, il resto alla logistica
  const repartoBeo = (v: { reparto: string; voce: string }) =>
    v.reparto === 'consumabili' ? (CONSUMABILI_BAR.test(v.voce) ? 'bar' : 'logistica')
      : v.reparto === 'allestimento' ? 'logistica' : v.reparto
  const carico = cliente ? [] : dati.carico
    .filter((v) => repartoBeo(v) === tipo.replace('beo_', ''))
    .map((v) => ({ reparto: v.reparto, voce: v.voce, quantita: v.quantita, unita: v.unita, note: v.note }))

  return {
    tipo,
    evento: {
      nome: evento.nome,
      data: evento.data,
      ora_inizio: evento.ora_inizio,
      ora_fine: evento.ora_fine,
      luogo: evento.luogo,
      cliente: evento.cliente,
      ...(cliente ? {} : {
        punto_ritrovo: evento.punto_ritrovo ?? null,
        ora_ritrovo: evento.ora_ritrovo ?? null,
        divisa: evento.divisa ?? null,
        referente: evento.referente ?? null,
      }),
    },
    ordine,
    personale,
    carico,
  }
}

/** JSON con le chiavi in ordine: lo stesso contenuto dà sempre la stessa stringa. */
export function jsonStabile(v: unknown): string {
  if (Array.isArray(v)) return '[' + v.map((x) => (x === undefined ? 'null' : jsonStabile(x))).join(',') + ']'
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v as object).sort()
      .filter((k) => (v as Record<string, unknown>)[k] !== undefined)
      .map((k) => JSON.stringify(k) + ':' + jsonStabile((v as Record<string, unknown>)[k])).join(',') + '}'
  }
  return JSON.stringify(v ?? null)
}

export async function hashContenuto(c: ContenutoBeo): Promise<string> {
  const byte = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(jsonStabile(c)))
  return [...new Uint8Array(byte)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Il documento cliente non deve mai contenere dati interni: controllo usato anche nei test. */
export function datiInterniNelCliente(c: ContenutoBeo): string[] {
  const o = c.ordine
  const trovati: string[] = []
  if (c.personale.length) trovati.push('personale')
  if (c.carico.length) trovati.push('carico')
  if (o.note || o.regole || o.dress_code || o.briefing_ora) trovati.push('note interne')
  if (o.agenzia_telefono || o.location_telefono || o.agenzia_contatto || o.location_contatto || o.accessi) trovati.push('contatti')
  if (o.ranghi.length || o.logistica.length || o.checklist.length || o.allegati.length) trovati.push('organizzazione interna')
  if (o.intolleranze.some((i) => i.staff || i.note)) trovati.push('note allergie')
  if (o.menu.some((m) => m.a_cura_di || m.note || m.stoviglie || m.quantita)) trovati.push('dettagli menù')
  if (o.scaletta.some((r) => r.chi || r.note)) trovati.push('note programma')
  if (c.evento.punto_ritrovo || c.evento.divisa || c.evento.referente) trovati.push('ritrovo staff')
  return trovati
}
