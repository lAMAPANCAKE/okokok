// Operazioni sugli elenchi di righe dell'ordine di servizio.
export const cambiaRiga = <T,>(lista: T[], i: number, campi: Partial<T>) => lista.map((r, k) => (k === i ? { ...r, ...campi } : r))
export const togli = <T,>(lista: T[], i: number) => lista.filter((_, k) => k !== i)
export const sposta = <T,>(lista: T[], i: number, d: -1 | 1) => {
  const j = i + d
  if (j < 0 || j >= lista.length) return lista
  const n = [...lista]
  ;[n[i], n[j]] = [n[j], n[i]]
  return n
}
