import { useState, type FormEvent } from 'react'
import { Avviso, Bottone, Campo, Caricamento, Input, Intestazione, Scheda, Select, Vuoto } from '../components/ui'
import { formatEuro } from '../lib/format'
import { REPARTI, type Reparto } from '../lib/listaCarico'
import { messaggioErrore, supabase } from '../lib/supabase'
import type { Attrezzatura, FornitoreNoleggio } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'

type BozzaArticolo = { nome: string; reparto: Reparto; unita: string; propri: string; costo: string; fornitore_id: string }
type BozzaFornitore = { nome: string; telefono: string; email: string }

const articoloVuoto: BozzaArticolo = { nome: '', reparto: 'sala', unita: 'pz', propri: '', costo: '', fornitore_id: '' }
const fornitoreVuoto: BozzaFornitore = { nome: '', telefono: '', email: '' }

const daArticolo = (a: Attrezzatura): BozzaArticolo => ({ nome: a.nome, reparto: a.reparto, unita: a.unita, propri: a.quantita_propria ? String(a.quantita_propria) : '', costo: a.costo_unitario > 0 || a.fornitore_id ? String(a.costo_unitario) : '', fornitore_id: a.fornitore_id ?? '' })
const costoValido = (v: string) => v.trim() === '' || (Number.isFinite(Number(v.replace(',', '.'))) && Number(v.replace(',', '.')) >= 0)
const propriValidi = (v: string) => v.trim() === '' || /^\d+$/.test(v.trim())
/** Serve almeno una fonte: pezzi propri, oppure un costo o un fornitore di noleggio */
const articoloValido = (b: BozzaArticolo) => !!b.nome.trim() && costoValido(b.costo) && propriValidi(b.propri) && (Number(b.propri || 0) > 0 || b.costo.trim() !== '' || !!b.fornitore_id)
const duplicato = (msg: string) => /duplicate|unique/i.test(msg)

/**
 * Catalogo delle attrezzature: pezzi di proprietà e, per quelli che mancano, fornitore e
 * costo di noleggio. Le voci della lista di carico con lo stesso nome si collegano da sole;
 * da lì nascono il prelievo dal magazzino, gli ordini per fornitore e il costo nel margine.
 */
