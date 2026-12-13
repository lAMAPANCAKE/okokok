import { useEffect, useMemo, useRef, useState } from 'react'
import type { Allestimento } from '../../lib/allestimento'
import { livelliPresenti, livelloDi, vistePresentazione, type IdLivello } from '../../lib/presentazione'
import type { Scena3D } from '../../lib/scena3d'

const PASSO_TOUR = 4500

/**
 * Presentazione della sala al cliente, sopra la scena 3D dell'editor: atmosfera serale,
 * inquadrature pronte (dal palco, tra i tavoli, verso lo schermo…), tour automatico e livelli
 * da accendere e spegnere. Si esce con "Chiudi" o con Esc.
 */
export default function Presentazione3D({ allestimento: a, titolo, scena, numeri, onNumeri, onEsci }: {
  allestimento: Allestimento
  titolo: string
  scena: Scena3D | null
  numeri: boolean
  onNumeri: (v: boolean) => void
  onEsci: () => void
}) {
  const viste = useMemo(() => vistePresentazione(a), [a])
  const livelli = useMemo(() => livelliPresenti(a), [a])
  const [attiva, setAttiva] = useState(viste[0]?.id ?? '')
  const [tour, setTour] = useState(false)
  const [spenti, setSpenti] = useState<Set<IdLivello>>(new Set())
  const [planimetria, setPlanimetria] = useState(false)
  const [pannello, setPannello] = useState(false)
  const passo = useRef(0)

  const coperti = useMemo(() => livelli.find((l) => l.id === 'tavoli')?.riassunto, [livelli])

  function vai(id: string) {
    const v = viste.find((x) => x.id === id)
    if (!v || !scena) return
    setAttiva(id)
    scena.vola(v.posizione, v.obiettivo)
  }

  // Ingresso: sera, niente planimetria sul pavimento, prima inquadratura. All'uscita si torna all'editor.
  useEffect(() => {
    if (!scena) return
    scena.impostaSerata(true)
    scena.impostaPlanimetria(false)
    const v = viste[0]
    if (v) scena.vola(v.posizione, v.obiettivo, 0)
    return () => {
      scena.impostaSerata(false)
      scena.impostaPlanimetria(true)
      scena.nascondi([])
      scena.inquadra()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scena])

  useEffect(() => scena?.impostaPlanimetria(planimetria), [scena, planimetria])
  useEffect(() => scena?.nascondi(a.oggetti.filter((o) => spenti.has(livelloDi(o))).map((o) => o.id)), [scena, a, spenti])

  useEffect(() => {
    if (!tour || !viste.length) return
    const avanza = () => {
      passo.current = (passo.current + 1) % viste.length
      vai(viste[passo.current].id)
    }
    avanza()
    const t = setInterval(avanza, PASSO_TOUR)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour, viste])

  useEffect(() => {
    const tasto = (e: KeyboardEvent) => { if (e.key === 'Escape') onEsci() }
    window.addEventListener('keydown', tasto)
    return () => window.removeEventListener('keydown', tasto)
  }, [onEsci])

  const chip = 'flex-none h-10 rounded-full border border-white/15 px-4 text-sm font-semibold backdrop-blur'
  return (
    <div className="pointer-events-none absolute inset-0 z-10 text-[#f1efe9]">
      <header className="pointer-events-none flex flex-wrap items-end gap-x-4 gap-y-2 p-3 sm:p-4">
        <div className="pointer-events-auto min-w-0 [text-shadow:0_2px_12px_#000]">
          <h1 className="truncate text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{titolo}</h1>
          {coperti && <p className="text-sm text-[#a8a49b]">{coperti}</p>}
        </div>
        <nav className="pointer-events-auto flex max-w-full gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Inquadrature">
          {viste.map((v) => (
            <button
              key={v.id}
              aria-pressed={attiva === v.id}
              onClick={() => { setTour(false); vai(v.id) }}
              className={`${chip} ${attiva === v.id ? 'border-[#f1efe9] bg-[#f1efe9] text-[#111]' : 'bg-[rgba(20,21,24,.86)]'}`}
            >
              {v.nome}
            </button>
          ))}
          <button
            aria-pressed={tour}
            onClick={() => setTour((t) => !t)}
            className={`${chip} ${tour ? 'border-[#d4202f] bg-[#d4202f] text-white' : 'bg-[rgba(20,21,24,.86)]'}`}
          >
            {tour ? '■ Ferma' : '▶ Tour'}
          </button>
        </nav>
      </header>

      <aside
        className={`pointer-events-auto absolute right-0 bottom-0 left-0 max-h-[45%] overflow-auto rounded-t-2xl border border-white/10 bg-[rgba(20,21,24,.9)] p-4 backdrop-blur transition-transform md:top-32 md:right-4 md:bottom-auto md:left-auto md:max-h-[calc(100%-9rem)] md:w-80 md:translate-y-0 md:rounded-2xl ${pannello ? 'translate-y-0' : 'translate-y-[calc(100%-3.25rem)]'}`}
      >
        <button className="-mt-2 mb-1 flex h-10 w-full items-center justify-between text-left text-lg font-bold md:hidden" aria-expanded={pannello} onClick={() => setPannello((p) => !p)}>
          Allestimento <span aria-hidden>{pannello ? '▾' : '▴'}</span>
        </button>
        <h2 className="mb-2 hidden text-lg font-bold md:block">Allestimento</h2>
        {livelli.map((l) => (
          <label key={l.id} className="flex cursor-pointer items-center gap-3 border-t border-white/10 py-2 first-of-type:border-t-0">
            <input
              type="checkbox"
              className="h-5 w-5 accent-[#d4202f]"
              checked={!spenti.has(l.id)}
              onChange={(e) => setSpenti((s) => {
                const n = new Set(s)
                if (e.target.checked) n.delete(l.id)
                else n.add(l.id)
                return n
              })}
            />
            <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: l.colore }} />
            <span className="flex-1 text-sm">{l.nome}</span>
            <span className="text-right text-xs whitespace-nowrap text-[#a8a49b]">{l.riassunto}</span>
          </label>
        ))}
        <label className="flex cursor-pointer items-center gap-3 border-t border-white/10 py-2">
          <input type="checkbox" className="h-5 w-5 accent-[#d4202f]" checked={numeri} onChange={(e) => onNumeri(e.target.checked)} />
          <span className="flex-1 text-sm">Numeri dei tavoli</span>
        </label>
        {a.planimetria && (
          <label className="flex cursor-pointer items-center gap-3 border-t border-white/10 py-2">
            <input type="checkbox" className="h-5 w-5 accent-[#d4202f]" checked={planimetria} onChange={(e) => setPlanimetria(e.target.checked)} />
            <span className="flex-1 text-sm">Planimetria sul pavimento</span>
          </label>
        )}
        <p className="mt-2 text-xs text-[#a8a49b]">Trascina per ruotare, pizzica o usa la rotellina per lo zoom, due dita o tasto destro per spostarti.</p>
        <button onClick={onEsci} className="mt-3 h-10 w-full rounded-full border border-white/15 text-sm font-semibold hover:bg-white/10">Chiudi presentazione</button>
      </aside>
    </div>
  )
}
