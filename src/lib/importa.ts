// Import da Excel/CSV di personale (roster) e aziende (CRM).
// Logica pura: lettura file, riconoscimento intestazioni italiane, validazione
// riga per riga e controllo duplicati. ExcelJS si carica solo quando serve
// (dynamic import), così il chunk principale non cresce.

import type { Ruolo, StatoPipeline } from './types'

export type TipoImport = 'personale' | 'aziende'

export interface CampoImport {
  chiave: string
  etichetta: string
  obbligatorio?: boolean
  /** Intestazioni riconosciute, già normalizzate (minuscole, senza accenti). */
  sinonimi: string[]
  aiuto?: string
}

export const CAMPI_PERSONALE: CampoImport[] = [
  { chiave: 'nome', etichetta: 'Nome', obbligatorio: true, sinonimi: ['nome', 'nome e cognome', 'nominativo', 'nome completo', 'first name'], aiuto: 'Se la colonna contiene nome e cognome insieme, vengono separati.' },
  { chiave: 'cognome', etichetta: 'Cognome', sinonimi: ['cognome', 'last name', 'surname'] },
  { chiave: 'email', etichetta: 'Email', obbligatorio: true, sinonimi: ['email', 'e mail', 'mail', 'posta elettronica', 'indirizzo email'], aiuto: 'Serve per l’invito: senza email la riga non si importa.' },
  { chiave: 'telefono', etichetta: 'Telefono', sinonimi: ['telefono', 'cellulare', 'cell', 'tel', 'numero di telefono', 'recapito', 'whatsapp'] },
  { chiave: 'competenze', etichetta: 'Competenze', sinonimi: ['competenze', 'mansione', 'mansioni', 'specializzazione', 'skills'], aiuto: 'Separate da virgola, es. cameriere, bartender.' },
  { chiave: 'ruolo', etichetta: 'Ruolo app', sinonimi: ['ruolo', 'ruolo app', 'permessi', 'tipo utente'], aiuto: 'collaboratore, responsabile o admin. Vuoto = collaboratore.' },
  { chiave: 'tariffa_oraria', etichetta: 'Tariffa €/ora', sinonimi: ['tariffa', 'tariffa oraria', 'paga oraria', 'compenso orario', 'costo orario', 'paga'] },
]

export const CAMPI_AZIENDE: CampoImport[] = [
  { chiave: 'nome', etichetta: 'Nome azienda', obbligatorio: true, sinonimi: ['nome', 'azienda', 'ragione sociale', 'nome azienda', 'cliente', 'societa', 'ditta', 'locale', 'struttura', 'hotel'] },
  { chiave: 'settore', etichetta: 'Settore', sinonimi: ['settore', 'categoria', 'tipologia', 'tipo'] },
  { chiave: 'referente', etichetta: 'Referente', sinonimi: ['referente', 'contatto', 'persona di riferimento', 'nome referente'] },
  { chiave: 'ruolo_referente', etichetta: 'Ruolo referente', sinonimi: ['ruolo referente', 'ruolo', 'mansione referente', 'qualifica'] },
  { chiave: 'email', etichetta: 'Email', sinonimi: ['email', 'e mail', 'mail', 'posta elettronica', 'indirizzo email'] },
  { chiave: 'telefono', etichetta: 'Telefono', sinonimi: ['telefono', 'cellulare', 'cell', 'tel', 'numero di telefono', 'recapito'] },
  { chiave: 'indirizzo', etichetta: 'Indirizzo', sinonimi: ['indirizzo', 'sede', 'via'] },
  { chiave: 'citta', etichetta: 'Città', sinonimi: ['citta', 'comune', 'localita'], aiuto: 'Viene aggiunta all’indirizzo.' },
  { chiave: 'partita_iva', etichetta: 'Partita IVA', sinonimi: ['partita iva', 'p iva', 'piva', 'vat'] },
  { chiave: 'stato_pipeline', etichetta: 'Stato trattativa', sinonimi: ['stato', 'stato pipeline', 'stato trattativa', 'fase', 'pipeline'], aiuto: 'Da contattare, contattato, in trattativa, cliente attivo, perso.' },
  { chiave: 'note', etichetta: 'Note', sinonimi: ['note', 'nota', 'annotazioni', 'commenti'] },
]