export default function Attrezzature() {
  const [scheda, setScheda] = useState<'articoli' | 'fornitori'>('articoli')
  const [nuovo, setNuovo] = useState<BozzaArticolo>(articoloVuoto)
  const [nuovoF, setNuovoF] = useState<BozzaFornitore>(fornitoreVuoto)
  const [modifica, setModifica] = useState<{ id: string; bozza: BozzaArticolo } | null>(null)
  const [modificaF, setModificaF] = useState<{ id: string; bozza: BozzaFornitore } | null>(null)
  const [cerca, setCerca] = useState('')
  const [errore, setErrore] = useState('')
  const [invio, setInvio] = useState(false)

  const { dati, caricamento, ricarica } = useDati(async () => {
    const [a, f] = await Promise.all([
      supabase.from('attrezzature').select('*').order('nome'),
      supabase.from('fornitori_noleggio').select('*').order('nome'),
    ])
    return { articoli: oppureErrore(a) as Attrezzatura[], fornitori: oppureErrore(f) as FornitoreNoleggio[] }
  }, [])

  const datiArticolo = (b: BozzaArticolo) => ({
    nome: b.nome.trim(), reparto: b.reparto, unita: b.unita.trim() || 'pz',
    quantita_propria: Number(b.propri || 0), costo_unitario: Number(b.costo.replace(',', '.') || 0), fornitore_id: b.fornitore_id || null,
  })
  const datiFornitore = (b: BozzaFornitore) => ({ nome: b.nome.trim(), telefono: b.telefono.trim() || null, email: b.email.trim() || null })

  async function esegui(azione: () => PromiseLike<{ error: { message: string } | null }>, doppione: string) {
    setErrore('')
    setInvio(true)
    const { error } = await azione()
    setInvio(false)
    if (error) {
      setErrore(duplicato(error.message) ? doppione : /check constraint.*email/i.test(error.message) ? 'Email non valida' : messaggioErrore(error))
      return false
    }
    await ricarica()
    return true
  }

  async function aggiungi(e: FormEvent) {
    e.preventDefault()
    if (!articoloValido(nuovo)) return
    if (await esegui(() => supabase.from('attrezzature').insert(datiArticolo(nuovo)), 'Nel catalogo c’è già un articolo con questo nome')) setNuovo({ ...articoloVuoto, reparto: nuovo.reparto, fornitore_id: nuovo.fornitore_id })
  }
  async function salvaArticolo() {
    if (!modifica || !articoloValido(modifica.bozza)) return
    if (await esegui(() => supabase.from('attrezzature').update(datiArticolo(modifica.bozza)).eq('id', modifica.id), 'Nel catalogo c’è già un articolo con questo nome')) setModifica(null)
  }
  async function attiva(a: Attrezzatura, valore: boolean) {
    await esegui(() => supabase.from('attrezzature').update({ attiva: valore }).eq('id', a.id), '')
    setModifica(null)
  }
  async function aggiungiFornitore(e: FormEvent) {
    e.preventDefault()
    if (!nuovoF.nome.trim()) return
    if (await esegui(() => supabase.from('fornitori_noleggio').insert(datiFornitore(nuovoF)), 'Esiste già un fornitore con questo nome')) setNuovoF(fornitoreVuoto)
  }
  async function salvaFornitore() {
    if (!modificaF || !modificaF.bozza.nome.trim()) return
    if (await esegui(() => supabase.from('fornitori_noleggio').update(datiFornitore(modificaF.bozza)).eq('id', modificaF.id), 'Esiste già un fornitore con questo nome')) setModificaF(null)
  }
  async function attivaFornitore(f: FornitoreNoleggio, valore: boolean) {
    await esegui(() => supabase.from('fornitori_noleggio').update({ attivo: valore }).eq('id', f.id), '')
    setModificaF(null)
  }

  if (caricamento || !dati) return <Caricamento />
  const nomeFornitore = new Map(dati.fornitori.map((f) => [f.id, f.nome]))
  const fornitoriAttivi = dati.fornitori.filter((f) => f.attivo)
  const filtro = cerca.trim().toLowerCase()
  const visibili = dati.articoli.filter((a) => !filtro || `${a.nome} ${nomeFornitore.get(a.fornitore_id ?? '') ?? ''}`.toLowerCase().includes(filtro))

  const campiArticolo = (b: BozzaArticolo, set: (b: BozzaArticolo) => void) => (
    <>
      <div className="grid grid-cols-2 gap-2">
        <Campo etichetta="Reparto">
          <Select value={b.reparto} onChange={(e) => set({ ...b, reparto: e.target.value as Reparto })}>
            {REPARTI.map((r) => <option key={r.reparto} value={r.reparto}>{r.nome}</option>)}
          </Select>
        </Campo>
        <Campo etichetta="Pezzi di proprietà" aiuto="0 se lo noleggi sempre">
          <Input inputMode="numeric" value={b.propri} onChange={(e) => set({ ...b, propri: e.target.value })} placeholder="0" />
        </Campo>
        <Campo etichetta="Fornitore noleggio" aiuto="Per i pezzi che mancano">
          <Select value={b.fornitore_id} onChange={(e) => set({ ...b, fornitore_id: e.target.value })}>
            <option value="">{Number(b.propri || 0) > 0 ? '— solo interna —' : '— da scegliere —'}</option>
            {dati.fornitori.filter((f) => f.attivo || f.id === b.fornitore_id).map((f) => <option key={f.id} value={f.id}>{f.nome}</option>)}
          </Select>
        </Campo>
        <Campo etichetta="Costo noleggio (€)" aiuto="A pezzo, per evento">
          <Input inputMode="decimal" value={b.costo} onChange={(e) => set({ ...b, costo: e.target.value })} placeholder="0,00" />
        </Campo>
        <Campo etichetta="Unità">
          <Input value={b.unita} onChange={(e) => set({ ...b, unita: e.target.value })} placeholder="pz" />
        </Campo>
        <div />
      </div>
    </>
  )

  return (
    <>
      <Intestazione titolo="Attrezzature" sottotitolo="Magazzino e noleggi: cosa hai, cosa noleggi, da chi" />

      <div className="mb-4 grid grid-cols-2 gap-1 rounded-full bg-slate-200/70 p-1" role="tablist">
        {(['articoli', 'fornitori'] as const).map((s) => (
          <button key={s} type="button" role="tab" aria-selected={scheda === s} onClick={() => setScheda(s)}
            className={`min-h-9 rounded-full text-sm font-medium transition ${scheda === s ? 'bg-white shadow-sm' : 'text-slate-600'}`}>
            {s === 'articoli' ? `Articoli (${dati.articoli.filter((a) => a.attiva).length})` : `Fornitori (${fornitoriAttivi.length})`}
          </button>
        ))}
      </div>
      {errore && <div className="mb-4" onClick={() => setErrore('')}><Avviso>{errore}</Avviso></div>}

      {scheda === 'articoli' ? (
        <>
          <Scheda className="mb-4">
            <form onSubmit={aggiungi} className="space-y-2">
              <Campo etichetta="Nuovo articolo" aiuto="Usa lo stesso nome della lista di carico (es. “Sedie”, “Tovaglie tonde”): le voci si collegano da sole.">
                <Input value={nuovo.nome} onChange={(e) => setNuovo({ ...nuovo, nome: e.target.value })} placeholder="es. Sedia Tiffany bianca" />
              </Campo>
              {campiArticolo(nuovo, setNuovo)}
              <Bottone type="submit" className="w-full" caricamento={invio} disabled={!articoloValido(nuovo)}>Aggiungi al catalogo</Bottone>
              {!fornitoriAttivi.length && <p className="text-xs text-slate-500">Per noleggiare aggiungi prima i fornitori dalla scheda “Fornitori”.</p>}
            </form>
          </Scheda>

          {dati.articoli.length > 6 && <div className="mb-3"><Input value={cerca} onChange={(e) => setCerca(e.target.value)} placeholder="Cerca articolo o fornitore" aria-label="Cerca" /></div>}

          {dati.articoli.length === 0 ? (
            <Vuoto titolo="Catalogo vuoto" testo="Inserisci quello che hai in magazzino (con i pezzi di proprietà) e quello che noleggi (con fornitore e costo a pezzo): la lista di carico calcolerà cosa prendere dal magazzino, cosa noleggiare e quanto spendi." />
          ) : (
            REPARTI.map(({ reparto, nome }) => {
              const righe = visibili.filter((a) => a.reparto === reparto)
              if (!righe.length) return null
              return (
                <section key={reparto} className="mb-4">
                  <h2 className="mb-1 px-1 text-[13px] font-medium tracking-wide text-slate-500 uppercase">{nome}</h2>
                  <Scheda className="divide-y divide-slate-100 p-0">
                    {righe.map((a) => (
                      <div key={a.id} className={a.attiva ? '' : 'opacity-60'}>
                        <button type="button" className="flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left" onClick={() => setModifica(modifica?.id === a.id ? null : { id: a.id, bozza: daArticolo(a) })} aria-expanded={modifica?.id === a.id}>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium">{a.nome}{!a.attiva && <span className="ml-2 text-xs font-normal text-slate-500">non attivo</span>}</span>
                            <span className={`block truncate text-[13px] ${a.fornitore_id || a.quantita_propria > 0 ? 'text-slate-500' : 'text-orange-700'}`}>
                              {[a.quantita_propria > 0 ? `${a.quantita_propria} ${a.unita} di proprietà` : '', a.fornitore_id ? `noleggio da ${nomeFornitore.get(a.fornitore_id)}` : a.quantita_propria > 0 ? 'solo interna' : 'Fornitore da scegliere'].filter(Boolean).join(' · ')}
                            </span>
                          </span>
                          {(a.fornitore_id || a.costo_unitario > 0) && <span className="shrink-0 text-right tabular-nums">{formatEuro(a.costo_unitario)}<span className="block text-[12px] text-slate-500">noleggio/{a.unita}</span></span>}
                        </button>
                        {modifica?.id === a.id && (
                          <div className="space-y-2 border-t border-slate-100 bg-slate-50/60 px-4 py-3">
                            <Campo etichetta="Nome"><Input value={modifica.bozza.nome} onChange={(e) => setModifica({ ...modifica, bozza: { ...modifica.bozza, nome: e.target.value } })} /></Campo>
                            {campiArticolo(modifica.bozza, (b) => setModifica({ ...modifica, bozza: b }))}
                            <div className="flex flex-wrap gap-2">
                              <Bottone className="min-h-10 text-sm" caricamento={invio} disabled={!articoloValido(modifica.bozza)} onClick={() => void salvaArticolo()}>Salva</Bottone>
                              <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => void attiva(a, !a.attiva)}>{a.attiva ? 'Non lo uso più' : 'Riattiva'}</Bottone>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </Scheda>
                </section>
              )
            })
          )}
        </>
      ) : (
        <>
          <Scheda className="mb-4">
            <form onSubmit={aggiungiFornitore} className="space-y-2">
              <Campo etichetta="Nuovo fornitore">
                <Input value={nuovoF.nome} onChange={(e) => setNuovoF({ ...nuovoF, nome: e.target.value })} placeholder="es. Noleggi Rossi" />
              </Campo>
              <div className="grid grid-cols-2 gap-2">
                <Campo etichetta="Telefono"><Input type="tel" value={nuovoF.telefono} onChange={(e) => setNuovoF({ ...nuovoF, telefono: e.target.value })} /></Campo>
                <Campo etichetta="Email"><Input type="email" value={nuovoF.email} onChange={(e) => setNuovoF({ ...nuovoF, email: e.target.value })} /></Campo>
              </div>
              <Bottone type="submit" className="w-full" caricamento={invio} disabled={!nuovoF.nome.trim()}>Aggiungi fornitore</Bottone>
            </form>
          </Scheda>
          {dati.fornitori.length === 0 ? (
            <Vuoto titolo="Nessun fornitore" testo="Con telefono ed email potrai mandare l’ordine di ogni evento con un tocco (lo invii tu, da WhatsApp o dalla tua posta)." />
          ) : (
            <Scheda className="divide-y divide-slate-100 p-0">
              {dati.fornitori.map((f) => {
                const n = dati.articoli.filter((a) => a.fornitore_id === f.id && a.attiva).length
                return (
                  <div key={f.id} className={f.attivo ? '' : 'opacity-60'}>
                    <button type="button" className="flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left" onClick={() => setModificaF(modificaF?.id === f.id ? null : { id: f.id, bozza: { nome: f.nome, telefono: f.telefono ?? '', email: f.email ?? '' } })} aria-expanded={modificaF?.id === f.id}>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{f.nome}{!f.attivo && <span className="ml-2 text-xs font-normal text-slate-500">non attivo</span>}</span>
                        <span className="block truncate text-[13px] text-slate-500">{[f.telefono, f.email].filter(Boolean).join(' · ') || 'Nessun contatto'}</span>
                      </span>
                      <span className="shrink-0 text-[13px] text-slate-500">{n === 1 ? '1 articolo' : `${n} articoli`}</span>
                    </button>
                    {modificaF?.id === f.id && (
                      <div className="space-y-2 border-t border-slate-100 bg-slate-50/60 px-4 py-3">
                        <Campo etichetta="Nome"><Input value={modificaF.bozza.nome} onChange={(e) => setModificaF({ ...modificaF, bozza: { ...modificaF.bozza, nome: e.target.value } })} /></Campo>
                        <div className="grid grid-cols-2 gap-2">
                          <Campo etichetta="Telefono"><Input type="tel" value={modificaF.bozza.telefono} onChange={(e) => setModificaF({ ...modificaF, bozza: { ...modificaF.bozza, telefono: e.target.value } })} /></Campo>
                          <Campo etichetta="Email"><Input type="email" value={modificaF.bozza.email} onChange={(e) => setModificaF({ ...modificaF, bozza: { ...modificaF.bozza, email: e.target.value } })} /></Campo>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Bottone className="min-h-10 text-sm" caricamento={invio} disabled={!modificaF.bozza.nome.trim()} onClick={() => void salvaFornitore()}>Salva</Bottone>
                          <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => void attivaFornitore(f, !f.attivo)}>{f.attivo ? 'Disattiva fornitore' : 'Riattiva'}</Bottone>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </Scheda>
          )}
        </>
      )}
    </>
  )
}
