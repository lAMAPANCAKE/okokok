// Pianta tecnica: ingombri reali degli arredi, disposizione automatica dei tavoli e controlli.
// Solo calcoli, senza React né three.js: li usano l'editor, il PDF e i test.
import { segmentiPareti, sedieMaxImperiale, voceCatalogo, type Allestimento, type Oggetto, type Punto, type TipoArredo } from './allestimento'
import { dentroPoligono } from './rendering'

const baricentro = (p: Punto[]): Punto => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]

/** Ingombro in coordinate locali: rettangolo [x0, z0, x1, z1] oppure cerchio. */
export type Forma = { tipo: 'cerchio'; r: number } | { tipo: 'rettangolo'; x0: number; z0: number; x1: number; z1: number }

const rettangolo = (l: number, p: number, dz = 0): Forma => ({ tipo: 'rettangolo', x0: -l / 2, z0: -p / 2 + dz, x1: l / 2, z1: p / 2 + dz })
const cerchio = (r: number): Forma => ({ tipo: 'cerchio', r })
/** Spazio occupato da una sedia oltre il bordo del tavolo (m) */
export const SEDIA = 0.57

const lunghezzaDi = (o: Pick<Oggetto, 'tipo' | 'lunghezza'>) => o.lunghezza ?? voceCatalogo(o.tipo).lunghezza?.iniziale ?? 1
const sedieDi = (o: Pick<Oggetto, 'tipo' | 'sedie'>) => o.sedie ?? voceCatalogo(o.tipo).sedie?.iniziali ?? 0

/** Sagoma dell'arredo senza sedie, con le stesse misure della scena 3D. */
export function sagoma(o: Pick<Oggetto, 'tipo' | 'lunghezza' | 'sedie'>): Forma {
  const l = lunghezzaDi(o)
  switch (o.tipo) {
    case 'tondo_150': return cerchio(0.75)
    case 'tondo_180': return cerchio(0.9)
    case 'rettangolare': return rettangolo(1.8, 0.8)
    case 'quadrato': return rettangolo(0.8, 0.8)
    case 'imperiale': return rettangolo(l, 1.2)
    case 'cocktail': return cerchio(0.32)
    case 'sedia': return rettangolo(0.46, 0.5)
    case 'sgabello': return cerchio(0.2)
    case 'lanterna': return cerchio(0.15)
    case 'pianta': return cerchio(0.4)
    case 'albero': return cerchio(1.6)
    case 'torta': return cerchio(0.48)
    case 'confettata': return cerchio(0.6)
    case 'palloncini': return cerchio(0.4)
    case 'cassa': return cerchio(0.22)
    case 'colonna': return rettangolo(0.4, 0.4)
    case 'lounge': return rettangolo(2, 0.8)
    case 'bar': return rettangolo(l + 0.1, 1.2, 0.2)
    case 'guardaroba': return rettangolo(l, 1.9, -0.25)
    case 'sbarazzo': return rettangolo(l, 1.6)
    case 'regali': return rettangolo(1.26, 0.66)
    case 'palco': return rettangolo(l, Math.max(2, l * 0.75))
    case 'pista': case 'palco_americana': case 'gazebo': return rettangolo(l, l)
    case 'dj': return rettangolo(1.6, 0.75)
    case 'pianoforte': return rettangolo(1.6, 2.2)
    case 'leggio': return rettangolo(0.6, 0.5)
    case 'schermo': return rettangolo(l, 0.4)
    case 'rollup': return rettangolo(0.85, 0.3)
    case 'arco': return rettangolo(2.4, 0.4)
    case 'photobooth': return rettangolo(2.6, 0.6, 0.1)
    case 'tableau': return rettangolo(1, 0.6)
    case 'porta': return rettangolo(2.44, 0.26)
    case 'tenda': return rettangolo(l, 0.15)
    case 'arco_palloncini': return rettangolo(l, 0.5)
    case 'giardino': return rettangolo(l, l * 0.7)
    case 'vialetto': return rettangolo(l, 2)
    case 'tappeto': return rettangolo(l, 1.2)
    case 'siepe': return rettangolo(l, 0.8)
    case 'fila': return rettangolo(sedieDi(o) * 0.55, 0.55)
    // buffet, coffee, tavolo sposi
    default: return rettangolo(l, 0.8)
  }
}

