import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { SEDIE, TOVAGLIE, estensione, postiOggetto, segmentiPareti, voceCatalogo, type Allestimento, type Oggetto, type Punto } from '../lib/allestimento'
import { distanzeDaiMuri, eTavolo, nomiTavoli, posizioniSedie, quoteEsterne, sagoma } from '../lib/pianta'

const PASSO = 0.25
/** Superfici disegnate sotto agli altri arredi */
const A_TERRA = new Set<Oggetto['tipo']>(['giardino', 'vialetto', 'gazebo', 'tappeto', 'pista'])
const COLORI: Partial<Record<Oggetto['tipo'], string>> = {
  giardino: '#dcebd3', vialetto: '#e7e0d3', gazebo: '#f8f8f6', tappeto: '#f3efe8', pista: '#e2e3e8',
  siepe: '#a9c79c', albero: '#bcd8ae', pianta: '#bcd8ae', palco: '#cfd2d8', palco_americana: '#cfd2d8',
}
const metri = (n: number) => `${n.toFixed(2).replace('.', ',')} m`

interface Riquadro { x: number; z: number; l: number; p: number }

/**
 * Pianta tecnica in scala: pareti quotate, tavoli numerati con le sedie, distanze dell'arredo
 * scelto dai muri. Si trascina, si zooma con due dita o la rotella, e si muove con le frecce.
 */
