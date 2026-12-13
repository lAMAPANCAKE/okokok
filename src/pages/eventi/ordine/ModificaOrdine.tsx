import { useState, type ReactNode } from 'react'
import { Dettatura } from '../../../components/Dettatura'
import { AreaTesto, Bottone, Campo, Input, Scheda, Select } from '../../../components/ui'
import {
  ALLERGENI, CHI, GIORNI, INTOLLERANZE_COMUNI, PORTATE, SCALETTE_TIPO,
  type Alternativa, type Allegato, type Intolleranza, type Momento, type OrdineServizio, type Piatto, type Rango,
  type RigaScaletta, type Spazio, type Tavolo, type VoceLogistica,
} from '../../../lib/ordineServizio'
import { BottoneIcona, EditorLista } from './EditorLista'
import { cambiaRiga, sposta, togli } from './righe'
import { Sezione } from './VistaOrdine'

const VOCI_LOGISTICA = ['Cucina', 'Corrente / prese', 'Acqua', 'Ghiaccio', 'Rifiuti e vetro', 'Montacarichi / scale', 'Spogliatoio staff', 'Pasti staff', 'Orario di uscita', 'Musica / service']
const SERVIZI = ['A passaggio', 'Buffet', 'Isole show cooking', 'Servito al tavolo', 'Placée', 'Family style', 'Bar']

interface Props {
  o: OrdineServizio
  cambia: (campi: Partial<OrdineServizio>) => void
  nomiZone: string[]
  haZone: boolean
  onScalettaTipo: (nome: string) => void
  onImportaZone: () => void
  onModello: () => void
  onCaricaAllegati: (file: FileList) => void
  onEliminaAllegato: (a: Allegato) => void
  caricamentoAllegati: boolean
}