export function campiPer(tipo: TipoImport): CampoImport[] {
  return tipo === 'personale' ? CAMPI_PERSONALE : CAMPI_AZIENDE
}

/** Foglio letto: intestazioni della prima riga e righe dati come stringhe. */
export interface FoglioLetto {
  intestazioni: string[]
  /** Righe dati (senza intestazione). */
  righe: string[][]
  /** Numero di riga nel file (da 1) di ciascuna riga dati, stesso ordine di `righe`. */
  numeri: number[]
}

/** Mappatura campo → indice colonna nel file (-1 = non importare). */
export type Mappatura = Record<string, number>

export function normalizzaIntestazione(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

/** Abbina automaticamente i campi alle colonne in base alle intestazioni. */
export function mappaAutomatica(campi: CampoImport[], intestazioni: string[]): Mappatura {
  const normalizzate = intestazioni.map(normalizzaIntestazione)
  const usate = new Set<number>()
  const mappa: Mappatura = {}
  for (const campo of campi) {
    let indice = normalizzate.findIndex((h, i) => !usate.has(i) && campo.sinonimi.includes(h))
    if (indice < 0) {
      // Ripiego: intestazione che contiene il sinonimo (es. "Telefono cellulare")
      indice = normalizzate.findIndex((h, i) => !usate.has(i) && campo.sinonimi.some((s) => h.includes(s)))
    }
    mappa[campo.chiave] = indice
    if (indice >= 0) usate.add(indice)
  }
  return mappa
}

// ---------------------------------------------------------------------------
// Lettura file
// ---------------------------------------------------------------------------

function cellaTesto(valore: unknown): string {
  if (valore === null || valore === undefined) return ''
  if (typeof valore === 'string') return valore.trim()
  if (typeof valore === 'number') return Number.isInteger(valore) ? String(valore) : String(valore).replace('.', ',')
  if (typeof valore === 'boolean') return valore ? 'sì' : 'no'
  if (valore instanceof Date) return valore.toISOString().slice(0, 10)
  if (typeof valore === 'object') {
    const v = valore as Record<string, unknown>
    if (typeof v.text === 'string') return v.text.trim() // hyperlink
    if (Array.isArray(v.richText)) return v.richText.map((p) => String((p as { text?: string }).text ?? '')).join('').trim()
    if ('result' in v) return cellaTesto(v.result) // formula
  }
  return String(valore).trim()
}

/** Riga letta dal file con il suo numero (da 1). */
interface RigaFile {
  numero: number
  celle: string[]
}

/** Quante intestazioni della riga corrispondono a un sinonimo dei campi. */
function sinonimiRiconosciuti(celle: string[], campi: CampoImport[]): number {
  const sinonimi = campi.flatMap((c) => c.sinonimi)
  return celle
    .map(normalizzaIntestazione)
    .filter((h) => h !== '' && (sinonimi.includes(h) || sinonimi.some((s) => s.length >= 4 && h.includes(s))))
    .length
}

/**
 * Indice della riga di intestazione: la prima, tra le prime 10 non vuote, con almeno
 * 2 intestazioni riconosciute (così un titolo sopra la tabella, es. "Roster 2026",
 * non viene preso per intestazione). Se nessuna si riconosce, la prima riga.
 */
export function trovaRigaIntestazione(righe: string[][], campi?: CampoImport[]): number {
  if (!campi) return 0
  const limite = Math.min(righe.length, 10)
  for (let i = 0; i < limite; i++) {
    if (sinonimiRiconosciuti(righe[i], campi) >= 2) return i
  }
  return 0
}

function pulisciFoglio(righe: RigaFile[], campi?: CampoImport[]): FoglioLetto {
  const nonVuote = righe.filter((r) => r.celle.some((c) => c !== ''))
  if (nonVuote.length === 0) return { intestazioni: [], righe: [], numeri: [] }
  const larghezza = Math.max(...nonVuote.map((r) => r.celle.length))
  const uniformate = nonVuote.map((r) => Array.from({ length: larghezza }, (_, i) => r.celle[i] ?? ''))
  const inizio = trovaRigaIntestazione(uniformate, campi)
  const tabella = uniformate.slice(inizio)
  // Colonne finali senza intestazione e senza valori: via
  let ultima = larghezza
  while (ultima > 0 && tabella.every((r) => r[ultima - 1] === '')) ultima--
  const tagliate = tabella.map((r) => r.slice(0, ultima))
  return {
    intestazioni: tagliate[0],
    righe: tagliate.slice(1),
    numeri: nonVuote.slice(inizio + 1).map((r) => r.numero),
  }
}

/** Legge un .xlsx con ExcelJS (caricato solo ora, fuori dal chunk principale). */
export async function leggiXlsx(dati: ArrayBuffer, campi?: CampoImport[]): Promise<FoglioLetto> {
  const { default: ExcelJS } = await import('exceljs')
  const workbook = new ExcelJS.Workbook()
  await workbook.xlsx.load(dati)
  // Primo foglio con almeno intestazione + una riga; il foglio "Istruzioni" del template non è mai dati
  const fogli = workbook.worksheets.filter((w) => normalizzaIntestazione(w.name) !== 'istruzioni')
  const foglio = fogli.find((w) => w.rowCount >= 2) ?? fogli[0]
  if (!foglio) return { intestazioni: [], righe: [], numeri: [] }
  const righe: RigaFile[] = []
  foglio.eachRow({ includeEmpty: false }, (riga, numero) => {
    const valori = Array.isArray(riga.values) ? riga.values.slice(1) : []
    righe.push({ numero, celle: Array.from(valori, cellaTesto) })
  })
  return pulisciFoglio(righe, campi)
}

/** Legge un .csv (separatore ; , o tab riconosciuto dalla prima riga). */
export function leggiCsv(testo: string, campi?: CampoImport[]): FoglioLetto {
  const pulito = testo.replace(/^\uFEFF/, '')
  const primaRiga = pulito.split(/\r?\n/, 1)[0] ?? ''
  const separatore = [';', ',', '\t']
    .map((s) => ({ s, n: primaRiga.split(s).length - 1 }))
    .sort((a, b) => b.n - a.n)[0].s

  const righe: RigaFile[] = []
  let riga: string[] = []
  let cella = ''
  let traVirgolette = false
  let numeroRiga = 1 // riga del file in cui inizia la riga corrente
  let lineaCorrente = 1
  for (let i = 0; i < pulito.length; i++) {
    const ch = pulito[i]
    if (traVirgolette) {
      if (ch === '"') {
        if (pulito[i + 1] === '"') { cella += '"'; i++ } else traVirgolette = false
      } else {
        if (ch === '\n') lineaCorrente++
        cella += ch
      }
    } else if (ch === '"') {
      traVirgolette = true
    } else if (ch === separatore) {
      riga.push(cella.trim()); cella = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && pulito[i + 1] === '\n') i++
      riga.push(cella.trim()); cella = ''
      righe.push({ numero: numeroRiga, celle: riga }); riga = []
      lineaCorrente++
      numeroRiga = lineaCorrente
    } else cella += ch
  }
  if (cella !== '' || riga.length > 0) { riga.push(cella.trim()); righe.push({ numero: numeroRiga, celle: riga }) }
  return pulisciFoglio(righe, campi)
}