/** Sagoma con le sedie attorno al tavolo. */
export function ingombro(o: Pick<Oggetto, 'tipo' | 'lunghezza' | 'sedie'>): Forma {
  const f = sagoma(o)
  if (voceCatalogo(o.tipo).categoria !== 'Tavoli' || !sedieDi(o)) return f
  if (f.tipo === 'cerchio') return cerchio(f.r + SEDIA)
  if (o.tipo === 'sposi') return { ...f, z0: f.z0 - SEDIA }
  const testate = Math.min(2, Math.max(0, sedieDi(o) - 2 * Math.max(1, Math.floor((f.x1 - f.x0) / 0.6 + 1e-6))))
  return { ...f, z0: f.z0 - SEDIA, z1: f.z1 + SEDIA, x0: f.x0 - (testate > 1 ? SEDIA : 0), x1: f.x1 + (testate > 0 ? SEDIA : 0) }
}

/** Posizione delle sedie attorno al tavolo (coordinate locali, come nella scena 3D). */
export function posizioniSedie(o: Pick<Oggetto, 'tipo' | 'lunghezza' | 'sedie'>): Punto[] {
  const n = sedieDi(o), f = sagoma(o)
  if (o.tipo === 'fila') return Array.from({ length: n }, (_, i) => [(i - (n - 1) / 2) * 0.55, 0])
  if (voceCatalogo(o.tipo).categoria !== 'Tavoli' || !n) return []
  if (f.tipo === 'cerchio') return Array.from({ length: n }, (_, i) => [Math.sin((i / n) * 2 * Math.PI) * (f.r + 0.32), Math.cos((i / n) * 2 * Math.PI) * (f.r + 0.32)])
  const l = f.x1 - f.x0, p = f.z1 - f.z0
  if (o.tipo === 'sposi') return Array.from({ length: n }, (_, i) => [-l / 2 + ((i + 0.5) * l) / n, -p / 2 - 0.3])
  const testate = Math.min(2, Math.max(0, n - 2 * Math.max(1, Math.floor(l / 0.6 + 1e-6))))
  const lati = n - testate, a = Math.ceil(lati / 2), b = Math.floor(lati / 2)
  const out: Punto[] = []
  for (const [q, z] of [[a, p / 2 + 0.3], [b, -p / 2 - 0.3]] as const) for (let i = 0; i < q; i++) out.push([-l / 2 + ((i + 0.5) * l) / q, z])
  if (testate > 0) out.push([l / 2 + 0.3, 0])
  if (testate > 1) out.push([-l / 2 - 0.3, 0])
  return out
}

/** Porta un punto locale dell'arredo sul pavimento. */
export function inSala(o: Pick<Oggetto, 'x' | 'z' | 'rot'>, [x, z]: Punto): Punto {
  const r = (o.rot * Math.PI) / 180
  return [o.x + x * Math.cos(r) - z * Math.sin(r), o.z + x * Math.sin(r) + z * Math.cos(r)]
}

const LATI_CERCHIO = 32
function poligono(o: Pick<Oggetto, 'x' | 'z' | 'rot'>, f: Forma): Punto[] {
  if (f.tipo === 'cerchio') {
    return Array.from({ length: LATI_CERCHIO }, (_, i) => [o.x + Math.cos((i / LATI_CERCHIO) * 2 * Math.PI) * f.r, o.z + Math.sin((i / LATI_CERCHIO) * 2 * Math.PI) * f.r])
  }
  return ([[f.x0, f.z0], [f.x1, f.z0], [f.x1, f.z1], [f.x0, f.z1]] as Punto[]).map((p) => inSala(o, p))
}
const raggio = (f: Forma) => (f.tipo === 'cerchio' ? f.r : Math.hypot(Math.max(-f.x0, f.x1), Math.max(-f.z0, f.z1)))

