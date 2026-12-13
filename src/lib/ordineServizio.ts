// Ordine di servizio dell'evento, sul modello degli operativi reali dei catering:
// testata e contatti, programma (ospiti e lavori, anche il giorno prima), spazi con piano
// maltempo, momenti con menù e beverage, allergie per tavolo/persona, tavoli, logistica,
// ranghi del personale, checklist, allegati.

/** Chi è coinvolto in una riga del programma: gli ospiti vedono un evento, lo staff un lavoro. */
export const CHI = ['Ospiti', 'Tutti', 'Cucina', 'Sala', 'Bar', 'Logistica', 'Fornitore'] as const
export const GIORNI = [
  { v: 'prima', nome: 'Giorno prima' },
  { v: 'evento', nome: 'Giorno dell’evento' },
  { v: 'dopo', nome: 'Giorno dopo' },
] as const
export type Giorno = (typeof GIORNI)[number]['v']

export interface RigaScaletta { ora: string; attivita: string; zona?: string; note?: string; chi?: string; giorno?: Giorno }
/** Alternativa a un piatto per una parte degli ospiti (es. 3 celiaci, 5 bambini). */
export interface Alternativa { numero: number; per: string; piatto: string }
export interface Piatto {
  portata: string
  piatto: string
  allergeni: number[]
  note?: string
  /** 'bere' per vini, cocktail e bevande del momento */
  tipo?: 'cibo' | 'bere'
  quantita?: string
  stoviglie?: string
  abbinamento?: string
  a_cura_di?: string
  alternative?: Alternativa[]
}
export interface Intolleranza { tipo: string; numero: number; note?: string; tavolo?: string; persona?: string; staff?: boolean; soluzione?: string }
export interface VoceChecklistMontaggio { zona: string; voce: string; fatto: boolean }
export interface Spazio { momento: string; bel_tempo: string; maltempo?: string; note?: string }
export interface Momento { nome: string; ora?: string; durata?: string; luogo?: string; servizio?: string; note?: string }
export interface Tavolo { nome: string; pax: number; note?: string }
export interface VoceLogistica { voce: string; valore: string }
export interface Rango { nome: string; numero?: number; arrivo?: string; operativi?: string; fine?: string; referente?: string; compito?: string; membri?: string }
export interface Allegato { nome: string; path: string; tipo?: string; dimensione?: number }

export interface OrdineServizio {
  evento_id: string
  scaletta: RigaScaletta[]
  menu: Piatto[]
  intolleranze: Intolleranza[]
  checklist: VoceChecklistMontaggio[]
  dress_code: string | null
  note: string | null
  tipologia: string | null
  stile: string | null
  menu_scelto: string | null
  riferimento: string | null
  revisione: string | null
  compilato_da: string | null
  ospiti_adulti: number | null
  ospiti_bambini: number | null
  seggioloni: number | null
  pasti_staff_pranzo: number | null
  pasti_staff_cena: number | null
  pasti_staff_note: string | null
  agenzia: string | null
  agenzia_contatto: string | null
  agenzia_telefono: string | null
  location_contatto: string | null
  location_telefono: string | null
  indirizzo: string | null
  accessi: string | null
  briefing_ora: string | null
  regole: string | null
  maltempo: boolean
  spazi: Spazio[]
  momenti: Momento[]
  tavoli: Tavolo[]
  logistica: VoceLogistica[]
  ranghi: Rango[]
  allegati: Allegato[]
  updated_at?: string
}

/** Campi di testo della testata, nell'ordine in cui si compilano. */
export const CAMPI_TESTO = [
  'tipologia', 'stile', 'menu_scelto', 'riferimento', 'revisione', 'compilato_da', 'pasti_staff_note',
  'agenzia', 'agenzia_contatto', 'agenzia_telefono', 'location_contatto', 'location_telefono', 'indirizzo', 'accessi',
  'regole', 'dress_code', 'note',
] as const
export const CAMPI_NUMERO = ['ospiti_adulti', 'ospiti_bambini', 'seggioloni', 'pasti_staff_pranzo', 'pasti_staff_cena'] as const

