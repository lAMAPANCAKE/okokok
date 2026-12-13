// Lista di carico dell'evento: attrezzature e materiali divisi per reparto,
// calcolati da sala 3D (tavoli, sedie, coperti), menù dell'ordine di servizio e zone del sopralluogo.
import { normalizzaAllestimento, riepilogo, voceCatalogo, type Allestimento, type TipoArredo } from './allestimento'
import { PORTATE, type OrdineServizio, type Piatto } from './ordineServizio'
import type { ZonaSopralluogo } from './zone'

export type Reparto = 'sala' | 'bar' | 'cucina' | 'allestimento' | 'consumabili'

export const REPARTI: { reparto: Reparto; nome: string; icona: string; descrizione: string }[] = [
  { reparto: 'sala', nome: 'Sala', icona: '🍽️', descrizione: 'food · tavoli, tovagliato, mise en place' },
  { reparto: 'bar', nome: 'Bar', icona: '🍸', descrizione: 'beverage · banconi, frigo, bicchieri' },
  { reparto: 'cucina', nome: 'Cucina', icona: '👨‍🍳', descrizione: 'food · attrezzature e contenitori' },
  { reparto: 'allestimento', nome: 'Allestimento', icona: '✨', descrizione: 'palco, luci, gazebo, decori' },
  { reparto: 'consumabili', nome: 'Consumabili', icona: '🧻', descrizione: 'ghiaccio, monouso, pulizia' },
]

export interface VoceCarico {
  chiave: string
  reparto: Reparto
  voce: string
  quantita: number
  unita?: string
  note?: string
  caricato: boolean
  /** Generata in automatico: si ricalcola con "Aggiorna"; le voci a mano restano */
  auto?: boolean
  /** Articolo del catalogo noleggi collegato (solo staff ne vede costo e fornitore) */
  attrezzatura_id?: string
}

export interface ListaCarico {
  evento_id: string
  voci: VoceCarico[]
  coperti: number | null
  ospiti: number | null
  scorta_pct: number
}

const TAVOLI_SALA: TipoArredo[] = ['tondo_150', 'tondo_180', 'rettangolare', 'quadrato', 'imperiale', 'sposi']
const TAVOLI_SERVIZIO: TipoArredo[] = ['buffet', 'torta', 'confettata', 'regali', 'coffee']
// Arredi del 3D che vanno caricati come allestimento (non tavoli, sedute o strutture della location)
const ALLESTIMENTO: TipoArredo[] = ['palco', 'palco_americana', 'pista', 'dj', 'cassa', 'lounge', 'arco', 'arco_palloncini', 'palloncini', 'tappeto', 'lanterna', 'tableau', 'photobooth', 'gazebo', 'pianta', 'pianoforte', 'schermo', 'leggio', 'rollup', 'tenda', 'guardaroba']

// Voci delle zone che appartengono a un reparto diverso da quello della zona
const VOCI_ZONA_REPARTO: Partial<Record<ZonaSopralluogo['tipo'], Reparto>> = {
  bar: 'bar', cucina: 'cucina', buffet: 'cucina', sbarazzo: 'sala', back: 'allestimento', sala: 'sala', ingresso: 'allestimento', esterno: 'allestimento',
}
// Voci delle zone già coperte dal calcolo da sala e menù
const GIA_CALCOLATE = /tavoli|sedie|tovagli|mise en place|centrotavola/i

/** Giri di piatti, posate e bicchieri per portata (per coperto). */
function giri(menu: Piatto[]) {
  // Contano solo le portate riconosciute (i momenti con nomi liberi, es. "Cena placée", e il bere no)
  const portate = new Set(menu.filter((m) => m.tipo !== 'bere').map((m) => m.portata).filter((x) => PORTATE.includes(x)))
  // Senza menù riconoscibile: servizio classico con antipasto, primo, secondo e dolce
  const p = portate.size ? portate : new Set(['Antipasti', 'Primi', 'Secondi', 'Dessert'])
  const g = { piani: 0, fondi: 0, dessert: 0, forchette: 0, coltelli: 0, cucchiai: 0, posateDessert: 0, tazzine: 0, piattiniAperitivo: 0 }
  if (p.has('Antipasti')) { g.piani++; g.forchette++; g.coltelli++ }
  if (p.has('Primi')) { g.fondi++; g.forchette++; g.cucchiai++ }
  if (p.has('Secondi')) { g.piani++; g.forchette++; g.coltelli++ }
  if (p.has('Contorni')) g.piani++
  if (p.has('Dessert') || p.has('Torta')) { g.dessert++; g.posateDessert++ }
  if (p.has('Coffee break')) g.tazzine++
  if (p.has('Aperitivo')) g.piattiniAperitivo++
  return { g, brindisi: p.has('Torta') || p.has('Aperitivo') }
}