function puntoSegmento([x, z]: Punto, [a, b]: [Punto, Punto]) {
  const dx = b[0] - a[0], dz = b[1] - a[1]
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)))
  return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz)
}
const lato = (a: Punto, b: Punto, c: Punto) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
const incrocia = ([a, b]: [Punto, Punto], [c, d]: [Punto, Punto]) => lato(a, b, c) * lato(a, b, d) < 0 && lato(c, d, a) * lato(c, d, b) < 0
const segmenti = (p: Punto[]): [Punto, Punto][] => p.map((a, i) => [a, p[(i + 1) % p.length]])

interface Corpo { x: number; z: number; r: number; f: Forma; p: Punto[] }
const corpo = (o: Pick<Oggetto, 'x' | 'z' | 'rot'>, f: Forma): Corpo => ({ x: o.x, z: o.z, r: raggio(f), f, p: poligono(o, f) })

/** Distanza libera tra due ingombri in metri, 0 se si toccano o si sovrappongono. */
function distanza(a: Corpo, b: Corpo) {
  if (a.f.tipo === 'cerchio' && b.f.tipo === 'cerchio') return Math.max(0, Math.hypot(a.x - b.x, a.z - b.z) - a.r - b.r)
  if (dentroPoligono(a.p[0], b.p) || dentroPoligono(b.p[0], a.p)) return 0
  const sa = segmenti(a.p), sb = segmenti(b.p)
  let d = Infinity
  for (const s of sa) for (const t of sb) {
    if (incrocia(s, t)) return 0
    d = Math.min(d, puntoSegmento(s[0], t), puntoSegmento(t[0], s))
  }
  return d
}
export const distanzaArredi = (a: Oggetto, b: Oggetto) => distanza(corpo(a, ingombro(a)), corpo(b, ingombro(b)))

const distanzaPareti = (p: Punto[], pareti: [Punto, Punto][]) => {
  let d = Infinity
  for (const s of segmenti(p)) for (const w of pareti) {
    if (incrocia(s, w)) return 0
    d = Math.min(d, puntoSegmento(s[0], w), puntoSegmento(w[0], s))
  }
  return d
}

export const eTavolo = (o: Pick<Oggetto, 'tipo'>) => { const v = voceCatalogo(o.tipo); return v.categoria === 'Tavoli' && !!v.sedie }

/** Nome di ogni tavolo, identico a quello mostrato nella scena 3D. */
export function nomiTavoli(oggetti: Oggetto[]): Map<string, string> {
  const nomi = new Map<string, string>()
  let n = 0
  for (const o of oggetti) {
    if (!eTavolo(o)) continue
    n++
    nomi.set(o.id, o.tipo === 'sposi' ? 'Sposi' : `T${o.numero ?? n}`)
  }
  return nomi
}

// ---------------------------------------------------------------------------
// Disposizione automatica
// ---------------------------------------------------------------------------
export type TipoDisponibile = 'tondo_150' | 'tondo_180' | 'rettangolare' | 'quadrato' | 'imperiale'
export interface OpzioniDisposizione {
  ospiti: number
  tipo: TipoDisponibile
  /** Posti per tavolo (l'ultimo può averne meno) */
  posti: number
  /** Passaggio libero minimo tra le sedie di due tavoli (m) */
  passaggio: number
}
export interface EsitoDisposizione { oggetti: Oggetto[]; tavoli: number; seduti: number; mancano: number; passaggio: number }

/** Superfici su cui i tavoli possono stare: non sono ostacoli. */
const SOTTO = new Set<TipoArredo>(['giardino', 'gazebo'])
const FONDALI = new Set<TipoArredo>(['arco', 'arco_palloncini', 'photobooth'])
export const lunghezzaImperiale = (posti: number) => Math.max(1.8, Math.round(Math.ceil((posti - 2) / 2) * 0.6 * 10) / 10)

/** Tavoli che la disposizione automatica sostituisce: tutti tranne sposi, cocktail e quelli bloccati. */
export const sostituibile = (o: Oggetto) => eTavolo(o) && o.tipo !== 'sposi' && !o.bloccato

/**
 * Dispone i tavoli in file ordinate dentro la sala, evitando palco, pista, bar e gli altri arredi.
 * Prova prima passaggi larghi, poi li stringe fino al minimo chiesto: se la sala è grande
 * i tavoli respirano, se è piccola ci stanno tutti quelli possibili.
 */