/** I 14 allergeni del Reg. UE 1169/2011 (Allegato II), con il numero usato nei menù. */
export const ALLERGENI: { n: number; nome: string; breve: string }[] = [
  { n: 1, nome: 'Cereali con glutine', breve: 'Glutine' },
  { n: 2, nome: 'Crostacei', breve: 'Crostacei' },
  { n: 3, nome: 'Uova', breve: 'Uova' },
  { n: 4, nome: 'Pesce', breve: 'Pesce' },
  { n: 5, nome: 'Arachidi', breve: 'Arachidi' },
  { n: 6, nome: 'Soia', breve: 'Soia' },
  { n: 7, nome: 'Latte e lattosio', breve: 'Latte' },
  { n: 8, nome: 'Frutta a guscio', breve: 'Frutta guscio' },
  { n: 9, nome: 'Sedano', breve: 'Sedano' },
  { n: 10, nome: 'Senape', breve: 'Senape' },
  { n: 11, nome: 'Semi di sesamo', breve: 'Sesamo' },
  { n: 12, nome: 'Anidride solforosa e solfiti', breve: 'Solfiti' },
  { n: 13, nome: 'Lupini', breve: 'Lupini' },
  { n: 14, nome: 'Molluschi', breve: 'Molluschi' },
]

export const PORTATE = ['Aperitivo', 'Antipasti', 'Primi', 'Secondi', 'Contorni', 'Dessert', 'Torta', 'Coffee break', 'Bevande', 'Open bar']

export const INTOLLERANZE_COMUNI = ['Celiachia', 'Intolleranza al lattosio', 'Vegetariano', 'Vegano', 'Allergia alla frutta a guscio', 'Allergia ai crostacei', 'Senza maiale', 'Menù bambini', 'Gravidanza']

// Scalette tipo: minuti rispetto all'inizio dell'evento
const SCALETTE: Record<string, [number, string][]> = {
  Matrimonio: [
    [-240, 'Montaggio e allestimento'], [-60, 'Briefing dello staff'], [0, 'Arrivo ospiti e aperitivo di benvenuto'], [90, 'Ospiti a tavola: antipasti'],
    [150, 'Primi'], [195, 'Secondi'], [255, 'Taglio della torta'], [270, 'Buffet dei dolci e open bar'], [360, 'Fine servizio'], [390, 'Smontaggio'],
  ],
  'Cena di gala': [
    [-180, 'Montaggio e allestimento'], [-60, 'Briefing dello staff'], [0, 'Accoglienza e welcome drink'], [45, 'Ospiti a tavola: antipasto'],
    [90, 'Interventi e saluti'], [105, 'Primo'], [135, 'Secondo'], [180, 'Dessert e caffè'], [240, 'Fine servizio'], [255, 'Smontaggio'],
  ],
  Aperitivo: [
    [-120, 'Montaggio e allestimento'], [-30, 'Briefing dello staff'], [0, 'Apertura bar e buffet'], [30, 'Passaggio finger food'],
    [90, 'Saluto / discorso'], [150, 'Chiusura bar'], [165, 'Smontaggio'],
  ],
  'Convention con coffee break': [
    [-90, 'Montaggio e allestimento'], [-15, 'Briefing dello staff'], [0, 'Welcome coffee'], [120, 'Coffee break'],
    [210, 'Pranzo a buffet'], [360, 'Coffee break pomeridiano'], [420, 'Smontaggio'],
  ],
}
export const SCALETTE_TIPO = Object.keys(SCALETTE)