// ---------------------------------------------------------------------------
// Validazione e costruzione record
// ---------------------------------------------------------------------------

export interface RigaValutata<T> {
  /** Numero di riga nel file (intestazione = 1). */
  numero: number
  /** Valori grezzi per campo, per l'anteprima. */
  valori: Record<string, string>
  /** Record pronto da inserire, null se ci sono errori o è un duplicato. */
  record: T | null
  errori: string[]
  avvisi: string[]
  /** Motivo per cui la riga viene saltata come duplicato. */
  duplicato?: string
}

export interface RecordInvito {
  email: string
  nome: string
  cognome: string | null
  telefono: string | null
  competenze: string[]
  ruolo: Ruolo
  tariffa_oraria: number
}

export interface RecordAzienda {
  nome: string
  settore: string | null
  referente: string | null
  ruolo_referente: string | null
  email: string | null
  telefono: string | null
  indirizzo: string | null
  partita_iva: string | null
  note: string | null
  stato_pipeline: StatoPipeline
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Telefono normalizzato (+39…) o null se il formato non è plausibile. */
export function normalizzaTelefono(grezzo: string): string | null {
  let t = grezzo.replace(/[\s.\-/()]/g, '')
  if (t.startsWith('0039')) t = '+39' + t.slice(4)
  if (!/^\+?\d{6,15}$/.test(t)) return null
  return t
}

/** "15", "15,50", "€ 15/ora" → 15 / 15.5. Vuoto → 0. Non valido → null. */
export function parseTariffa(grezzo: string): number | null {
  const pulito = grezzo.replace(/[€\s]/g, '').replace(/\/.*$/, '')
  if (pulito === '') return 0
  const n = Number(pulito.replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : null
}

function ruoloDaTesto(grezzo: string): Ruolo | null {
  const t = normalizzaIntestazione(grezzo)
  if (t === '' || t === 'collaboratore' || t === 'staff') return 'collaboratore'
  if (t === 'responsabile' || t === 'manager' || t === 'capo servizio') return 'responsabile'
  if (t === 'admin' || t === 'amministratore') return 'admin'
  return null
}

function statoDaTesto(grezzo: string): StatoPipeline | null {
  const t = normalizzaIntestazione(grezzo)
  if (t === '' || t === 'da contattare' || t === 'nuovo' || t === 'lead') return 'da_contattare'
  if (t === 'contattato') return 'contattato'
  if (t === 'in trattativa' || t === 'trattativa') return 'in_trattativa'
  if (t === 'cliente attivo' || t === 'cliente' || t === 'attivo') return 'cliente_attivo'
  if (t === 'perso' || t === 'chiuso') return 'perso'
  return null
}

function valoriRiga(campi: CampoImport[], mappa: Mappatura, riga: string[]): Record<string, string> {
  const valori: Record<string, string> = {}
  for (const campo of campi) {
    const i = mappa[campo.chiave]
    valori[campo.chiave] = i >= 0 ? (riga[i] ?? '').trim() : ''
  }
  return valori
}

export interface EsistentiPersonale {
  /** Email (minuscole) già nel roster. */
  emailRoster: Set<string>
  /** Email (minuscole) con invito aperto. */
  emailInviti: Set<string>
}

export function valutaPersonale(foglio: FoglioLetto, mappa: Mappatura, esistenti: EsistentiPersonale): RigaValutata<RecordInvito>[] {
  const visteNelFile = new Map<string, number>()
  return foglio.righe.map((riga, i) => {
    const numero = foglio.numeri[i] ?? i + 2
    const valori = valoriRiga(CAMPI_PERSONALE, mappa, riga)
    const errori: string[] = []
    const avvisi: string[] = []

    let nome = valori.nome
    let cognome = valori.cognome
    if (nome && !cognome && nome.includes(' ')) {
      const parti = nome.split(/\s+/)
      nome = parti[0]
      cognome = parti.slice(1).join(' ')
    }
    if (!nome) errori.push('Nome mancante')

    const email = valori.email.toLowerCase()
    if (!email) errori.push('Email mancante')
    else if (!EMAIL_RE.test(email)) errori.push(`Email non valida: ${valori.email}`)

    let telefono: string | null = null
    if (valori.telefono) {
      telefono = normalizzaTelefono(valori.telefono)
      if (!telefono) errori.push(`Telefono non valido: ${valori.telefono}`)
    }

    const ruolo = ruoloDaTesto(valori.ruolo)
    if (!ruolo) errori.push(`Ruolo non riconosciuto: “${valori.ruolo}” (collaboratore, responsabile o admin)`)
    if (ruolo === 'admin') avvisi.push('Ruolo admin: avrà pieni poteri')

    const tariffa = parseTariffa(valori.tariffa_oraria)
    if (tariffa === null) errori.push(`Tariffa non valida: ${valori.tariffa_oraria}`)
    else if (tariffa === 0) avvisi.push('Tariffa 0: da impostare prima dei turni')

    const competenze = [...new Set(valori.competenze.split(/[,;|/]/).map((c) => c.trim().toLowerCase()).filter(Boolean))]

    let duplicato: string | undefined
    if (email && EMAIL_RE.test(email)) {
      if (esistenti.emailRoster.has(email)) duplicato = 'Già nel roster'
      else if (esistenti.emailInviti.has(email)) duplicato = 'Invito già aperto per questa email'
      else if (visteNelFile.has(email)) duplicato = `Duplicato nel file (già alla riga ${visteNelFile.get(email)})`
      else visteNelFile.set(email, numero)
    }

    const record: RecordInvito | null =
      errori.length === 0 && !duplicato
        ? { email, nome, cognome: cognome || null, telefono, competenze, ruolo: ruolo as Ruolo, tariffa_oraria: tariffa as number }
        : null
    return { numero, valori, record, errori, avvisi, duplicato }
  })
}

export interface EsistentiAziende {
  /** Nomi normalizzati già nel CRM. */
  nomi: Set<string>
  email: Set<string>
  partiteIva: Set<string>
}

export function normalizzaNomeAzienda(nome: string): string {
  return normalizzaIntestazione(nome)
}

export function valutaAziende(foglio: FoglioLetto, mappa: Mappatura, esistenti: EsistentiAziende): RigaValutata<RecordAzienda>[] {
  const nomiNelFile = new Map<string, number>()
  const emailNelFile = new Map<string, number>()
  const pivaNelFile = new Map<string, number>()
  return foglio.righe.map((riga, i) => {
    const numero = foglio.numeri[i] ?? i + 2
    const valori = valoriRiga(CAMPI_AZIENDE, mappa, riga)
    const errori: string[] = []
    const avvisi: string[] = []

    if (!valori.nome) errori.push('Nome azienda mancante')

    const email = valori.email.toLowerCase()
    if (email && !EMAIL_RE.test(email)) errori.push(`Email non valida: ${valori.email}`)

    let telefono: string | null = null
    if (valori.telefono) {
      telefono = normalizzaTelefono(valori.telefono)
      if (!telefono) errori.push(`Telefono non valido: ${valori.telefono}`)
    }

    let partitaIva = valori.partita_iva.replace(/[\s.]/g, '').toUpperCase().replace(/^IT/, '')
    if (partitaIva && !/^\d{11}$/.test(partitaIva)) {
      avvisi.push(`Partita IVA insolita: ${valori.partita_iva} (attese 11 cifre)`)
    }
    if (!partitaIva) partitaIva = ''

    const stato = statoDaTesto(valori.stato_pipeline)
    if (!stato) errori.push(`Stato non riconosciuto: “${valori.stato_pipeline}”`)

    let duplicato: string | undefined
    const nomeNorm = normalizzaNomeAzienda(valori.nome)
    if (nomeNorm && esistenti.nomi.has(nomeNorm)) duplicato = 'Azienda già nel CRM (stesso nome)'
    else if (email && esistenti.email.has(email)) duplicato = 'Azienda già nel CRM (stessa email)'
    else if (partitaIva && esistenti.partiteIva.has(partitaIva)) duplicato = 'Azienda già nel CRM (stessa partita IVA)'
    else if (nomeNorm && nomiNelFile.has(nomeNorm)) duplicato = `Duplicato nel file (già alla riga ${nomiNelFile.get(nomeNorm)})`
    else if (email && emailNelFile.has(email)) duplicato = `Duplicato nel file (stessa email, riga ${emailNelFile.get(email)})`
    else if (partitaIva && pivaNelFile.has(partitaIva)) duplicato = `Duplicato nel file (stessa partita IVA, riga ${pivaNelFile.get(partitaIva)})`
    if (!duplicato) {
      if (nomeNorm) nomiNelFile.set(nomeNorm, numero)
      if (email) emailNelFile.set(email, numero)
      if (partitaIva) pivaNelFile.set(partitaIva, numero)
    }

    const indirizzo = [valori.indirizzo, valori.citta].filter(Boolean).join(', ')
    const record: RecordAzienda | null =
      errori.length === 0 && !duplicato
        ? {
            nome: valori.nome,
            settore: valori.settore || null,
            referente: valori.referente || null,
            ruolo_referente: valori.ruolo_referente || null,
            email: email || null,
            telefono,
            indirizzo: indirizzo || null,
            partita_iva: partitaIva || null,
            note: valori.note || null,
            stato_pipeline: stato as StatoPipeline,
          }
        : null
    return { numero, valori, record, errori, avvisi, duplicato }
  })
}

// ---------------------------------------------------------------------------
// Template scaricabile
// ---------------------------------------------------------------------------

const ESEMPI: Record<TipoImport, string[]> = {
  personale: ['Mario', 'Rossi', 'mario.rossi@esempio.it', '333 1234567', 'cameriere, bartender', 'collaboratore', '15'],
  aziende: ['Hotel Esempio', 'hotel', 'Giulia Bianchi', 'responsabile eventi', 'eventi@hotelesempio.it', '02 1234567', 'Via Roma 1', 'Milano', '01234567890', 'da contattare', 'Sala da 200 coperti'],
}

const ISTRUZIONI: Record<TipoImport, string[]> = {
  personale: [
    'Compila una riga per collaboratore nel foglio Personale, poi caricalo in app da Importa.',
    'Nome ed Email sono obbligatori. L’email serve per l’invito: all’import NON viene inviata nessuna email, gli inviti si mandano dopo dalla pagina Utenti.',
    'Competenze: separate da virgola (es. cameriere, bartender, hostess).',
    'Ruolo app: collaboratore, responsabile o admin. Se vuoto vale collaboratore.',
    'Tariffa €/ora: numero, es. 15 oppure 15,50.',
    'Chi è già nel roster o ha un invito aperto viene saltato e segnalato, mai sovrascritto.',
    'La riga di esempio va cancellata o sostituita con dati veri.',
  ],
  aziende: [
    'Compila una riga per azienda nel foglio Aziende, poi caricalo in app da Importa.',
    'Solo il Nome azienda è obbligatorio; il resto si può completare dopo nel CRM.',
    'Stato trattativa: da contattare, contattato, in trattativa, cliente attivo, perso.',
    'Aziende già nel CRM (stesso nome, email o partita IVA) vengono saltate e segnalate, mai sovrascritte.',
    'La riga di esempio va cancellata o sostituita con dati veri.',
  ],
}

/** Genera il template .xlsx (intestazioni, riga di esempio, istruzioni). */
export async function generaTemplate(tipo: TipoImport): Promise<Blob> {
  const { default: ExcelJS } = await import('exceljs')
  const campi = campiPer(tipo)
  const workbook = new ExcelJS.Workbook()
  const foglio = workbook.addWorksheet(tipo === 'personale' ? 'Personale' : 'Aziende')
  foglio.addRow(campi.map((c) => c.etichetta))
  foglio.getRow(1).font = { bold: true }
  foglio.addRow(ESEMPI[tipo])
  campi.forEach((c, i) => {
    foglio.getColumn(i + 1).width = Math.max(16, c.etichetta.length + 4)
  })
  foglio.views = [{ state: 'frozen', ySplit: 1 }]
  const istruzioni = workbook.addWorksheet('Istruzioni')
  istruzioni.getColumn(1).width = 110
  for (const riga of ISTRUZIONI[tipo]) istruzioni.addRow([riga])
  const buffer = await workbook.xlsx.writeBuffer()
  return new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
}
