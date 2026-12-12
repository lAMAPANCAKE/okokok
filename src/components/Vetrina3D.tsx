// Tela della sala di vetrina. Si importa in lazy: three.js e gli arredi restano fuori
// dal pacchetto principale. Se il dispositivo non ha WebGL resta lo sfondo della pagina.
import { useEffect, useRef, useState } from 'react'
import { SalaVetrina, type Luce } from '../lib/vetrina3d'

export default function Vetrina3D({ luce, compatta, suColore, className = '' }: {
  luce: Luce
  compatta?: boolean
  suColore?: (k: number) => void
  className?: string
}) {
  const tela = useRef<HTMLCanvasElement>(null)
  const sala = useRef<SalaVetrina | null>(null)
  const [pronta, setPronta] = useState(false)
  const colore = useRef(suColore)
  colore.current = suColore

  useEffect(() => {
    if (!tela.current) return
    try {
      sala.current = new SalaVetrina(tela.current, { luce, compatta, suColore: (k) => colore.current?.(k) })
      setPronta(true)
    } catch {
      sala.current = null // niente WebGL: resta lo sfondo
    }
    return () => {
      sala.current?.dispose()
      sala.current = null
    }
    // La luce iniziale serve solo alla creazione; i cambi passano da cambiaLuce
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compatta])

  useEffect(() => {
    sala.current?.cambiaLuce(luce)
  }, [luce])

  return (
    <canvas
      ref={tela}
      aria-hidden="true"
      className={`block h-full w-full transition-opacity duration-700 ${pronta ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  )
}