const aOra = (min: number) => {
  const m = ((min % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

export function scalettaTipo(nome: string, oraInizio: string | null): RigaScaletta[] {
  const [h, m] = (oraInizio ?? '19:00').split(':').map(Number)
  const base = (h || 0) * 60 + (m || 0)
  return (SCALETTE[nome] ?? []).map(([delta, attivita]) => ({ ora: aOra(base + delta), attivita }))
}

const ordineGiorno = (g?: Giorno) => (g === 'prima' ? 0 : g === 'dopo' ? 2 : 1)
/** Programma in ordine: giorno prima, giorno dell'evento, giorno dopo; poi per ora (le righe senza ora in fondo). */
/** Le ore prima delle 5 vengono dopo la sera (00:30 = fine serata, non mattina presto). */
const chiaveOra = (ora?: string) => {
  if (!ora) return '99'
  return ora < '05:00' ? String(Number(ora.slice(0, 2)) + 24).padStart(2, '0') + ora.slice(2) : ora
}
export const ordinaScaletta = (s: RigaScaletta[]) =>
  [...s].sort((a, b) => ordineGiorno(a.giorno) - ordineGiorno(b.giorno) || chiaveOra(a.ora).localeCompare(chiaveOra(b.ora)))

export const ordineVuoto = (eventoId: string): OrdineServizio => ({
  evento_id: eventoId, scaletta: [], menu: [], intolleranze: [], checklist: [], dress_code: null, note: null,
  tipologia: null, stile: null, menu_scelto: null, riferimento: null, revisione: null, compilato_da: null,
  ospiti_adulti: null, ospiti_bambini: null, seggioloni: null, pasti_staff_pranzo: null, pasti_staff_cena: null, pasti_staff_note: null,
  agenzia: null, agenzia_contatto: null, agenzia_telefono: null, location_contatto: null, location_telefono: null, indirizzo: null, accessi: null,
  briefing_ora: null, regole: null, maltempo: false, spazi: [], momenti: [], tavoli: [], logistica: [], ranghi: [], allegati: [],
})

/** Un ordine letto dal database, con i campi mancanti (ordini vecchi) riempiti. */
export const normalizzaOrdine = (eventoId: string, riga: Partial<OrdineServizio> | null): OrdineServizio => {
  const vuoto = ordineVuoto(eventoId)
  if (!riga) return vuoto
  const o = { ...vuoto } as unknown as Record<string, unknown>
  for (const [k, v] of Object.entries(riga)) if (v !== null && v !== undefined) o[k] = v
  // Piatti importati o scritti a mano possono non avere allergeni o campi delle alternative.
  o.menu = (Array.isArray(o.menu) ? (o.menu as Partial<Piatto>[]) : []).map((m) => ({
    ...m,
    piatto: m.piatto ?? '',
    portata: m.portata ?? '',
    allergeni: Array.isArray(m.allergeni) ? m.allergeni : [],
    alternative: Array.isArray(m.alternative)
      ? m.alternative.map((a) => ({ numero: Number(a?.numero) || 0, per: a?.per ?? '', piatto: a?.piatto ?? '' }))
      : undefined,
  }))
  return o as unknown as OrdineServizio
}

const testo = (v: string | null | undefined) => v?.trim() || null
const piene = <T,>(lista: T[], campo: (x: T) => string | undefined) => lista.filter((x) => (campo(x) ?? '').trim())

/** Il record da salvare: righe vuote tolte, testi rifilati, ore vuote a null. */
export function ordineDaSalvare(o: OrdineServizio) {
  const r: Record<string, unknown> = {
    evento_id: o.evento_id,
    scaletta: piene(o.scaletta, (x) => x.attivita),
    menu: piene(o.menu, (x) => x.piatto).map((m) => ({ ...m, alternative: m.alternative?.filter((a) => a.piatto.trim() || a.per.trim()) })),
    intolleranze: piene(o.intolleranze, (x) => x.tipo),
    checklist: piene(o.checklist, (x) => x.voce),
    spazi: piene(o.spazi, (x) => x.momento || x.bel_tempo),
    momenti: piene(o.momenti, (x) => x.nome),
    tavoli: piene(o.tavoli, (x) => x.nome),
    logistica: piene(o.logistica, (x) => x.voce),
    ranghi: piene(o.ranghi, (x) => x.nome || x.compito),
    allegati: o.allegati,
    maltempo: o.maltempo,
    briefing_ora: o.briefing_ora || null,
  }
  for (const k of CAMPI_TESTO) r[k] = testo(o[k])
  for (const k of CAMPI_NUMERO) r[k] = o[k] == null || Number.isNaN(o[k]) ? null : Math.max(0, Math.round(Number(o[k])))
  return r
}

/** Copia di un ordine di un altro evento da usare come modello: niente allegati, checklist da rifare. */
export function ordineDaModello(eventoId: string, modello: OrdineServizio): OrdineServizio {
  return {
    ...modello,
    evento_id: eventoId,
    checklist: modello.checklist.map((c) => ({ ...c, fatto: false })),
    allegati: [],
    maltempo: false,
    riferimento: null,
    revisione: null,
    updated_at: undefined,
  }
}

/** Ospiti totali: adulti + bambini, o la somma dei tavoli se la testata è vuota. */
export function totaleOspiti(o: OrdineServizio) {
  if (o.ospiti_adulti != null || o.ospiti_bambini != null) return (o.ospiti_adulti ?? 0) + (o.ospiti_bambini ?? 0)
  return o.tavoli.reduce((s, t) => s + (Number(t.pax) || 0), 0) || null
}
