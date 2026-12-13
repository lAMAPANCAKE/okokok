// Presentazione dell'allestimento al cliente: inquadrature pronte ricavate dalla sala e livelli
// (tavoli, palco, schermi…) da accendere e spegnere. Unità in metri, come l'allestimento.
import { estensione, postiOggetto, voceCatalogo, type Allestimento, type Oggetto, type TipoArredo } from './allestimento'

type V3 = [number, number, number]

export interface VistaPresentazione {
  id: string
  nome: string
  posizione: V3
  obiettivo: V3
}

export type IdLivello = 'tavoli' | 'cocktail' | 'palco' | 'schermi' | 'servizio' | 'cerimonia' | 'decoro' | 'esterno'

export interface Livello {
  id: IdLivello
  nome: string
  colore: string
}

export const LIVELLI: Livello[] = [
  { id: 'tavoli', nome: 'Tavoli e sedute', colore: '#d9c29c' },
  { id: 'palco', nome: 'Palco e spettacolo', colore: '#d4202f' },
  { id: 'schermi', nome: 'Schermi e regia', colore: '#9aa0a6' },
  { id: 'cocktail', nome: 'Tavoli alti', colore: '#f2a654' },
  { id: 'servizio', nome: 'Bar e servizio', colore: '#c07a3a' },
  { id: 'cerimonia', nome: 'Cerimonia', colore: '#e8a3b5' },
  { id: 'decoro', nome: 'Decoro e struttura', colore: '#6fb7ff' },
  { id: 'esterno', nome: 'Esterno', colore: '#3f7a3a' },
]

const REGIA: TipoArredo[] = ['dj', 'schermo', 'leggio', 'rollup']

export function livelloDi(o: Pick<Oggetto, 'tipo'>): IdLivello {
  if (o.tipo === 'cocktail') return 'cocktail'
  if (REGIA.includes(o.tipo)) return 'schermi'
  switch (voceCatalogo(o.tipo).categoria) {
    case 'Tavoli':
    case 'Sedute':
      return 'tavoli'
    case 'Intrattenimento':
      return o.tipo === 'photobooth' ? 'decoro' : 'palco'
    case 'Aziendale':
      return 'schermi'
    case 'Servizio':
      return 'servizio'
    case 'Cerimonia':
      return 'cerimonia'
    case 'Esterno':
      return 'esterno'
    default:
      return 'decoro'
  }
}

/** Livelli presenti nell'allestimento, con un riassunto di cosa contengono. */
export function livelliPresenti(a: Allestimento): (Livello & { riassunto: string })[] {
  const gruppi = new Map<IdLivello, Oggetto[]>()
  for (const o of a.oggetti) {
    const id = livelloDi(o)
    gruppi.set(id, [...(gruppi.get(id) ?? []), o])
  }
  return LIVELLI.filter((l) => gruppi.has(l.id)).map((l) => {
    const og = gruppi.get(l.id)!
    let riassunto: string
    if (l.id === 'tavoli') {
      const tavoli = og.filter((o) => voceCatalogo(o.tipo).categoria === 'Tavoli').length
      const posti = og.reduce((s, o) => s + postiOggetto(o), 0)
      riassunto = `${tavoli} tavoli · ${posti} posti`
    } else {
      // Conteggio per tipo, i più numerosi prima: "2 schermi · 1 consolle"
      const n = new Map<string, number>()
      for (const o of og) n.set(o.tipo, (n.get(o.tipo) ?? 0) + 1)
      riassunto = [...n].sort((x, y) => y[1] - x[1]).slice(0, 2).map(([t, k]) => `${k} ${nomeBreve(t as TipoArredo, k)}`).join(' · ')
    }
    return { ...l, riassunto }
  })
}

function nomeBreve(tipo: TipoArredo, n: number) {
  const nomi: Partial<Record<TipoArredo, [string, string]>> = {
    cocktail: ['tavolo alto', 'tavoli alti'], schermo: ['schermo', 'schermi'], dj: ['regia', 'regie'], palco: ['palco', 'palchi'],
    palco_americana: ['palco', 'palchi'], bar: ['bancone', 'banconi'], buffet: ['buffet', 'buffet'], colonna: ['pilastro', 'pilastri'],
    pianta: ['pianta', 'piante'], tenda: ['tenda', 'tende'], guardaroba: ['guardaroba', 'guardaroba'], sbarazzo: ['sbarazzo', 'sbarazzi'], photobooth: ['photo booth', 'photo booth'], cassa: ['cassa', 'casse'], pista: ['pista', 'piste'],
  }
  const nome = nomi[tipo] ?? [voceCatalogo(tipo).nome.toLowerCase(), voceCatalogo(tipo).nome.toLowerCase()]
  return n === 1 ? nome[0] : nome[1]
}

const PALCHI: TipoArredo[] = ['palco_americana', 'palco', 'pista']
const dist = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z)

/** Punto a `d` metri da `da` verso `verso` (o oltre, con d negativo). */
function lungo(da: { x: number; z: number }, verso: { x: number; z: number }, d: number) {
  const l = dist(da, verso) || 1
  return { x: da.x + ((verso.x - da.x) / l) * d, z: da.z + ((verso.z - da.z) / l) * d }
}