export function disponiTavoli(a: Allestimento, opz: OpzioniDisposizione, nuovoId: () => string): EsitoDisposizione {
  const punti = a.pareti.punti
  if (!a.pareti.chiusa || punti.length < 3) throw new Error('Prima chiudi le pareti della sala: servono per sapere dove mettere i tavoli.')
  const tenuti = a.oggetti.filter((o) => !sostituibile(o))
  const giaSeduti = tenuti.filter(eTavolo).reduce((s, o) => s + sedieDi(o), 0)
  const daSedere = Math.max(0, Math.round(opz.ospiti) - giaSeduti)
  const max = opz.tipo === 'imperiale' ? 60 : voceCatalogo(opz.tipo).sedie!.max
  const posti = Math.max(1, Math.min(max, Math.round(opz.posti)))
  const servono = Math.ceil(daSedere / posti)
  const modello = { tipo: opz.tipo, sedie: posti, ...(opz.tipo === 'imperiale' ? { lunghezza: lunghezzaImperiale(posti) } : {}) }
  const forma = ingombro(modello)
  const pareti = segmentiPareti(a.pareti)
  const ostacoli = tenuti.filter((o) => !SOTTO.has(o.tipo)).map((o) => corpo(o, ingombro(o)))
  const xs = punti.map((p) => p[0]), zs = punti.map((p) => p[1])
  const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2
  const [fx, fz] = forma.tipo === 'cerchio' ? [2 * forma.r, 2 * forma.r] : [forma.x1 - forma.x0, forma.z1 - forma.z0]

  const griglia = (passaggio: number, rot: number, sx: number, sz: number): Punto[] => {
    const [l, p] = rot ? [fz, fx] : [fx, fz]
    const px = l + passaggio, pz = p + passaggio
    const out: Punto[] = []
    const nx = Math.ceil((x1 - x0) / px) + 1, nz = Math.ceil((z1 - z0) / pz) + 1
    for (let i = -nz; i <= nz; i++) for (let k = -nx; k <= nx; k++) {
      const x = cx + (k + sx) * px, z = cz + (i + sz) * pz
      if (x < x0 || x > x1 || z < z0 || z > z1 || !dentroPoligono([x, z], punti)) continue
      const c = corpo({ x, z, rot }, forma)
      // Dietro le sedie, contro il muro, basta metà passaggio
      if (distanzaPareti(c.p, pareti) < passaggio / 2 - 1e-6) continue
      if (ostacoli.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + c.r + passaggio && distanza(o, c) < passaggio - 1e-6)) continue
      out.push([x, z])
    }
    return out
  }

  let migliore: { punti: Punto[]; rot: number; passaggio: number } = { punti: [], rot: 0, passaggio: opz.passaggio }
  if (servono > 0) {
    const larghi = [1.8, 1.5, 1.2, 1, 0.8, 0.6].filter((p) => p > opz.passaggio + 0.01)
    const rotazioni = opz.tipo === 'tondo_150' || opz.tipo === 'tondo_180' || opz.tipo === 'quadrato' ? [0] : [0, 90]
    ricerca: for (const passaggio of [...larghi, opz.passaggio]) {
      for (const rot of rotazioni) for (const sx of [0, 0.5]) for (const sz of [0, 0.5, 0.25, 0.75]) {
        const p = griglia(passaggio, rot, sx, sz)
        if (p.length > migliore.punti.length || (p.length >= servono && migliore.punti.length < servono)) migliore = { punti: p, rot, passaggio }
      }
      if (migliore.punti.length >= servono) break ricerca
    }
  }

  // Se avanzano posti si tengono i tavoli più vicini al punto che tutti guardano
  const fuoco = tenuti.find((o) => o.tipo === 'sposi') ?? tenuti.find((o) => o.tipo === 'palco' || o.tipo === 'palco_americana' || o.tipo === 'pista')
  const [ox, oz] = fuoco ? [fuoco.x, fuoco.z] : baricentro(punti)
  const scelti = [...migliore.punti]
    .sort((p, q) => Math.round((Math.hypot(p[0] - ox, p[1] - oz) - Math.hypot(q[0] - ox, q[1] - oz)) * 100) || p[0] - q[0])
    .slice(0, servono)
    .sort((p, q) => Math.round((p[1] - q[1]) * 100) || p[0] - q[0])

  const seduti = Math.min(daSedere, scelti.length * posti)
  const base = scelti.length ? Math.floor(seduti / scelti.length) : 0
  const resto = scelti.length ? seduti % scelti.length : 0
  const usati = new Set(tenuti.map((o) => o.numero))
  let numero = 0
  const nuovi = scelti.map(([x, z], i): Oggetto => {
    do numero++; while (usati.has(numero))
    return { id: nuovoId(), tipo: opz.tipo, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, rot: migliore.rot, sedie: base + (i < resto ? 1 : 0), numero, ...(modello.lunghezza ? { lunghezza: modello.lunghezza } : {}) }
  })
  return { oggetti: [...tenuti, ...nuovi], tavoli: nuovi.length, seduti: giaSeduti + seduti, mancano: daSedere - seduti, passaggio: migliore.passaggio }
}

