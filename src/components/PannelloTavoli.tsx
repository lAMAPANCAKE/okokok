import { useState } from 'react'
import { CENTROTAVOLA, PIATTI, POSATE, voceCatalogo, type Allestimento, type Stile } from '../lib/allestimento'
import { postiMassimi, sostituibile, type Controllo, type OpzioniDisposizione, type TipoDisponibile } from '../lib/pianta'
import { Bottone, Input, Select } from './ui'

const TIPI: TipoDisponibile[] = ['tondo_180', 'tondo_150', 'rettangolare', 'quadrato', 'imperiale']
const PASSAGGI = [
  { valore: 0.45, etichetta: 'Stretto · 45 cm' },
  { valore: 0.6, etichetta: 'Normale · 60 cm' },
  { valore: 0.9, etichetta: 'Comodo · 90 cm' },
]

/** Disposizione automatica, controlli della sala, apparecchiatura e stampa della pianta. */
export default function PannelloTavoli({ allestimento: a, ospiti, daPreventivo, controlli, onOspiti, onDisponi, onSeleziona, onRinumera, onStile, onPdf }: {
  allestimento: Allestimento
  ospiti: number | null
  /** Vero se il numero arriva dal preventivo e non è stato cambiato qui */
  daPreventivo: boolean
  controlli: Controllo[]
  onOspiti: (n: number | undefined) => void
  onDisponi: (o: OpzioniDisposizione) => void
  onSeleziona: (id: string) => void
  onRinumera: () => void
  onStile: (s: Partial<Stile>) => void
  onPdf: (formato: 'a4' | 'a3') => Promise<void>
}) {
  // Si parte dal tavolo già usato nella sala
  const usato = a.oggetti.find((o) => sostituibile(o) && (TIPI as string[]).includes(o.tipo))
  const [tipo, setTipo] = useState<TipoDisponibile>((usato?.tipo as TipoDisponibile | undefined) ?? 'tondo_180')
  const [posti, setPosti] = useState(usato?.sedie || voceCatalogo(tipo).sedie!.iniziali)
  const [passaggio, setPassaggio] = useState(0.6)
  const [testo, setTesto] = useState(ospiti ? String(ospiti) : '')
  const [stampa, setStampa] = useState(false)
  const max = postiMassimi(tipo)
  const numero = Number(testo)
  const valido = Number.isInteger(numero) && numero > 0 && numero <= 5000
  const tavoli = a.oggetti.filter((o) => voceCatalogo(o.tipo).categoria === 'Tavoli' && voceCatalogo(o.tipo).sedie).length
  const daSistemare = controlli.filter((c) => c.livello !== 'ok')

  async function pdf(formato: 'a4' | 'a3') {
    setStampa(true)
    try { await onPdf(formato) } finally { setStampa(false) }
  }

  return (
    <div className="space-y-6">
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (valido) onDisponi({ ospiti: numero, tipo, posti: Math.min(posti, max), passaggio })
        }}
      >
        <h3 className="text-sm font-semibold">Disponi i tavoli da soli</h3>
        <div className="grid grid-cols-2 gap-2">
          <Etichetta testo="Ospiti">
            <Input
              inputMode="numeric"
              value={testo}
              onChange={(e) => setTesto(e.target.value.replace(/\D/g, ''))}
              onBlur={() => { if (testo === '') onOspiti(undefined); else if (valido && numero !== ospiti) onOspiti(numero) }}
              aria-describedby="nota-ospiti"
            />
          </Etichetta>
          <Etichetta testo="Posti per tavolo">
            <Input inputMode="numeric" value={posti || ''} onChange={(e) => setPosti(Number(e.target.value.replace(/\D/g, '')))} onBlur={() => setPosti((p) => Math.min(max, Math.max(1, p)))} />
          </Etichetta>
        </div>
        {daPreventivo && ospiti && testo === String(ospiti) && <p id="nota-ospiti" className="text-xs text-slate-500">{ospiti} ospiti dal preventivo collegato.</p>}
        <Etichetta testo="Tavolo">
          <Select
            value={tipo}
            onChange={(e) => {
              const t = e.target.value as TipoDisponibile
              setTipo(t)
              setPosti(t === 'imperiale' ? 20 : voceCatalogo(t).sedie!.iniziali)
            }}
          >
            {TIPI.map((t) => <option key={t} value={t}>{voceCatalogo(t).nome} · max {postiMassimi(t)}</option>)}
          </Select>
        </Etichetta>
        <Etichetta testo="Passaggio minimo tra le sedie">
          <Select value={passaggio} onChange={(e) => setPassaggio(Number(e.target.value))}>
            {PASSAGGI.map((p) => <option key={p.valore} value={p.valore}>{p.etichetta}</option>)}
          </Select>
        </Etichetta>
        <Bottone type="submit" className="w-full" disabled={!valido || !posti}>Disponi i tavoli</Bottone>
        <p className="text-xs text-slate-500">Evita palco, pista, bar e muri. Sostituisce i tavoli attuali tranne quello degli sposi e quelli bloccati.</p>
      </form>

      <section className="space-y-2" aria-live="polite">
        <h3 className="text-sm font-semibold">Controlli</h3>
        {controlli.length === 0 && <p className="text-sm text-slate-600">{tavoli ? 'Nessun problema: i tavoli stanno in sala e chi serve riesce a passare.' : 'Ancora nessun tavolo in sala.'}</p>}
        <ul className="space-y-1.5">
          {controlli.slice(0, 12).map((c, i) => {
            const stile = c.livello === 'errore' ? 'bg-red-50 text-red-800' : c.livello === 'attenzione' ? 'bg-amber-50 text-amber-900' : 'bg-emerald-50 text-emerald-900'
            return (
              <li key={i}>
                {c.ids.length ? (
                  <button className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm ${stile}`} onClick={() => onSeleziona(c.ids[0])}>
                    {c.testo}<span className="shrink-0 text-xs font-medium">Mostra</span>
                  </button>
                ) : <p className={`rounded-xl px-3 py-2.5 text-sm ${stile}`}>{c.testo}</p>}
              </li>
            )
          })}
        </ul>
        {controlli.length > 12 && <p className="text-xs text-slate-500">e altri {controlli.length - 12}</p>}
        {tavoli > 0 && !daSistemare.length && controlli.length > 0 && <p className="text-xs text-slate-500">Nessun tavolo si tocca e i passaggi sono liberi.</p>}
      </section>

      {tavoli > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold">Pianta da stampare</h3>
          <p className="text-xs text-slate-500">In scala, con quote, numeri dei tavoli, posti e legenda.</p>
          <div className="grid grid-cols-2 gap-2">
            <Bottone variante="secondario" className="px-2 text-sm" disabled={stampa} onClick={() => void pdf('a4')}>PDF A4</Bottone>
            <Bottone variante="secondario" className="px-2 text-sm" disabled={stampa} onClick={() => void pdf('a3')}>PDF A3</Bottone>
          </div>
          <Bottone variante="fantasma" className="w-full text-sm" onClick={onRinumera}>Rinumera i tavoli in ordine</Bottone>
        </section>
      )}

      <section className="space-y-3">
        <h3 className="text-sm font-semibold">Apparecchiatura</h3>
        <Etichetta testo="Piatti">
          <Select value={a.stile?.piatti ?? 'bianco'} onChange={(e) => onStile({ piatti: e.target.value as Stile['piatti'] })}>
            {PIATTI.map((p) => <option key={p.valore} value={p.valore}>{p.etichetta}</option>)}
          </Select>
        </Etichetta>
        <div className="grid grid-cols-2 gap-2">
          <Etichetta testo="Posate">
            <Select value={a.stile?.posate ?? 'acciaio'} onChange={(e) => onStile({ posate: e.target.value as Stile['posate'] })}>
              {POSATE.map((p) => <option key={p.valore} value={p.valore}>{p.etichetta}</option>)}
            </Select>
          </Etichetta>
          <Etichetta testo="Calici">
            <Select value={a.stile?.bicchieri ?? 2} onChange={(e) => onStile({ bicchieri: Number(e.target.value) })}>
              {[1, 2, 3].map((n) => <option key={n} value={n}>{n} a testa</option>)}
            </Select>
          </Etichetta>
        </div>
        <Etichetta testo="Centrotavola">
          <Select value={a.stile?.centrotavola ?? 'fiori'} onChange={(e) => onStile({ centrotavola: e.target.value as Stile['centrotavola'] })}>
            {CENTROTAVOLA.map((c) => <option key={c.valore} value={c.valore}>{c.etichetta}</option>)}
          </Select>
        </Etichetta>
        <p className="text-xs text-slate-500">Tovaglie e sedie si scelgono nella scheda Sala.</p>
      </section>
    </div>
  )
}

function Etichetta({ testo, children }: { testo: string; children: React.ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-xs text-slate-600">{testo}</span>
      {children}
    </label>
  )
}