/** Modifica dell'ordine di servizio (solo staff), con le stesse sezioni della vista. */
export function ModificaOrdine({ o, cambia, nomiZone, haZone, onScalettaTipo, onImportaZone, onModello, onCaricaAllegati, onEliminaAllegato, caricamentoAllegati }: Props) {
  const [nuovaVoce, setNuovaVoce] = useState('')
  const testo = (k: keyof OrdineServizio) => ({
    value: (o[k] as string | null) ?? '',
    onChange: (e: { target: { value: string } }) => cambia({ [k]: e.target.value } as Partial<OrdineServizio>),
  })
  const numero = (k: keyof OrdineServizio) => ({
    type: 'number', inputMode: 'numeric' as const, min: 0,
    value: o[k] == null ? '' : String(o[k]),
    onChange: (e: { target: { value: string } }) => cambia({ [k]: e.target.value === '' ? null : Math.max(0, parseInt(e.target.value, 10) || 0) } as Partial<OrdineServizio>),
  })
  const momenti = o.momenti.map((m) => m.nome).filter(Boolean)
  const portate = [...new Set([...momenti, ...PORTATE, ...o.menu.map((m) => m.portata).filter(Boolean)])]

  return (
    <>
      <Scheda className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-600">Hai già fatto un evento simile? Parti dal suo ordine di servizio.</p>
        <Bottone variante="secondario" className="min-h-10 text-sm" onClick={onModello}>Usa un altro evento come modello</Bottone>
      </Scheda>

      <Sezione titolo="Testata">
        <Scheda className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <Campo etichetta="Tipologia"><Input {...testo('tipologia')} list="tipologie" placeholder="es. Matrimonio, Cocktail + cena placée" /></Campo>
            <Campo etichetta="Stile / set-up"><Input {...testo('stile')} placeholder="es. Elegante, Rustico" /></Campo>
            <Campo etichetta="Menù scelto"><Input {...testo('menu_scelto')} placeholder="Nome del menù a listino" /></Campo>
          </div>
          <datalist id="tipologie">{['Matrimonio', 'Cena di gala', 'Cocktail', 'Cocktail + cena placée', 'Convention', 'Brunch', 'BBQ', 'Tea party', 'Pranzo aziendale'].map((t) => <option key={t} value={t} />)}</datalist>
          <div className="grid grid-cols-3 gap-3">
            <Campo etichetta="Adulti"><Input {...numero('ospiti_adulti')} /></Campo>
            <Campo etichetta="Bambini"><Input {...numero('ospiti_bambini')} /></Campo>
            <Campo etichetta="Seggioloni"><Input {...numero('seggioloni')} /></Campo>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Campo etichetta="Pasti staff pranzo"><Input {...numero('pasti_staff_pranzo')} /></Campo>
            <Campo etichetta="Pasti staff cena"><Input {...numero('pasti_staff_cena')} /></Campo>
            <div className="col-span-2"><Campo etichetta="Note pasti staff"><Input {...testo('pasti_staff_note')} placeholder="es. cestini alle 13:00, 2 vegetariani" /></Campo></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <Campo etichetta="Riferimento"><Input {...testo('riferimento')} placeholder="es. RIF 1234" /></Campo>
            <Campo etichetta="Revisione"><Input {...testo('revisione')} placeholder="es. REV.2 del 5/10" /></Campo>
            <Campo etichetta="Compilato da"><Input {...testo('compilato_da')} /></Campo>
          </div>
        </Scheda>
      </Sezione>

      <Sezione titolo="Location, accessi e contatti">
        <Scheda className="space-y-3">
          <Campo etichetta="Indirizzo"><Input {...testo('indirizzo')} placeholder="Via, città (apre la mappa)" /></Campo>
          <Campo etichetta="Accessi, furgoni e parcheggio"><AreaTesto rows={2} {...testo('accessi')} placeholder="Ingresso fornitori, cancello, orari di scarico, dove lasciare i furgoni" /></Campo>
          <div className="grid gap-3 sm:grid-cols-3">
            <Campo etichetta="Agenzia / wedding planner"><Input {...testo('agenzia')} /></Campo>
            <Campo etichetta="Referente agenzia"><Input {...testo('agenzia_contatto')} /></Campo>
            <Campo etichetta="Telefono agenzia"><Input type="tel" {...testo('agenzia_telefono')} /></Campo>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo etichetta="Referente location"><Input {...testo('location_contatto')} /></Campo>
            <Campo etichetta="Telefono location"><Input type="tel" {...testo('location_telefono')} /></Campo>
          </div>
        </Scheda>
      </Sezione>

      <Sezione
        titolo="Programma"
        azione={
          <Select className="min-h-10 w-auto text-sm" value="" onChange={(e) => onScalettaTipo(e.target.value)} aria-label="Scaletta tipo">
            <option value="">Usa una scaletta tipo…</option>
            {SCALETTE_TIPO.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
        }
      >
        <p className="mb-2 text-sm text-slate-500">Segna “Ospiti” per i momenti dell’evento e la squadra per i lavori: lo staff potrà filtrarli.</p>
        <EditorLista<RigaScaletta>
          id="programma"
          righe={o.scaletta}
          onChange={(scaletta) => cambia({ scaletta })}
          nuova={() => ({ ora: '', attivita: '', giorno: o.scaletta[o.scaletta.length - 1]?.giorno })}
          campi={[
            { chiave: 'giorno', etichetta: 'Giorno', tipo: 'select', opzioni: GIORNI, larghezza: 'stretto' },
            { chiave: 'ora', etichetta: 'Ora', tipo: 'ora' },
            { chiave: 'attivita', etichetta: 'Attività', larghezza: 'medio' },
            { chiave: 'chi', etichetta: 'Chi', tipo: 'select', opzioni: CHI, larghezza: 'stretto' },
            { chiave: 'zona', etichetta: 'Zona', suggerimenti: nomiZone },
            { chiave: 'note', etichetta: 'Note' },
          ]}
        />
      </Sezione>

      <Sezione titolo="Spazi" extra="bel tempo e maltempo">
        <EditorLista<Spazio>
          id="spazi"
          righe={o.spazi}
          onChange={(spazi) => cambia({ spazi })}
          nuova={() => ({ momento: '', bel_tempo: '' })}
          aggiungi="+ Spazio"
          campi={[
            { chiave: 'momento', etichetta: 'Momento (es. Aperitivo)', suggerimenti: momenti },
            { chiave: 'bel_tempo', etichetta: 'Con bel tempo', suggerimenti: nomiZone },
            { chiave: 'maltempo', etichetta: 'Se piove', suggerimenti: nomiZone },
            { chiave: 'note', etichetta: 'Note' },
          ]}
        />
      </Sezione>

      <Sezione titolo="Personale">
        <div className="space-y-2">
          <Scheda className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
              <Campo etichetta="Briefing"><Input type="time" value={o.briefing_ora?.slice(0, 5) ?? ''} onChange={(e) => cambia({ briefing_ora: e.target.value || null })} /></Campo>
              <Campo etichetta="Divisa"><Input {...testo('dress_code')} placeholder="es. camicia bianca, pantalone nero, grembiule lungo" /></Campo>
            </div>
            <Campo etichetta="Regole per tutti"><AreaTesto rows={3} {...testo('regole')} placeholder="Puntualità, foglio firme, telefoni, capelli raccolti…" /></Campo>
          </Scheda>
          <p className="text-sm text-slate-500">Ranghi e squadre: orari, compito e chi ne fa parte (anche persone non ancora nell’app).</p>
          <EditorLista<Rango>
            id="ranghi"
            righe={o.ranghi}
            onChange={(ranghi) => cambia({ ranghi })}
            nuova={() => ({ nome: '' })}
            aggiungi="+ Squadra"
            campi={[
              { chiave: 'nome', etichetta: 'Squadra (es. Rango 1, Bar)' },
              { chiave: 'numero', etichetta: 'Persone', tipo: 'numero' },
              { chiave: 'arrivo', etichetta: 'Arrivo', tipo: 'ora' },
              { chiave: 'operativi', etichetta: 'Operativi', tipo: 'ora' },
              { chiave: 'fine', etichetta: 'Fine', tipo: 'ora' },
              { chiave: 'referente', etichetta: 'Referente' },
              { chiave: 'compito', etichetta: 'Compito', larghezza: 'largo' },
              { chiave: 'membri', etichetta: 'Membri', larghezza: 'largo' },
            ]}
          />
        </div>
      </Sezione>

      <Sezione titolo="Momenti del servizio">
        <p className="mb-2 text-sm text-slate-500">Aperitivo, cena, taglio torta, open bar…: ogni momento raccoglie i suoi piatti e il suo beverage.</p>
        <EditorLista<Momento>
          id="momenti"
          righe={o.momenti}
          onChange={(m) => cambia({ momenti: m })}
          nuova={() => ({ nome: '' })}
          aggiungi="+ Momento"
          campi={[
            { chiave: 'ora', etichetta: 'Ora', tipo: 'ora' },
            { chiave: 'nome', etichetta: 'Momento', suggerimenti: PORTATE },
            { chiave: 'durata', etichetta: 'Durata', larghezza: 'stretto' },
            { chiave: 'luogo', etichetta: 'Dove', suggerimenti: nomiZone },
            { chiave: 'servizio', etichetta: 'Servizio', suggerimenti: SERVIZI },
            { chiave: 'note', etichetta: 'Note', larghezza: 'largo' },
          ]}
        />
      </Sezione>

      <Sezione titolo="Menù e beverage">
        <div className="space-y-2">
          {o.menu.map((m, i) => (
            <EditorPiatto
              key={i}
              p={m}
              portate={portate}
              onChange={(campi) => cambia({ menu: cambiaRiga<Piatto>(o.menu, i, campi) })}
              onSu={() => cambia({ menu: sposta(o.menu, i, -1) })}
              onGiu={() => cambia({ menu: sposta(o.menu, i, 1) })}
              onElimina={() => cambia({ menu: togli(o.menu, i) })}
            />
          ))}
          <div className="flex flex-wrap gap-2">
            <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => cambia({ menu: [...o.menu, { portata: o.menu[o.menu.length - 1]?.portata ?? momenti[0] ?? 'Antipasti', piatto: '', allergeni: [] }] })}>+ Piatto</Bottone>
            <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => cambia({ menu: [...o.menu, { portata: o.menu[o.menu.length - 1]?.portata ?? momenti[0] ?? 'Bevande', piatto: '', allergeni: [], tipo: 'bere' }] })}>+ Bevanda o vino</Bottone>
          </div>
        </div>
      </Sezione>

      <Sezione titolo="Allergie e richieste">
        <EditorLista<Intolleranza>
          id="allergie"
          righe={o.intolleranze}
          onChange={(intolleranze) => cambia({ intolleranze })}
          nuova={() => ({ tipo: '', numero: 1 })}
          aggiungi="+ Richiesta"
          campi={[
            { chiave: 'numero', etichetta: 'N.', tipo: 'numero' },
            { chiave: 'tipo', etichetta: 'Allergia o richiesta', suggerimenti: INTOLLERANZE_COMUNI },
            { chiave: 'tavolo', etichetta: 'Tavolo', suggerimenti: o.tavoli.map((t) => t.nome).filter(Boolean) },
            { chiave: 'persona', etichetta: 'Persona' },
            { chiave: 'staff', etichetta: 'Staff', tipo: 'check' },
            { chiave: 'soluzione', etichetta: 'Soluzione (es. primo senza glutine)', larghezza: 'largo' },
          ]}
        />
      </Sezione>

      <Sezione titolo="Tavoli">
        <EditorLista<Tavolo>
          id="tavoli"
          righe={o.tavoli}
          onChange={(tavoli) => cambia({ tavoli })}
          nuova={() => ({ nome: `Tavolo ${o.tavoli.length + 1}`, pax: 8 })}
          aggiungi="+ Tavolo"
          campi={[
            { chiave: 'nome', etichetta: 'Tavolo' },
            { chiave: 'pax', etichetta: 'Pax', tipo: 'numero' },
            { chiave: 'note', etichetta: 'Note (es. sposi, 2 bambini)' },
          ]}
        />
      </Sezione>

      <Sezione titolo="Logistica location e cucina">
        <EditorLista<VoceLogistica>
          id="logistica"
          righe={o.logistica}
          onChange={(logistica) => cambia({ logistica })}
          nuova={() => ({ voce: '', valore: '' })}
          aggiungi="+ Voce"
          campi={[
            { chiave: 'voce', etichetta: 'Voce', suggerimenti: VOCI_LOGISTICA },
            { chiave: 'valore', etichetta: 'Dettaglio', larghezza: 'largo' },
          ]}
        />
      </Sezione>

      <Sezione titolo="Checklist di montaggio" azione={haZone ? <Bottone variante="secondario" className="min-h-10 text-sm" onClick={onImportaZone}>Importa dalle zone</Bottone> : undefined}>
        <Scheda className="space-y-1 p-3">
          {o.checklist.map((c, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="min-h-10 flex-1 py-2">{c.zona && <span className="text-slate-500">{c.zona}: </span>}{c.voce}</span>
              <BottoneIcona onClick={() => cambia({ checklist: togli(o.checklist, i) })} etichetta="Elimina voce">✕</BottoneIcona>
            </div>
          ))}
          <form
            className="flex gap-2 pt-1"
            onSubmit={(e) => {
              e.preventDefault()
              if (!nuovaVoce.trim()) return
              cambia({ checklist: [...o.checklist, { zona: '', voce: nuovaVoce.trim(), fatto: false }] })
              setNuovaVoce('')
            }}
          >
            <Input className="min-h-10" value={nuovaVoce} onChange={(e) => setNuovaVoce(e.target.value)} placeholder="Aggiungi una voce (es. prova audio)" />
            <Bottone type="submit" variante="secondario" className="min-h-10 text-sm" disabled={!nuovaVoce.trim()}>Aggiungi</Bottone>
          </form>
        </Scheda>
      </Sezione>

      <Sezione titolo="Note">
        <Scheda className="space-y-2">
          <AreaTesto rows={4} {...testo('note')} placeholder="Tutto il resto che lo staff deve sapere" aria-label="Note" />
          <Dettatura onTesto={(t) => cambia({ note: o.note?.trim() ? `${o.note.trimEnd()} ${t}` : t })} />
        </Scheda>
      </Sezione>

      <Sezione titolo="Allegati" extra="PDF originale, planimetrie, layout cucina">
        <Scheda className="space-y-2">
          {o.allegati.map((a) => (
            <div key={a.path} className="flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate">{a.nome}</span>
              <BottoneIcona onClick={() => onEliminaAllegato(a)} etichetta="Elimina allegato">✕</BottoneIcona>
            </div>
          ))}
          <label className={`inline-flex min-h-10 cursor-pointer items-center rounded-full px-4 text-sm font-medium ring-1 ring-slate-300 ${caricamentoAllegati ? 'opacity-50' : ''}`}>
            {caricamentoAllegati ? 'Caricamento…' : '+ Carica file'}
            <input
              type="file"
              multiple
              className="sr-only"
              accept="application/pdf,image/jpeg,image/png,image/webp,image/heic,.doc,.docx"
              disabled={caricamentoAllegati}
              onChange={(e) => {
                if (e.target.files?.length) onCaricaAllegati(e.target.files)
                e.target.value = ''
              }}
            />
          </label>
          <p className="text-xs text-slate-500">Si salvano subito e li vedono anche i collaboratori con turno confermato. Massimo 20 MB per file.</p>
        </Scheda>
      </Sezione>
    </>
  )
}

