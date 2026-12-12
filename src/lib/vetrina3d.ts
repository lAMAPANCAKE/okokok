// Sala di vetrina in 3D (login e Home): tavoli rotondi apparecchiati, tavolo imperiale,
// lanterne e piante, costruiti con gli stessi arredi dell'editor.
// Il passaggio Pranzo ⇄ Cena fa affondare la sala nella nebbia, cambia la luce mentre
// è nascosta e la fa riemergere. Tutto è guidato da un solo orologio (requestAnimationFrame).
// Il disegno si ferma quando la scena non è visibile; con "meno movimento" resta immobile.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Oggetto, TipoArredo } from './allestimento'
import { creaMateriali, partiArredo, type Materiale } from './scena3d'

export type Luce = 'pranzo' | 'cena'

export interface OpzioniVetrina {
  luce: Luce
  /** Versione leggera per la Home: meno pixel, 30 fotogrammi al secondo, niente parallasse. */
  compatta?: boolean
  /** Avanzamento dei colori: 0 = pranzo, 1 = cena (per le variabili CSS della pagina). */
  suColore?: (k: number) => void
}

const DURATA_CAMBIO = 2.6 // secondi: discesa, cambio al punto più basso, risalita
const PROFONDITA = 1.7 // metri di discesa nella nebbia

// Disposizione: cinque tondi da 10, un imperiale in fondo, lanterne e piante ai lati
const DISPOSIZIONE: { tipo: TipoArredo; x: number; z: number; rot?: number; sedie?: number; lunghezza?: number }[] = [
  { tipo: 'tondo_180', x: -3.4, z: 0.2, sedie: 10 },
  { tipo: 'tondo_180', x: 0, z: 1.1, sedie: 10 },
  { tipo: 'tondo_180', x: 3.4, z: 0.2, sedie: 10 },
  { tipo: 'tondo_180', x: -1.8, z: 4.3, sedie: 10 },
  { tipo: 'tondo_180', x: 1.8, z: 4.3, sedie: 10 },
  { tipo: 'imperiale', x: 0, z: -3.6, sedie: 16, lunghezza: 6 },
  { tipo: 'lanterna', x: -1.7, z: -1.4 },
  { tipo: 'lanterna', x: 1.7, z: -1.4 },
  { tipo: 'lanterna', x: 0, z: 2.9 },
  { tipo: 'pianta', x: -5.6, z: -3.4 },
  { tipo: 'pianta', x: 5.6, z: -3.4 },
]

// Le luci delle candele stanno sui tavoli rotondi
const CANDELE = DISPOSIZIONE.filter((d) => d.tipo === 'tondo_180').map((d) => new THREE.Vector3(d.x, 1.15, d.z))

const COLORI = {
  pranzo: { cielo: new THREE.Color('#efe6da'), pavimento: new THREE.Color('#c9b49a'), emisfero: new THREE.Color('#fff6ea'), terra: new THREE.Color('#b7a48c'), sole: new THREE.Color('#fff1dc') },
  cena: { cielo: new THREE.Color('#1c1311'), pavimento: new THREE.Color('#3a2a22'), emisfero: new THREE.Color('#5e3a3f'), terra: new THREE.Color('#1a1110'), sole: new THREE.Color('#ffb877') },
}

const liscio = (t: number) => t * t * (3 - 2 * t)
const menoMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Texture di nebbia: macchie morbide sovrapposte, ripetibili. */
function textureNebbia() {
  const dim = 256
  const c = document.createElement('canvas')
  c.width = c.height = dim
  const x = c.getContext('2d')!
  x.clearRect(0, 0, dim, dim)
  let seme = 7
  const caso = () => ((seme = (seme * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 70; i++) {
    const px = caso() * dim, py = caso() * dim, r = 30 + caso() * 70
    for (const [ox, oy] of [[0, 0], [dim, 0], [-dim, 0], [0, dim], [0, -dim]]) {
      const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, r)
      g.addColorStop(0, 'rgba(255,255,255,0.22)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      x.fillStyle = g
      x.fillRect(px + ox - r, py + oy - r, r * 2, r * 2)
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(12, 12)
  return t
}

/** Unisce tutte le parti degli arredi per materiale: poche chiamate di disegno anche sul telefono. */
function costruisciSala(materiali: Record<Materiale, THREE.MeshStandardMaterial>) {
  const perMateriale = new Map<Materiale, THREE.BufferGeometry[]>()
  DISPOSIZIONE.forEach((d, i) => {
    const o: Oggetto = { id: `v${i}`, tipo: d.tipo, x: d.x, z: d.z, rot: d.rot ?? 0, sedie: d.sedie, lunghezza: d.lunghezza }
    const matrice = new THREE.Matrix4().compose(new THREE.Vector3(d.x, 0, d.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, THREE.MathUtils.degToRad(-o.rot), 0)), new THREE.Vector3(1, 1, 1))
    for (const [g, m, livello] of partiArredo(o)) {
      // Delle sedie basta la versione leggera: la camera resta lontana
      if (livello === 'vicino') { g.dispose(); continue }
      const n = g.index ? g.toNonIndexed() : g
      if (n !== g) g.dispose()
      if (!n.getAttribute('uv')) n.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n.getAttribute('position').count * 2), 2))
      for (const nome of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(nome)) n.deleteAttribute(nome)
      n.applyMatrix4(matrice)
      const lista = perMateriale.get(m) ?? []
      lista.push(n)
      perMateriale.set(m, lista)
    }
  })
  const gruppo = new THREE.Group()
  for (const [m, lista] of perMateriale) {
    const g = mergeGeometries(lista)
    lista.forEach((x) => x.dispose())
    if (g) gruppo.add(new THREE.Mesh(g, materiali[m]))
  }
  return gruppo
}