/**
 * Inquadrature pronte per la sala: panoramica, pianta e, se ci sono, le viste dal palco,
 * verso il palco, tra i tavoli, verso lo schermo, dalla regia e dal bar.
 */
export function vistePresentazione(a: Allestimento): VistaPresentazione[] {
  const [x0, z0, x1, z1] = estensione(a)
  const lato = Math.max(x1 - x0, z1 - z0, 6)
  const tavoli = a.oggetti.filter((o) => voceCatalogo(o.tipo).categoria === 'Tavoli' && o.tipo !== 'cocktail')
  const palco = a.oggetti.find((o) => PALCHI.includes(o.tipo))
  // Il cuore della sala: il baricentro dei tavoli, altrimenti il centro dell'ingombro
  const cuore = tavoli.length
    ? { x: tavoli.reduce((s, o) => s + o.x, 0) / tavoli.length, z: tavoli.reduce((s, o) => s + o.z, 0) / tavoli.length }
    : { x: (x0 + x1) / 2, z: (z0 + z1) / 2 }
  const fuoco = palco ?? cuore
  const viste: VistaPresentazione[] = []
  const aggiungi = (id: string, nome: string, p: { x: number; z: number }, y: number, t: { x: number; z: number }, ty: number) =>
    viste.push({ id, nome, posizione: [p.x, y, p.z], obiettivo: [t.x, ty, t.z] })

  // Dall'alto, di tre quarti, sul cuore della sala; poi la pianta
  const raggio = tavoli.length ? Math.max(...tavoli.map((o) => dist(o, cuore))) + 4 : lato / 2
  aggiungi('panoramica', 'Panoramica', { x: cuore.x - raggio * 0.9, z: cuore.z + raggio * 1.5 }, raggio * 1.15, cuore, 0)
  aggiungi('pianta', 'Pianta', { x: (x0 + x1) / 2, z: (z0 + z1) / 2 + 0.01 }, lato * 1.15, { x: (x0 + x1) / 2, z: (z0 + z1) / 2 }, 0)

  const schermi = a.oggetti.filter((o) => o.tipo === 'schermo')
  if (palco) {
    const quota = palco.tipo === 'pista' ? 1.6 : 2.2
    // Dal palco verso il pubblico: verso lo schermo se c'è, altrimenti verso il tavolo più lontano
    const lontano = tavoli.length ? tavoli.reduce((m, o) => (dist(o, palco) > dist(m, palco) ? o : m)) : cuore
    const verso = schermi[0] ?? (dist(cuore, palco) > 3 ? cuore : lontano)
    aggiungi('dal_palco', 'Dal palco', lungo(palco, verso, -0.6), quota, verso, schermi[0] ? 2.5 : 1)
    // Se ci sono tavoli anche dall'altra parte (palco al centro), la vista opposta
    const opposti = tavoli.filter((o) => (o.x - palco.x) * (verso.x - palco.x) + (o.z - palco.z) * (verso.z - palco.z) < 0)
    if (opposti.length > 2) {
      const dietro = schermi[1] ?? lungo(palco, verso, -10)
      aggiungi('dal_palco_dietro', 'Dal palco, dietro', lungo(palco, dietro, -0.6), quota, dietro, schermi[1] ? 2.5 : 1)
    }
    if (tavoli.length) aggiungi('verso_palco', 'Verso il palco', lungo(lontano, palco, -1.4), 1.6, palco, 1.2)
  }

  if (tavoli.length >= 2) {
    // A metà tra un tavolo di mezzo e il suo vicino più prossimo, ad altezza d'occhi
    const ordinati = [...tavoli].sort((p, q) => dist(p, fuoco) - dist(q, fuoco))
    const t = ordinati[Math.floor(ordinati.length * 0.7)]
    const vicino = tavoli.filter((o) => o !== t).reduce((m, o) => (dist(o, t) < dist(m, t) ? o : m))
    const mezzo = { x: (t.x + vicino.x) / 2, z: (t.z + vicino.z) / 2 }
    aggiungi('tra_tavoli', 'Tra i tavoli', lungo(mezzo, fuoco, -1.2), 1.7, fuoco, 1.4)
  }

  if (schermi.length) {
    // Davanti allo schermo, in fondo alla platea, con lo schermo che riempie il centro
    const s = schermi[0]
    const r = (s.rot * Math.PI) / 180
    const fronte = { x: s.x - Math.sin(r) * 18, z: s.z + Math.cos(r) * 18 }
    const h = ((s.lunghezza ?? 3) * 9) / 16
    aggiungi('schermo', 'Verso lo schermo', fronte, 1.8, s, 0.9 + h / 2)
  }

  const regia = a.oggetti.find((o) => o.tipo === 'dj')
  if (regia && palco && dist(regia, palco) > 4) aggiungi('regia', 'Dalla regia', lungo(regia, palco, -0.8), 3, palco, 1.2)

  const bar = a.oggetti.find((o) => o.tipo === 'bar') ?? a.oggetti.find((o) => o.tipo === 'buffet')
  if (bar) aggiungi('bar', bar.tipo === 'bar' ? 'Dal bar' : 'Dal buffet', lungo(bar, cuore, 1.4), 1.7, cuore, 1)

  return viste
}