function EditorPiatto({ p, portate, onChange, onSu, onGiu, onElimina }: {
  p: Piatto
  portate: string[]
  onChange: (campi: Partial<Piatto>) => void
  onSu: () => void
  onGiu: () => void
  onElimina: () => void
}) {
  const bere = p.tipo === 'bere'
  const alternative = p.alternative ?? []
  const campo = (k: 'quantita' | 'stoviglie' | 'abbinamento' | 'a_cura_di' | 'note', etichetta: string): ReactNode => (
    <Input className="min-h-10 min-w-36 flex-1 text-sm" value={p[k] ?? ''} onChange={(e) => onChange({ [k]: e.target.value })} placeholder={etichetta} aria-label={etichetta} />
  )
  return (
    <Scheda className={`space-y-2 p-3 ${bere ? 'ring-1 ring-purple-200' : ''}`}>
      <div className="flex flex-wrap items-center gap-2">
        <Select className="min-h-10 w-40 text-sm" value={p.portata} onChange={(e) => onChange({ portata: e.target.value })} aria-label="Momento o portata">
          {portate.map((x) => <option key={x} value={x}>{x}</option>)}
        </Select>
        <Input className="min-h-10 min-w-48 flex-1" value={p.piatto} onChange={(e) => onChange({ piatto: e.target.value })} placeholder={bere ? 'Bevanda o vino' : 'Piatto'} aria-label={bere ? 'Bevanda' : 'Piatto'} />
        <div className="flex">
          <BottoneIcona onClick={onSu} etichetta="Sposta su">↑</BottoneIcona>
          <BottoneIcona onClick={onGiu} etichetta="Sposta giù">↓</BottoneIcona>
          <BottoneIcona onClick={onElimina} etichetta="Elimina">✕</BottoneIcona>
        </div>
      </div>
      {!bere && (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Allergeni di ${p.piatto || 'questo piatto'}`}>
          {ALLERGENI.map((a) => {
            const attivo = p.allergeni.includes(a.n)
            return (
              <button
                key={a.n}
                type="button"
                title={a.nome}
                aria-pressed={attivo}
                onClick={() => onChange({ allergeni: attivo ? p.allergeni.filter((x) => x !== a.n) : [...p.allergeni, a.n] })}
                className={`min-h-9 rounded-full px-2.5 text-xs ring-1 ${attivo ? 'bg-amber-500 font-semibold text-white ring-amber-500' : 'bg-white text-slate-600 ring-slate-300'}`}
              >
                {a.n} {a.breve}
              </button>
            )
          })}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {campo('quantita', bere ? 'Quantità (es. 1 bottiglia ogni 3)' : 'Quantità (es. 3 pezzi a testa)')}
        {campo('stoviglie', bere ? 'Bicchiere / attrezzatura' : 'Servito in (stoviglie)')}
        {!bere && campo('abbinamento', 'Vino abbinato')}
        {campo('a_cura_di', 'A cura di (es. cliente, fornitore)')}
        {campo('note', 'Note')}
      </div>
      {!bere && (
        <div className="space-y-1.5">
          {alternative.map((a, k) => (
            <div key={k} className="flex flex-wrap items-center gap-2 pl-3">
              <span className="text-emerald-700">↳</span>
              <Input className="min-h-10 w-20 text-sm" type="number" min={0} inputMode="numeric" value={a.numero || ''} onChange={(e) => onChange({ alternative: cambiaRiga<Alternativa>(alternative, k, { numero: Math.max(0, parseInt(e.target.value, 10) || 0) }) })} placeholder="N." aria-label="Quanti" />
              <Input className="min-h-10 w-36 text-sm" list="intolleranze-comuni-menu" value={a.per} onChange={(e) => onChange({ alternative: cambiaRiga<Alternativa>(alternative, k, { per: e.target.value }) })} placeholder="Per chi" aria-label="Per chi" />
              <Input className="min-h-10 min-w-40 flex-1 text-sm" value={a.piatto} onChange={(e) => onChange({ alternative: cambiaRiga<Alternativa>(alternative, k, { piatto: e.target.value }) })} placeholder="Piatto alternativo" aria-label="Piatto alternativo" />
              <BottoneIcona onClick={() => onChange({ alternative: togli(alternative, k) })} etichetta="Elimina alternativa">✕</BottoneIcona>
            </div>
          ))}
          <datalist id="intolleranze-comuni-menu">{INTOLLERANZE_COMUNI.map((x) => <option key={x} value={x} />)}</datalist>
          <button type="button" className="min-h-9 text-sm font-medium text-emerald-700" onClick={() => onChange({ alternative: [...alternative, { numero: 1, per: '', piatto: '' }] })}>+ Alternativa (celiaci, vegani, bambini…)</button>
        </div>
      )}
    </Scheda>
  )
}