export function generaListaCarico(opz: {
  allestimento: Partial<Allestimento> | null
  zone: ZonaSopralluogo[]
  menu: Piatto[]
  coperti: number
  ospiti: number
  scortaPct: number
  /** Ordine di servizio: completa la lista quando mancano sala 3D e sopralluogo */
  ordine?: OrdineServizio | null
}): VoceCarico[] {
  const a = opz.allestimento ? normalizzaAllestimento(opz.allestimento, null) : null
  const r = a ? riepilogo(a) : null
  const conta = (tipi: TipoArredo[]) => a?.oggetti.filter((o) => tipi.includes(o.tipo)).length ?? 0
  const c = Math.max(0, opz.coperti), ospiti = Math.max(c, opz.ospiti)
  const scorta = (n: number) => Math.ceil(n * (1 + opz.scortaPct / 100))
  const voci: VoceCarico[] = []
  const aggiungi = (reparto: Reparto, voce: string, quantita: number, unita = 'pz', note?: string) => {
    if (quantita > 0) voci.push({ chiave: crypto.randomUUID(), reparto, voce, quantita: Math.ceil(quantita), unita, caricato: false, auto: true, ...(note ? { note } : {}) })
  }
  const notaScorta = opz.scortaPct ? `+${opz.scortaPct}% di scorta` : undefined

  // ---- Sala (food): tavoli dal 3D, tovagliato e mise en place per coperto
  for (const { voce, quantita } of r?.righe ?? []) {
    if (TAVOLI_SALA.includes(voce.tipo) || voce.tipo === 'cocktail' || TAVOLI_SERVIZIO.includes(voce.tipo)) aggiungi(voce.tipo === 'coffee' ? 'cucina' : 'sala', voce.nome, quantita)
  }
  if (r?.sedie) aggiungi('sala', 'Sedie', r.sedie)
  const sgabelli = conta(['sgabello'])
  if (sgabelli) aggiungi('sala', 'Sgabelli', sgabelli)
  const tavoliSala = conta(TAVOLI_SALA), tavoliServizio = conta(TAVOLI_SERVIZIO)
  if (tavoliSala + tavoliServizio) aggiungi('sala', 'Tovaglie', scorta(tavoliSala + tavoliServizio), 'pz', notaScorta)
  if (conta(['cocktail'])) aggiungi('sala', 'Coperture elastiche per tavoli cocktail', conta(['cocktail']))
  if (tavoliSala) {
    aggiungi('sala', 'Centrotavola', tavoliSala)
    aggiungi('sala', 'Caraffe per l’acqua', tavoliSala)
    aggiungi('sala', 'Numeri / segnatavolo', tavoliSala)
  }
  if (c > 0) {
    const { g, brindisi } = giri(opz.menu)
    aggiungi('sala', 'Tovaglioli', scorta(c), 'pz', notaScorta)
    aggiungi('sala', 'Sottopiatti', scorta(c), 'pz', notaScorta)
    aggiungi('sala', 'Piatti piani', scorta(c * g.piani), 'pz', notaScorta)
    aggiungi('sala', 'Piatti fondi', scorta(c * g.fondi), 'pz', notaScorta)
    aggiungi('sala', 'Piatti da dessert', scorta(c * g.dessert), 'pz', notaScorta)
    aggiungi('sala', 'Forchette', scorta(c * g.forchette), 'pz', notaScorta)
    aggiungi('sala', 'Coltelli', scorta(c * g.coltelli), 'pz', notaScorta)
    aggiungi('sala', 'Cucchiai', scorta(c * g.cucchiai), 'pz', notaScorta)
    aggiungi('sala', 'Posate da dessert', scorta(c * g.posateDessert), 'pz', notaScorta)
    aggiungi('sala', 'Tazzine e piattini da caffè', scorta(c * Math.max(1, g.tazzine)), 'pz', notaScorta)
    aggiungi('sala', 'Bicchieri acqua', scorta(c), 'pz', notaScorta)
    aggiungi('sala', 'Calici vino', scorta(c), 'pz', notaScorta)
    if (brindisi) aggiungi('sala', 'Flûte per il brindisi', scorta(c), 'pz', notaScorta)
    if (g.piattiniAperitivo) aggiungi('sala', 'Piattini per l’aperitivo', scorta(ospiti), 'pz', notaScorta)
    aggiungi('sala', 'Vassoi di servizio', Math.ceil(c / 10))
  }

  // Sbarazzo: tavoli di appoggio, cassette per bicchieri e piatti sporchi, bidoni e sacchi
  const sbarazzo = conta(['sbarazzo'])
  if (sbarazzo) {
    aggiungi('sala', 'Tavoli per lo sbarazzo', sbarazzo * 2)
    aggiungi('sala', 'Cassette portabicchieri', Math.max(sbarazzo * 6, Math.ceil(c / 12)))
    aggiungi('sala', 'Bidoni per la differenziata', sbarazzo * 3)
    aggiungi('consumabili', 'Sacchi per la differenziata', Math.max(10, Math.ceil(ospiti / 10)))
  }
  if (conta(['guardaroba'])) aggiungi('consumabili', 'Talloncini numerati per il guardaroba', scorta(ospiti), 'pz', notaScorta)

  // ---- Bar (beverage)
  const banconi = Math.max(conta(['bar']), opz.zone.filter((z) => z.tipo === 'bar').length)
  if (banconi) {
    aggiungi('bar', 'Bancone bar', banconi)
    aggiungi('bar', 'Secchielli per il ghiaccio', banconi * 2)
    aggiungi('bar', 'Tumbler', scorta(ospiti * 2), 'pz', notaScorta)
    aggiungi('bar', 'Calici e coppe da cocktail', scorta(ospiti), 'pz', notaScorta)
    aggiungi('bar', 'Kit bar (shaker, jigger, pinze, apribottiglie, taglieri)', banconi)
    aggiungi('consumabili', 'Ghiaccio', ospiti, 'kg', '1 kg a ospite')
    aggiungi('consumabili', 'Tovagliolini cocktail', ospiti * 2)
  }

  // ---- Cucina (food)
  const buffet = conta(['buffet'])
  if (buffet) aggiungi('cucina', 'Chafing dish', buffet * 4, 'pz', '4 per buffet')
  if (conta(['coffee'])) aggiungi('cucina', 'Thermos caffè e acqua calda', conta(['coffee']) * 3)
  if (c > 0) {
    aggiungi('cucina', 'Teglie gastronorm 1/1', Math.ceil(c / 10))
    aggiungi('cucina', 'Contenitori isotermici', Math.ceil(c / 40))
    aggiungi('cucina', 'Kit attrezzi di cucina (pentole, mestoli, coltelli, taglieri)', 1)
  }

  // ---- Allestimento: arredi del 3D che non sono tavoli né sedute
  for (const { voce, quantita } of r?.righe ?? []) {
    if (ALLESTIMENTO.includes(voce.tipo)) aggiungi('allestimento', voceCatalogo(voce.tipo).nome, quantita)
  }

  // ---- Voci delle zone del sopralluogo, nel reparto giusto
  const presenti = new Set(voci.map((v) => v.voce.toLowerCase()))
  for (const z of opz.zone) {
    const reparto = VOCI_ZONA_REPARTO[z.tipo] ?? 'allestimento'
    for (const v of z.voci) {
      if (GIA_CALCOLATE.test(v) || presenti.has(v.toLowerCase()) || /^bancone bar/i.test(v)) continue
      presenti.add(v.toLowerCase())
      aggiungi(reparto, v, 1, 'pz', `zona ${z.nome}`)
    }
  }

  if (opz.ordine) stimaDaOrdine(opz.ordine, { voci, aggiungi, conta, coperti: c, ospiti, scorta, notaScorta, banconi })

  // ---- Consumabili
  if (ospiti > 0) {
    aggiungi('consumabili', 'Sacchi per la spazzatura', Math.ceil(ospiti / 25), 'pz', 'differenziata')
    aggiungi('consumabili', 'Pellicola e alluminio', 1, 'kit')
    aggiungi('consumabili', 'Kit pulizia (detersivi, spugne, panni)', 1, 'kit')
  }
  return voci
}