export default function Pianta2D({ allestimento: a, selezionato, problemi, aggancio, numeri, urlPlanimetria, inquadra, onSeleziona, onSposta }: {
  allestimento: Allestimento
  selezionato: string | null
  /** Arredi segnalati dai controlli */
  problemi: Set<string>
  aggancio: boolean
  numeri: boolean
  urlPlanimetria?: string
  /** Cambia valore per riportare tutta la sala nel riquadro */
  inquadra: number
  onSeleziona: (id: string | null) => void
  onSposta: (id: string, x: number, z: number) => void
}) {
  const svg = useRef<SVGSVGElement>(null)
  const [dim, setDim] = useState({ w: 0, h: 0 })
  const [vista, setVista] = useState<Riquadro | null>(null)
  const [mosso, setMosso] = useState<{ id: string; x: number; z: number } | null>(null)
  const [proporzione, setProporzione] = useState(0)
  const dita = useRef(new Map<number, { x: number; y: number }>())
  const gesto = useRef<{ id: string | null; dx: number; dz: number; x0: number; y0: number; spostato: boolean } | null>(null)

  useEffect(() => {
    const el = svg.current!
    const o = new ResizeObserver(() => setDim({ w: el.clientWidth, h: el.clientHeight }))
    o.observe(el)
    return () => o.disconnect()
  }, [])

  // Le proporzioni della planimetria caricata servono per disegnarla in scala
  useEffect(() => {
    setProporzione(0)
    if (!urlPlanimetria) return
    const img = new Image()
    img.onload = () => setProporzione(img.height / img.width)
    img.src = urlPlanimetria
    return () => { img.onload = null }
  }, [urlPlanimetria])

  const ultimo = useRef(a)
  ultimo.current = a
  const tutto = useCallback((w: number, h: number): Riquadro => {
    const [x0, z0, x1, z1] = estensione(ultimo.current)
    const l = x1 - x0, p = z1 - z0
    // Spazio attorno per le quote e, in alto, per la barra dei comandi
    const sopra = w < 600 ? 160 : 120, sotto = 45
    const k = Math.max(l / Math.max(60, w - 110), p / Math.max(60, h - sopra - sotto))
    return { x: (x0 + x1) / 2 - (w * k) / 2, z: (z0 + z1) / 2 - ((h + sopra - sotto) / 2) * k, l: w * k, p: h * k }
  }, [])
  useEffect(() => {
    if (dim.w && dim.h) setVista(tutto(dim.w, dim.h))
  }, [dim, inquadra, tutto])

  const v = vista ?? { x: -10, z: -10, l: 20, p: 20 }
  /** Metri per pixel: tiene testi e tratti della stessa misura a ogni zoom */
  const u = v.l / (dim.w || 400)

  const oggetti = useMemo(() => {
    const o = mosso ? a.oggetti.map((q) => (q.id === mosso.id ? { ...q, x: mosso.x, z: mosso.z } : q)) : a.oggetti
    return [...o].sort((p, q) => (A_TERRA.has(p.tipo) ? 0 : 1) - (A_TERRA.has(q.tipo) ? 0 : 1))
  }, [a.oggetti, mosso])
  const nomi = useMemo(() => nomiTavoli(a.oggetti), [a.oggetti])
  const pareti = segmentiPareti(a.pareti)
  const scelto = oggetti.find((o) => o.id === selezionato)
  const tovaglia = (TOVAGLIE.find((t) => t.valore === a.stile?.tovaglia) ?? TOVAGLIE[0]).colore
  const sedia = (SEDIE.find((t) => t.valore === a.stile?.sedie) ?? SEDIE[0]).colore

  const inMetri = (cx: number, cy: number): Punto => {
    const r = svg.current!.getBoundingClientRect()
    return [v.x + ((cx - r.left) / r.width) * v.l, v.z + ((cy - r.top) / r.height) * v.p]
  }
  const zoom = useCallback((fattore: number, cx?: number, cy?: number) => {
    const r = svg.current!.getBoundingClientRect()
    const fx = cx === undefined ? 0.5 : (cx - r.left) / r.width, fy = cy === undefined ? 0.5 : (cy - r.top) / r.height
    setVista((q) => {
      if (!q) return q
      const l = Math.min(400, Math.max(2, q.l * fattore)), k = l / q.l
      return { x: q.x + fx * q.l * (1 - k), z: q.z + fy * q.p * (1 - k), l, p: q.p * k }
    })
  }, [])
  // La rotella va ascoltata a mano: React la registra passiva e la pagina scorrerebbe
  useEffect(() => {
    const el = svg.current!
    const ruota = (e: WheelEvent) => { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.0012), e.clientX, e.clientY) }
    el.addEventListener('wheel', ruota, { passive: false })
    return () => el.removeEventListener('wheel', ruota)
  }, [zoom])

  function giu(e: PointerEvent<SVGSVGElement>) {
    svg.current!.setPointerCapture(e.pointerId)
    dita.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (dita.current.size > 1) {
      gesto.current = null
      setMosso(null)
      return
    }
    const id = (e.target as Element).closest('[data-arredo]')?.getAttribute('data-arredo') ?? null
    const o = a.oggetti.find((q) => q.id === id)
    const [x, z] = inMetri(e.clientX, e.clientY)
    gesto.current = { id: o && !o.bloccato ? o.id : null, dx: o ? o.x - x : 0, dz: o ? o.z - z : 0, x0: e.clientX, y0: e.clientY, spostato: false }
    if (o && !o.bloccato && o.id !== selezionato) onSeleziona(o.id)
  }

  function muovi(e: PointerEvent<SVGSVGElement>) {
    const prima = dita.current.get(e.pointerId)
    if (!prima) return
    const punti = dita.current
    if (punti.size === 2) {
      const altro = [...punti].find(([k]) => k !== e.pointerId)![1]
      const d0 = Math.hypot(prima.x - altro.x, prima.y - altro.y), d1 = Math.hypot(e.clientX - altro.x, e.clientY - altro.y)
      if (d1 > 10) zoom(d0 / d1, (e.clientX + altro.x) / 2, (e.clientY + altro.y) / 2)
    } else if (gesto.current) {
      const g = gesto.current
      if (!g.spostato && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 5) return
      g.spostato = true
      if (g.id) {
        const [x, z] = inMetri(e.clientX, e.clientY)
        const passo = aggancio ? PASSO : 0.01
        setMosso({ id: g.id, x: Math.round((x + g.dx) / passo) * passo, z: Math.round((z + g.dz) / passo) * passo })
      } else {
        const dx = (e.clientX - prima.x) * u, dz = (e.clientY - prima.y) * u
        setVista((q) => q && { ...q, x: q.x - dx, z: q.z - dz })
      }
    }
    punti.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }

  function su(e: PointerEvent<SVGSVGElement>) {
    dita.current.delete(e.pointerId)
    const g = gesto.current
    gesto.current = null
    if (e.type === 'pointercancel') return setMosso(null)
    if (mosso) {
      onSposta(mosso.id, Math.round(mosso.x * 100) / 100, Math.round(mosso.z * 100) / 100)
      setMosso(null)
    } else if (g && !g.spostato) {
      // Un tocco sceglie anche gli arredi bloccati; un tocco sul vuoto toglie la scelta
      const sotto = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-arredo]')?.getAttribute('data-arredo')
      onSeleziona(sotto ?? null)
    }
  }

  const tasto = useCallback((e: KeyboardEvent<SVGGElement>, o: Oggetto) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      return onSeleziona(o.id)
    }
    const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, Punto>)[e.key]
    if (!d || o.bloccato) return
    e.preventDefault()
    const passo = e.shiftKey ? 0.05 : PASSO
    onSeleziona(o.id)
    onSposta(o.id, Math.round((o.x + d[0] * passo) * 100) / 100, Math.round((o.z + d[1] * passo) * 100) / 100)
  }, [onSeleziona, onSposta])

  return (
    <div className="absolute inset-0 bg-[#eceef1]">
      <svg
        ref={svg}
        viewBox={`${v.x} ${v.z} ${v.l} ${v.p}`}
        className="h-full w-full touch-none select-none"
        // La spaziatura del testo della pagina è in pixel: qui l'unità è il metro
        style={{ letterSpacing: 0 }}
        role="group"
        aria-label="Pianta della sala in scala"
        onPointerDown={giu}
        onPointerMove={muovi}
        onPointerUp={su}
        onPointerCancel={su}
      >
        {a.pareti.chiusa && a.pareti.punti.length > 2 && <polygon points={a.pareti.punti.map((p) => p.join(',')).join(' ')} fill="#fff" />}
        {a.planimetria && urlPlanimetria && proporzione > 0 && (
          <image
            href={urlPlanimetria}
            x={a.planimetria.x - a.planimetria.larghezza / 2}
            y={a.planimetria.z - (a.planimetria.larghezza * proporzione) / 2}
            width={a.planimetria.larghezza}
            height={a.planimetria.larghezza * proporzione}
            opacity={a.planimetria.opacita * 0.7}
          />
        )}
        {aggancio && <Griglia v={v} u={u} />}

        {pareti.map(([p, q], i) => <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="#2b2f36" strokeWidth={Math.max(0.14, 3 * u)} strokeLinecap="square" />)}
        <Quote a={a} u={u} />

        {oggetti.map((o) => (
          <Arredo
            key={o.id}
            o={o}
            nome={nomi.get(o.id)}
            u={u}
            scelto={o.id === selezionato}
            problema={problemi.has(o.id)}
            numeri={numeri}
            tovaglia={tovaglia}
            sedia={sedia}
            onTasto={tasto}
          />
        ))}
        {scelto && <Distanze a={a} o={scelto} u={u} />}
      </svg>
      <div className="absolute right-3 bottom-3 flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <button className="h-11 w-11 text-xl text-slate-700 hover:bg-slate-50" onClick={() => zoom(0.75)} aria-label="Ingrandisci">+</button>
        <button className="h-11 w-11 border-t border-slate-200 text-xl text-slate-700 hover:bg-slate-50" onClick={() => zoom(1.33)} aria-label="Riduci">−</button>
      </div>
    </div>
  )
}