// ---------------------------------------------------------------------------
// Controlli
// ---------------------------------------------------------------------------
export interface Controllo { livello: 'errore' | 'attenzione' | 'ok'; testo: string; ids: string[] }
/** Sotto questa misura tra le sedie di due tavoli chi serve non passa con un vassoio (m) */
export const PASSAGGIO_STRETTO = 0.45

export function controllaSala(a: Allestimento, ospiti: number | null): Controllo[] {
  const out: Controllo[] = []
  const tavoli = a.oggetti.filter(eTavolo)
  const nomi = nomiTavoli(a.oggetti)
  const cm = (d: number) => `${Math.round(d * 100)} cm`
  const seduti = a.oggetti.reduce((s, o) => s + (eTavolo(o) ? sedieDi(o) : o.tipo === 'sedia' ? 1 : 0), 0)
  if (ospiti && tavoli.length) {
    const platea = a.oggetti.reduce((s, o) => s + (o.tipo === 'fila' ? sedieDi(o) : 0), 0)
    if (seduti < ospiti && platea >= ospiti) out.push({ livello: 'attenzione', testo: `A tavola ${seduti} ospiti su ${ospiti}; in platea ${platea} posti`, ids: [] })
    else if (seduti < ospiti) out.push({ livello: 'errore', testo: `Mancano ${ospiti - seduti} coperti: ${seduti} su ${ospiti} ospiti`, ids: [] })
    else out.push({ livello: 'ok', testo: seduti === ospiti ? `Tutti seduti: ${seduti} coperti` : `Tutti seduti: ${seduti} coperti per ${ospiti} ospiti`, ids: [] })
  }
  const corpi = new Map(a.oggetti.map((o) => [o.id, corpo(o, ingombro(o))]))
  const pareti = segmentiPareti(a.pareti)
  for (const t of tavoli) {
    const c = corpi.get(t.id)!
    if (pareti.length && distanzaPareti(c.p, pareti) === 0) out.push({ livello: 'errore', testo: `${nomi.get(t.id)} esce dalla parete`, ids: [t.id] })
  }
  tavoli.forEach((t, i) => {
    const c = corpi.get(t.id)!
    for (const u of tavoli.slice(i + 1)) {
      const k = corpi.get(u.id)!
      if (Math.hypot(c.x - k.x, c.z - k.z) > c.r + k.r + PASSAGGIO_STRETTO) continue
      const d = distanza(c, k)
      if (d < 0.02) out.push({ livello: 'errore', testo: `${nomi.get(t.id)} e ${nomi.get(u.id)} si toccano`, ids: [t.id, u.id] })
      else if (d < PASSAGGIO_STRETTO - 0.005) out.push({ livello: 'attenzione', testo: `Tra ${nomi.get(t.id)} e ${nomi.get(u.id)} restano ${cm(d)}`, ids: [t.id, u.id] })
    }
    for (const o of a.oggetti) {
      const cat = voceCatalogo(o.tipo).categoria
      if (eTavolo(o) || SOTTO.has(o.tipo) || o.tipo === 'vialetto' || o.tipo === 'tappeto' || cat === 'Sedute') continue
      // Arco e parete fiorita stanno apposta dietro agli sposi
      if (t.tipo === 'sposi' && FONDALI.has(o.tipo)) continue
      const k = corpi.get(o.id)!
      if (Math.hypot(c.x - k.x, c.z - k.z) <= c.r + k.r && distanza(c, k) < 0.02) out.push({ livello: 'errore', testo: `${nomi.get(t.id)} tocca ${voceCatalogo(o.tipo).nome.toLowerCase()}`, ids: [t.id, o.id] })
    }
  })
  const perNome = new Map<string, string[]>()
  for (const [id, n] of nomi) if (n !== 'Sposi') perNome.set(n, [...(perNome.get(n) ?? []), id])
  for (const [n, ids] of perNome) if (ids.length > 1) out.push({ livello: 'attenzione', testo: `Il numero ${n} è usato da ${ids.length} tavoli`, ids })
  const peso = { errore: 0, attenzione: 1, ok: 2 }
  // Lo stesso avviso ripetuto (un tavolo contro più file) si legge una volta sola
  const unici = new Map<string, Controllo>()
  for (const c of out) {
    const u = unici.get(c.testo)
    if (u) u.ids = [...new Set([...u.ids, ...c.ids])]
    else unici.set(c.testo, c)
  }
  return [...unici.values()].sort((x, y) => peso[x.livello] - peso[y.livello])
}