type Aggiungi = (reparto: Reparto, voce: string, quantita: number, unita?: string, note?: string) => void
const STIMA = 'stimato dall’ordine di servizio'

/**
 * Completa la lista con ciò che l'ordine di servizio fa capire (tavoli, momenti, menù, bere,
 * logistica di location e cucina) quando la sala 3D non c'è: quantità ragionevoli per il servizio,
 * da controllare. Non duplica le voci già calcolate.
 */
function stimaDaOrdine(o: OrdineServizio, x: {
  voci: VoceCarico[]; aggiungi: Aggiungi; conta: (t: TipoArredo[]) => number
  coperti: number; ospiti: number; scorta: (n: number) => number; notaScorta?: string; banconi: number
}) {
  const { aggiungi, coperti: c, ospiti, scorta } = x
  const presenti = () => new Set(x.voci.map((v) => `${v.reparto}|${v.voce}`.toLowerCase()))
  const add: Aggiungi = (reparto, voce, quantita, unita = 'pz', note = STIMA) => {
    if (!presenti().has(`${reparto}|${voce}`.toLowerCase())) aggiungi(reparto, voce, quantita, unita, note)
  }
  const testo = (...t: (string | null | undefined)[]) => t.filter(Boolean).join(' ').toLowerCase()
  const momenti = o.momenti.map((m) => testo(m.nome, m.servizio, m.luogo, m.note))
  const portate = o.menu.map((m) => testo(m.portata))
  const tutto = testo(...momenti, ...portate, ...o.scaletta.map((r) => r.attivita), o.tipologia, o.stile)
  const logistica = testo(...o.logistica.flatMap((l) => [l.voce, l.valore]), o.accessi, o.note)
  const bere = o.menu.filter((m) => m.tipo === 'bere').map((m) => testo(m.piatto))
  const ha = (re: RegExp) => re.test(tutto)
  const mangiaSeduti = ha(/plac[ée]|seduti|servit|cena|pranzo|primi|secondi/)
  const buffet = ha(/buffet|isola|isole|show cooking|live/)
  const aperitivo = ha(/aperitiv|cocktail|accoglienza|welcome|finger/)
  const caffe = ha(/caff[eè]|coffee/)
  const torta = ha(/torta|wedding cake|taglio/)
  const notte = ha(/late night|snack|open bar|american bar|dopocena|after/)
  const ilBar = ha(/\bbar\b|open bar|american bar|cocktail|beverage/) || bere.length > 0

  // ---- Sala: tavoli dall'ordine (o stimati da 10) se la sala 3D non li ha già dati
  if (c > 0 && !x.conta(TAVOLI_SALA)) {
    // Numeri scritti nella mise en place della logistica ("12 tavoli imperiali", "64 chiavarine")
    const numero = (re: RegExp) => [...logistica.matchAll(re)].reduce((s2, m) => s2 + Number(m[1]), 0)
    const impScritti = numero(/(\d+)\s*tavoli\s+(?:imperial|rettangol|fratin)/g)
    const tondiScritti = numero(/(\d+)\s*tavoli\s+(?:tond|rotond)/g)
    const sedieScritte = numero(/(\d+)\s*(?:sedie|chiavarin|sedute|poltroncin)/g)
    const daTesto = !o.tavoli.length && impScritti + tondiScritti > 0
    const tavoli = o.tavoli.length || impScritti + tondiScritti
    const imperiali = daTesto ? impScritti : o.tavoli.filter((t) => /imperial|rettangol|fratin/i.test(testo(t.nome, t.note))).length
    const nTavoli = tavoli || (mangiaSeduti ? Math.ceil(c / 10) : 0)
    const notaTesto = daTesto ? 'dalla mise en place della logistica' : undefined
    if (nTavoli) {
      if (imperiali) add('sala', 'Tavoli imperiali / rettangolari', imperiali, 'pz', notaTesto)
      if (nTavoli - imperiali > 0) add('sala', 'Tavoli tondi', nTavoli - imperiali, 'pz', daTesto ? notaTesto : tavoli ? STIMA : `${STIMA}: 1 ogni 10 coperti`)
      const sedieTavoli = o.tavoli.reduce((s2, t) => s2 + (Number(t.pax) || 0), 0)
      if (sedieScritte && !sedieTavoli) add('sala', 'Sedie', sedieScritte, 'pz', 'dalla mise en place della logistica')
      else add('sala', 'Sedie', sedieTavoli || c)
      add('sala', 'Tovaglie', scorta(nTavoli), 'pz', x.notaScorta)
      add('sala', 'Centrotavola', nTavoli)
      add('sala', 'Numeri / segnatavolo', nTavoli)
      add('sala', 'Caraffe per l’acqua', nTavoli)
      if (/matrimon|wedding|nozze/.test(tutto)) add('sala', 'Tableau / piano tavoli', 1)
    }
  }
  if (aperitivo && ospiti > 0) {
    add('sala', 'Tavoli alti da cocktail', Math.ceil(ospiti / 15), 'pz', `${STIMA}: 1 ogni 15 ospiti`)
    add('sala', 'Coperture elastiche per tavoli cocktail', Math.ceil(ospiti / 15))
    add('sala', 'Vassoi per il passaggio', Math.ceil(ospiti / 12))
    add('sala', 'Tovagliolini da aperitivo', ospiti * 3)
  }
  if (torta) {
    add('sala', 'Tavolo e tovaglia per la torta', 1)
    add('sala', 'Coltello e paletta da torta', 1, 'kit')
  }
  if (c > 0) {
    add('sala', 'Ceste / rastrelliere per stoviglie sporche', Math.ceil(c / 25))
    add('sala', 'Pinze e cucchiai da servizio', Math.max(6, new Set(portate).size * 4))
  }

  // ---- Bar: dal bere dell'ordine e dai momenti bar
  if (ilBar && ospiti > 0) {
    const banconi = x.banconi || Math.max(1, momenti.filter((m) => /\bbar\b|open bar|american/.test(m)).length)
    if (!x.banconi) {
      // Se la location mette già il bancone ("usare il loro bancone"), non si porta
      if (!/(loro|della location|in loco|esistente)[^.]{0,20}bancon|bancon[^.]{0,30}(location|in loco|loro)/.test(logistica)) add('bar', 'Bancone bar', banconi)
      add('bar', 'Secchielli e vasche per il ghiaccio', banconi * 2)
      add('bar', 'Tumbler', scorta(ospiti * (notte ? 2 : 1)), 'pz', x.notaScorta)
      add('bar', 'Kit bar (shaker, jigger, pinze, apribottiglie, taglieri)', banconi, 'kit')
      add('consumabili', 'Ghiaccio', Math.ceil(ospiti * (notte ? 1.5 : 1)), 'kg', notte ? '1,5 kg a ospite con open bar' : '1 kg a ospite')
    }
    add('bar', 'Frigo o vasche refrigeranti', banconi)
    if (bere.some((b) => /prosecco|spumante|champagne|franciacorta|bollicin|metodo classico/.test(b)) || torta) add('bar', 'Flûte', scorta(ospiti), 'pz', x.notaScorta)
    if (bere.some((b) => /vino|rosso|bianco|ros[ée]|chianti|docg|doc\b/.test(b))) add('bar', 'Calici da vino', scorta(ospiti), 'pz', x.notaScorta)
    if (bere.some((b) => /limonat|succo|acqua|analcol|t[eè] fredd|soft/.test(b))) add('bar', 'Dispenser / caraffe per analcolici', Math.max(2, Math.ceil(ospiti / 40)))
    if (notte || bere.some((b) => /cocktail|spritz|gin|negroni|mojito|rum|vodka/.test(b))) {
      add('bar', 'Bicchieri da cocktail', scorta(ospiti), 'pz', x.notaScorta)
      add('consumabili', 'Cannucce e agitatori', ospiti * 2)
      add('consumabili', 'Frutta e garnish per cocktail', 1, 'kit')
    }
    add('consumabili', 'Tovagliolini cocktail', ospiti * 2)
  }
  if (caffe && ospiti > 0) add('bar', 'Macchina del caffè e macinino', ospiti > 120 ? 2 : 1)

  // ---- Cucina: attrezzi di lavoro, cottura e trasporto
  if (c > 0) {
    // Se la logistica cita già tavoli per la cucina in location, non si portano
    if (!/tavol[io][^.]{0,15}cucin|cucin[^.]{0,40}\btavol/.test(logistica)) add('cucina', 'Tavoli da lavoro cucina', Math.max(2, Math.ceil(c / 40)))
    add('cucina', 'Piastre a induzione', Math.max(2, Math.ceil(c / 60)))
    if (/fornell|gas|bombol/.test(logistica)) add('cucina', 'Fornelloni e bombole del gas', Math.max(1, Math.ceil(c / 80)), 'kit')
    // Se la logistica della location cita già un forno, non si porta
    if (!/forno/.test(logistica)) add('cucina', 'Forno trasportabile', c > 150 ? 2 : 1)
    add('cucina', 'Abbattitore / frigo da trasporto', Math.max(1, Math.ceil(c / 100)))
    add('cucina', 'Bacinelle e contenitori ermetici', Math.ceil(c / 15))
    add('cucina', 'Piatti e vassoi di presentazione', Math.max(6, Math.ceil(c / 10)))
    if (buffet) add('cucina', 'Chafing dish', Math.max(4, Math.ceil(c / 25)), 'pz', `${STIMA}: buffet`)
    if (aperitivo) add('cucina', 'Friggitrice / attrezzatura per il fritto espresso', ha(/fritt/) ? 1 : 0)
    if (o.pasti_staff_pranzo || o.pasti_staff_cena) add('cucina', 'Contenitori per i pasti staff', Math.max(o.pasti_staff_pranzo ?? 0, o.pasti_staff_cena ?? 0))
  }

  // ---- Allestimento e logistica
  if (ospiti > 0) {
    add('allestimento', 'Carrelli e rolli per il trasporto', Math.max(2, Math.ceil(ospiti / 50)))
    if (/corrente|prese|prolung|elettric/.test(logistica) || ha(/esterno|giardino|terrazz|prato/)) add('allestimento', 'Prolunghe e multiprese', Math.max(4, Math.ceil(ospiti / 30)))
    if (notte || ha(/sera|cena|notte/)) add('allestimento', 'Lampade da lavoro per back e cucina', 2)
    if (o.maltempo || o.spazi.some((sp) => /gazebo|tenda|copert/.test(testo(sp.maltempo)))) add('allestimento', 'Gazebo / coperture per il piano maltempo', Math.max(1, Math.ceil(ospiti / 60)))
    add('consumabili', 'Guanti monouso e cuffie', 1, 'kit')
    add('consumabili', 'Carta da forno e rotoli di carta', 1, 'kit')
  }
}

/** Unisce la lista rigenerata con quella esistente: restano le voci a mano e quelle già spuntate. */
export function aggiornaLista(esistenti: VoceCarico[], nuove: VoceCarico[]): VoceCarico[] {
  const k = (v: VoceCarico) => `${v.reparto}|${v.voce}`.toLowerCase()
  const tenute = new Map(esistenti.filter((v) => !v.auto || v.caricato).map((v) => [k(v), v]))
  // Nell'ordine della lista nuova, una voce già spuntata o scritta a mano prende il posto di quella ricalcolata
  const risultato = nuove.map((v) => tenute.get(k(v)) ?? v)
  const usate = new Set(risultato.map(k))
  return [...risultato, ...[...tenute.values()].filter((v) => !usate.has(k(v)))]
}