/** Griglia da 1 metro, più rada quando si guarda da lontano. */
function Griglia({ v, u }: { v: Riquadro; u: number }) {
  const passo = u > 0.12 ? 10 : u > 0.06 ? 5 : 1
  return (
    <>
      <defs>
        <pattern id="pianta-griglia" width={passo} height={passo} patternUnits="userSpaceOnUse">
          <path d={`M${passo} 0H0V${passo}`} fill="none" stroke="#1f2937" strokeOpacity={0.1} strokeWidth={u} />
        </pattern>
      </defs>
      <rect x={v.x} y={v.z} width={v.l} height={v.p} fill="url(#pianta-griglia)" pointerEvents="none" />
    </>
  )
}

/** Quote dei muri, all'esterno della sala. */
function Quote({ a, u }: { a: Allestimento; u: number }) {
  return (
    <g pointerEvents="none" stroke="#5b6472" strokeWidth={u} fill="#3d4552">
      {quoteEsterne(a, 26 * u).map((q, i) => (
        <g key={i}>
          <line x1={q.a[0]} y1={q.a[1]} x2={q.b[0]} y2={q.b[1]} />
          {[q.a, q.b].map((p, k) => <line key={k} x1={p[0] - q.n[0] * 5 * u} y1={p[1] - q.n[1] * 5 * u} x2={p[0] + q.n[0] * 5 * u} y2={p[1] + q.n[1] * 5 * u} />)}
          {q.misura > 34 * u && (
            <text
              transform={`translate(${(q.a[0] + q.b[0]) / 2 + q.n[0] * 9 * u} ${(q.a[1] + q.b[1]) / 2 + q.n[1] * 9 * u}) rotate(${q.angolo})`}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={12 * u}
              fontWeight={600}
              stroke="none"
            >
              {metri(q.misura)}
            </text>
          )}
        </g>
      ))}
    </g>
  )
}

/** Distanze dell'arredo scelto dai muri, nelle quattro direzioni. */
function Distanze({ a, o, u }: { a: Allestimento; o: Oggetto; u: number }) {
  return (
    <g pointerEvents="none">
      {distanzeDaiMuri(a, o).map(({ da, a: fine, misura }, i) => {
        const m: Punto = [(da[0] + fine[0]) / 2, (da[1] + fine[1]) / 2]
        return (
          <g key={i}>
            <line x1={da[0]} y1={da[1]} x2={fine[0]} y2={fine[1]} stroke="#8A2339" strokeWidth={1.5 * u} strokeDasharray={`${5 * u} ${4 * u}`} />
            {misura > 0.2 && (
              <>
                <rect x={m[0] - 25 * u} y={m[1] - 9 * u} width={50 * u} height={18 * u} rx={4 * u} fill="#8A2339" />
                <text x={m[0]} y={m[1]} textAnchor="middle" dominantBaseline="central" fontSize={11 * u} fontWeight={600} fill="#fff">{metri(misura)}</text>
              </>
            )}
          </g>
        )
      })}
    </g>
  )
}