/** Posti a tavola massimi ragionevoli per la tavolata, usati dal modulo. */
export const postiMassimi = (tipo: TipoDisponibile) => (tipo === 'imperiale' ? Math.min(60, sedieMaxImperiale(17.4)) : voceCatalogo(tipo).sedie!.max)

// ---------------------------------------------------------------------------
// Quote
// ---------------------------------------------------------------------------
export interface Quota { a: Punto; b: Punto; n: Punto; misura: number; angolo: number }

/** Linee di quota parallele ai muri, spostate all'esterno di "scarto" metri. */
export function quoteEsterne(a: Allestimento, scarto: number): Quota[] {
  const punti = a.pareti.punti
  const chiusa = a.pareti.chiusa && punti.length > 2
  return segmentiPareti(a.pareti).filter(([p, q]) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.05).map(([p, q]) => {
    const misura = Math.hypot(q[0] - p[0], q[1] - p[1])
    let n: Punto = [(q[1] - p[1]) / misura, -(q[0] - p[0]) / misura]
    const m: Punto = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    if (chiusa && dentroPoligono([m[0] + n[0] * 0.05, m[1] + n[1] * 0.05], punti)) n = [-n[0], -n[1]]
    let angolo = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI
    if (angolo > 90.01) angolo -= 180
    if (angolo <= -89.99) angolo += 180
    if (Math.abs(angolo - 90) < 0.02) angolo = -90
    const sposta = (k: Punto): Punto => [k[0] + n[0] * scarto, k[1] + n[1] * scarto]
    return { a: sposta(p), b: sposta(q), n, misura, angolo }
  })
}

/** Dal bordo dell'arredo (sedie comprese) al muro più vicino in ognuna delle quattro direzioni. */
export function distanzeDaiMuri(a: Allestimento, o: Oggetto): { da: Punto; a: Punto; misura: number }[] {
  const pareti = segmentiPareti(a.pareti)
  const p = poligono(o, ingombro(o))
  const xs = p.map((k) => k[0]), zs = p.map((k) => k[1])
  const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2
  const out: { da: Punto; a: Punto; misura: number }[] = []
  for (const [da, d] of [[[x0, cz], [-1, 0]], [[x1, cz], [1, 0]], [[cx, z0], [0, -1]], [[cx, z1], [0, 1]]] as [Punto, Punto][]) {
    let t = Infinity
    for (const [p1, p2] of pareti) {
      const ex = p2[0] - p1[0], ez = p2[1] - p1[1]
      const den = d[0] * ez - d[1] * ex
      if (Math.abs(den) < 1e-9) continue
      const k = ((p1[0] - da[0]) * ez - (p1[1] - da[1]) * ex) / den
      const s = ((p1[0] - da[0]) * d[1] - (p1[1] - da[1]) * d[0]) / den
      if (k > 0 && s >= 0 && s <= 1) t = Math.min(t, k)
    }
    if (Number.isFinite(t)) out.push({ da, a: [da[0] + d[0] * t, da[1] + d[1] * t], misura: t })
  }
  return out
}
