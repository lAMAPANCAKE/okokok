import { Bottone, Input, Select } from '../../../components/ui'
import { cambiaRiga, sposta, togli } from './righe'

export interface CampoRiga<T> {
  chiave: keyof T & string
  etichetta: string
  tipo?: 'testo' | 'numero' | 'ora' | 'select' | 'check'
  opzioni?: readonly (string | { v: string; nome: string })[]
  /** Suggerimenti (datalist) per i campi di testo */
  suggerimenti?: string[]
  /** Larghezza su schermo grande: 'stretto' (ore, numeri), 'medio', 'largo' (riga intera) */
  larghezza?: 'ora' | 'stretto' | 'medio' | 'largo'
}

const LARGHEZZE = { ora: 'w-32 shrink-0', stretto: 'w-28 shrink-0', medio: 'min-w-36 flex-1', largo: 'basis-full' }

export function BottoneIcona({ children, onClick, etichetta }: { children: string; onClick: () => void; etichetta: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={etichetta} title={etichetta} className="flex h-10 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100">
      {children}
    </button>
  )
}

/**
 * Editor generico di un elenco di righe (programma, spazi, tavoli, ranghi…): ogni riga è un
 * gruppo di campi che va a capo sul telefono, con frecce per riordinare ed elimina.
 */
export function EditorLista<T extends object>({ id, righe, campi, nuova, onChange, aggiungi = '+ Riga' }: {
  id: string
  righe: T[]
  campi: CampoRiga<T>[]
  nuova: () => T
  onChange: (righe: T[]) => void
  aggiungi?: string
}) {
  return (
    <div className="space-y-2 rounded-2xl bg-white p-3 shadow-sm">
      {righe.map((r, i) => (
        <div key={i} className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-2 last:border-0">
          {campi.map((c) => {
            const valore = (r as Record<string, unknown>)[c.chiave]
            const imposta = (v: unknown) => onChange(cambiaRiga(righe, i, { [c.chiave]: v } as Partial<T>))
            const classe = LARGHEZZE[c.larghezza ?? (c.tipo === 'ora' ? 'ora' : c.tipo === 'numero' ? 'stretto' : 'medio')]
            if (c.tipo === 'check')
              return (
                <label key={c.chiave} className="flex min-h-10 shrink-0 items-center gap-2 text-sm">
                  <input type="checkbox" className="h-5 w-5" checked={!!valore} onChange={(e) => imposta(e.target.checked)} />
                  {c.etichetta}
                </label>
              )
            if (c.tipo === 'select')
              return (
                <div key={c.chiave} className={classe}>
                  <Select className="min-h-10 text-sm" value={String(valore ?? '')} onChange={(e) => imposta(e.target.value || undefined)} aria-label={c.etichetta}>
                    <option value="">{c.etichetta}…</option>
                    {c.opzioni?.map((op) => {
                      const v = typeof op === 'string' ? op : op.v
                      return <option key={v} value={v}>{typeof op === 'string' ? op : op.nome}</option>
                    })}
                  </Select>
                </div>
              )
            return (
              <div key={c.chiave} className={classe}>
                <Input
                  className="min-h-10 text-sm"
                  type={c.tipo === 'ora' ? 'time' : c.tipo === 'numero' ? 'number' : 'text'}
                  inputMode={c.tipo === 'numero' ? 'numeric' : undefined}
                  min={c.tipo === 'numero' ? 0 : undefined}
                  list={c.suggerimenti ? `${id}-${c.chiave}` : undefined}
                  value={valore == null ? '' : String(valore)}
                  onChange={(e) => imposta(c.tipo === 'numero' ? (e.target.value === '' ? undefined : Math.max(0, parseInt(e.target.value, 10) || 0)) : e.target.value)}
                  placeholder={c.etichetta}
                  aria-label={c.etichetta}
                />
              </div>
            )
          })}
          <div className="ml-auto flex">
            <BottoneIcona onClick={() => onChange(sposta(righe, i, -1))} etichetta="Sposta su">↑</BottoneIcona>
            <BottoneIcona onClick={() => onChange(sposta(righe, i, 1))} etichetta="Sposta giù">↓</BottoneIcona>
            <BottoneIcona onClick={() => onChange(togli(righe, i))} etichetta="Elimina riga">✕</BottoneIcona>
          </div>
        </div>
      ))}
      {campi.filter((c) => c.suggerimenti).map((c) => (
        <datalist key={c.chiave} id={`${id}-${c.chiave}`}>{c.suggerimenti!.map((s) => <option key={s} value={s} />)}</datalist>
      ))}
      <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => onChange([...righe, nuova()])}>{aggiungi}</Bottone>
    </div>
  )
}