const Arredo = memo(function Arredo({ o, nome, u, scelto, problema, numeri, tovaglia, sedia, onTasto }: {
  o: Oggetto; nome?: string; u: number; scelto: boolean; problema: boolean; numeri: boolean; tovaglia: string; sedia: string
  onTasto: (e: KeyboardEvent<SVGGElement>, o: Oggetto) => void
}) {
  const voce = voceCatalogo(o.tipo)
  const f = sagoma(o)
  const tavolo = eTavolo(o)
  const sedie = posizioniSedie(o)
  const terra = A_TERRA.has(o.tipo)
  const bordo = scelto ? '#8A2339' : problema ? '#c62828' : terra ? '#b8bec8' : '#4a5260'
  const stile = {
    fill: problema ? '#fde3e1' : tavolo ? tovaglia : (COLORI[o.tipo] ?? '#eef0f3'),
    stroke: bordo,
    strokeWidth: (scelto || problema ? 2.5 : 1.2) * u,
  }
  const [larghezza, profondita] = f.tipo === 'cerchio' ? [f.r * 2, f.r * 2] : [f.x1 - f.x0, f.z1 - f.z0]
  // Le scritte restano dritte anche se l'arredo è girato e si nascondono quando non ci stanno
  const girato = Math.abs(Math.sin((o.rot * Math.PI) / 180)) > 0.7
  const spazio = girato ? profondita : larghezza
  const testo = tavolo ? nome! : voce.nome.split(' / ')[0]
  // Da vicino numero e posti; da lontano solo il numero, il più grande possibile
  const posti = tavolo && 9 * u < Math.min(larghezza, profondita) * 0.26
  const corpo = tavolo ? Math.min(Math.min(larghezza, profondita) * (posti ? 0.32 : 0.52), 15 * u, (larghezza * 1.5) / testo.length) : 10.5 * u
  const ciSta = tavolo || (o.tipo !== 'fila' && testo.length * corpo * 0.55 < Math.max(spazio, 0) && corpo < Math.min(larghezza, profondita) * 1.1)
  const [cx, cz] = f.tipo === 'cerchio' ? [0, 0] : [(f.x0 + f.x1) / 2, (f.z0 + f.z1) / 2]
  const scuro = tavolo && !problema && luminosita(tovaglia) < 0.45
  return (
    <g
      data-arredo={o.id}
      transform={`translate(${o.x} ${o.z}) rotate(${o.rot})`}
      tabIndex={terra ? -1 : 0}
      role="button"
      aria-pressed={scelto}
      aria-label={tavolo ? `${nome === 'Sposi' ? 'Tavolo sposi' : `Tavolo ${nome}`}, ${postiOggetto(o)} posti` : voce.nome}
      onKeyDown={(e) => onTasto(e, o)}
      className={`${o.bloccato ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'} outline-none focus-visible:[&>*:first-child]:stroke-[#8A2339]`}
    >
      {f.tipo === 'cerchio' ? <circle r={f.r} {...stile} /> : <rect x={f.x0} y={f.z0} width={larghezza} height={profondita} rx={terra ? 0 : 0.04} {...stile} />}
      {/* Anche gli arredi piccoli si devono prendere con un dito */}
      {!terra && Math.min(larghezza, profondita) < 40 * u && <circle r={20 * u} fill="transparent" />}
      {sedie.map(([x, z], i) => <circle key={i} cx={x} cy={z} r={0.21} fill={sedia} stroke={bordo} strokeWidth={0.8 * u} />)}
      {ciSta && (tavolo ? numeri : true) && (
        <g transform={`translate(${cx} ${cz}) rotate(${-o.rot})`} pointerEvents="none" textAnchor="middle" fill={scuro ? '#fff' : '#1d1d1f'}>
          <text dominantBaseline="central" y={posti ? -corpo * 0.35 : 0} fontSize={corpo} fontWeight={tavolo ? 700 : 500}>{testo}</text>
          {posti && <text dominantBaseline="central" y={corpo * 0.65} fontSize={corpo * 0.66}>{postiOggetto(o)} posti</text>}
        </g>
      )}
    </g>
  )
})

function luminosita(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
}