export class SalaVetrina {
  private renderer: THREE.WebGLRenderer
  private scena = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80)
  private materiali = creaMateriali()
  private sala: THREE.Group
  private pavimento: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>
  private emisfero = new THREE.HemisphereLight()
  private sole = new THREE.DirectionalLight()
  private candele: THREE.PointLight[] = []
  private veli: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = []
  private nebbia = new THREE.FogExp2(0xffffff, 0.03)
  private osservatore: IntersectionObserver
  private ridimensiona: ResizeObserver
  private visibile = true
  private fotogramma = 0
  private ultimo = 0
  private inizio = performance.now()
  private cambio: { da: number; a: number; t0: number } | null = null
  private k: number
  private puntatore = new THREE.Vector2()
  private puntatoreLiscio = new THREE.Vector2()
  private fermo = menoMovimento()

  private canvas: HTMLCanvasElement
  private opzioni: OpzioniVetrina

  constructor(canvas: HTMLCanvasElement, opzioni: OpzioniVetrina) {
    this.canvas = canvas
    this.opzioni = opzioni
    this.k = opzioni.luce === 'cena' ? 1 : 0
    const compatta = !!opzioni.compatta
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !compatta, alpha: false, powerPreference: compatta ? 'low-power' : 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, compatta ? 1 : 1.5))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping

    this.scena.fog = this.nebbia
    this.sala = costruisciSala(this.materiali)
    this.pavimento = new THREE.Mesh(new THREE.PlaneGeometry(220, 220).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.05 }))
    this.pavimento.position.y = -0.01
    this.sala.add(this.pavimento)
    this.scena.add(this.sala, this.emisfero, this.sole)
    this.sole.position.set(-6, 9, 5)

    for (const p of CANDELE) {
      const l = new THREE.PointLight('#ffad5c', 0, 5.5, 1.6)
      l.position.copy(p)
      this.candele.push(l)
      this.sala.add(l)
    }

    // Veli di nebbia a filo del pavimento: salgono durante il cambio
    const tex = textureNebbia()
    for (let i = 0; i < 3; i++) {
      const v = new THREE.Mesh(
        new THREE.PlaneGeometry(160, 160).rotateX(-Math.PI / 2),
        // Con la nebbia attiva i bordi lontani dei veli spariscono nel colore del cielo
        new THREE.MeshBasicMaterial({ map: i ? tex.clone() : tex, transparent: true, depthWrite: false, opacity: 0.5 }),
      )
      v.renderOrder = 2 + i
      this.veli.push(v)
      this.scena.add(v)
    }

    if (!compatta && !this.fermo) window.addEventListener('pointermove', this.muovi, { passive: true })
    document.addEventListener('visibilitychange', this.avvia)
    this.osservatore = new IntersectionObserver(([e]) => { this.visibile = e.isIntersecting; this.avvia() })
    this.osservatore.observe(canvas)
    this.ridimensiona = new ResizeObserver(() => this.adatta())
    this.ridimensiona.observe(canvas)
    this.adatta()
    this.applicaColori(this.k)
    opzioni.suColore?.(this.k)
    this.disegna(performance.now())
  }

  /** Pranzo ⇄ Cena: la sala affonda nella nebbia e riemerge con l'altra luce. */
  cambiaLuce(luce: Luce) {
    const a = luce === 'cena' ? 1 : 0
    if (this.cambio?.a === a || (!this.cambio && this.k === a)) return
    if (this.fermo) {
      this.k = a
      this.applicaColori(a)
      this.opzioni.suColore?.(a)
      this.disegnaUnaVolta()
      return
    }
    this.cambio = { da: this.k, a, t0: performance.now() }
    this.avvia()
  }

  dispose() {
    cancelAnimationFrame(this.fotogramma)
    window.removeEventListener('pointermove', this.muovi)
    document.removeEventListener('visibilitychange', this.avvia)
    this.osservatore.disconnect()
    this.ridimensiona.disconnect()
    this.scena.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose() })
    Object.values(this.materiali).forEach((m) => { m.map?.dispose(); m.dispose() })
    this.pavimento.material.dispose()
    this.veli.forEach((v) => { v.material.map?.dispose(); v.material.dispose() })
    this.renderer.dispose()
  }

  private muovi = (e: PointerEvent) => {
    this.puntatore.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
  }

  private avvia = () => {
    cancelAnimationFrame(this.fotogramma)
    if (this.attivo()) this.fotogramma = requestAnimationFrame(this.disegna)
  }

  private attivo() {
    return this.visibile && document.visibilityState === 'visible' && (!this.fermo || !!this.cambio)
  }

  private adatta() {
    const { clientWidth: l, clientHeight: h } = this.canvas
    if (!l || !h) return
    this.renderer.setSize(l, h, false)
    this.camera.aspect = l / h
    // Sul telefono (verticale) la camera si allontana per far stare la sala
    const verticale = l / h < 0.8
    this.camera.fov = verticale ? 50 : 38
    // In verticale la sala sale verso il centro, nello spazio tra titolo e modulo
    if (this.opzioni.compatta) {
      // Banda della Home: inquadratura più stretta e sala spostata a destra, il saluto resta a sinistra
      this.camera.fov = 30
      this.camera.setViewOffset(l, h, -l * 0.2, h * 0.06, l, h)
    } else if (verticale) this.camera.setViewOffset(l, h, 0, h * 0.2, l, h)
    else this.camera.clearViewOffset()
    this.camera.updateProjectionMatrix()
    if (this.fermo) this.disegnaUnaVolta()
  }

  private disegnaUnaVolta() {
    this.aggiornaCamera(0)
    this.renderer.render(this.scena, this.camera)
  }

  private applicaColori(k: number) {
    const { pranzo: p, cena: c } = COLORI
    const cielo = p.cielo.clone().lerp(c.cielo, k)
    this.scena.background = cielo
    this.nebbia.color.copy(cielo)
    this.pavimento.material.color.copy(p.pavimento).lerp(c.pavimento, k)
    this.emisfero.color.copy(p.emisfero).lerp(c.emisfero, k)
    this.emisfero.groundColor.copy(p.terra).lerp(c.terra, k)
    this.emisfero.intensity = THREE.MathUtils.lerp(1.15, 0.5, k)
    this.sole.color.copy(p.sole).lerp(c.sole, k)
    this.sole.intensity = THREE.MathUtils.lerp(2.1, 0.2, k)
    this.candele.forEach((l) => (l.intensity = THREE.MathUtils.lerp(0, 9, k)))
    this.materiali.candela.emissiveIntensity = THREE.MathUtils.lerp(0.4, 2.2, k)
    this.renderer.toneMappingExposure = THREE.MathUtils.lerp(0.92, 1.1, k)
    this.veli.forEach((v) => v.material.color.copy(cielo).lerp(new THREE.Color('#ffffff'), 0.35 - k * 0.2))
  }

  private aggiornaCamera(tempo: number) {
    const giro = this.fermo ? 0.6 : 0.6 + tempo * 0.035
    const r = this.opzioni.compatta ? 12 : this.camera.aspect < 0.8 ? 13.5 : 11
    this.puntatoreLiscio.lerp(this.puntatore, 0.04)
    const altezza = this.opzioni.compatta ? 5.2 : 4.2
    this.camera.position.set(Math.sin(giro) * r + this.puntatoreLiscio.x * 0.6, altezza - this.puntatoreLiscio.y * 0.35, Math.cos(giro) * r)
    this.camera.lookAt(0, 0.4, 0.4)
  }

  private disegna = (ora: number) => {
    this.fotogramma = 0
    // Versione compatta: 30 fotogrammi al secondo bastano e il telefono ringrazia
    if (this.opzioni.compatta && ora - this.ultimo < 32 && this.ultimo) {
      if (this.attivo()) this.fotogramma = requestAnimationFrame(this.disegna)
      return
    }
    this.ultimo = ora
    const tempo = (ora - this.inizio) / 1000

    // Un solo orologio: affondo, colore e nebbia dipendono dal tempo passato dal tocco
    let affondo = 0
    if (this.cambio) {
      const t = Math.min((ora - this.cambio.t0) / 1000 / DURATA_CAMBIO, 1)
      affondo = Math.sin(Math.PI * t) // 0 → 1 (punto più basso a metà) → 0
      this.k = THREE.MathUtils.lerp(this.cambio.da, this.cambio.a, liscio(Math.min(Math.max((t - 0.35) / 0.3, 0), 1)))
      this.applicaColori(this.k)
      this.opzioni.suColore?.(this.k)
      if (t >= 1) this.cambio = null
    }
    this.sala.position.y = -PROFONDITA * liscio(affondo)
    this.nebbia.density = 0.022 + affondo * 0.12
    this.veli.forEach((v, i) => {
      v.position.y = 0.15 + i * 0.35 + affondo * (0.6 + i * 0.5)
      v.material.opacity = 0.32 + affondo * 0.5 - i * 0.06
      const m = v.material.map!
      m.offset.set(tempo * (0.006 + i * 0.004), tempo * (0.004 - i * 0.003))
    })
    this.aggiornaCamera(tempo)
    this.renderer.render(this.scena, this.camera)
    if (this.attivo()) this.fotogramma = requestAnimationFrame(this.disegna)
  }
}
