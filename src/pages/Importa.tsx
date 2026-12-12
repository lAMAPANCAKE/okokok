import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth, usePermessi } from '../auth/AuthProvider'
import { Avviso, Bottone, Campo, Intestazione, Scheda, Select } from '../components/ui'
import {
  campiPer,
  generaTemplate,
  leggiCsv,
  leggiXlsx,
  mappaAutomatica,
  normalizzaNomeAzienda,
  valutaAziende,
  valutaPersonale,
  type FoglioLetto,
  type Mappatura,
  type RigaValutata,
  type TipoImport,
} from '../lib/importa'
import { messaggioErrore, supabase } from '../lib/supabase'
import { oppureErrore } from '../lib/useDati'

type Fase = 'scelta' | 'anteprima' | 'esito'

interface EsitoImport {
  inseriti: number
  saltati: { numero: number; motivo: string }[]
  errori: { numero: number; motivo: string }[]
  falliti: { numero: number; motivo: string }[]
}

const ETICHETTA_TIPO: Record<TipoImport, string> = {
  personale: 'Personale (roster)',
  aziende: 'Aziende / clienti',
}

export default function Importa() {
  const [params] = useSearchParams()
  const { profilo } = useAuth()
  const { isAdmin } = usePermessi()
  const [tipo, setTipo] = useState<TipoImport>(params.get('tipo') === 'aziende' ? 'aziende' : 'personale')
  const [fase, setFase] = useState<Fase>('scelta')
  const [nomeFile, setNomeFile] = useState('')
  const [foglio, setFoglio] = useState<FoglioLetto | null>(null)
  const [mappa, setMappa] = useState<Mappatura>({})
  const [esistenti, setEsistenti] = useState<{ personale?: { emailRoster: Set<string>; emailInviti: Set<string> }; aziende?: { nomi: Set<string>; email: Set<string>; partiteIva: Set<string> } }>({})
  const [errore, setErrore] = useState('')
  const [lavoro, setLavoro] = useState(false)
  const [esito, setEsito] = useState<EsitoImport | null>(null)

  const campi = campiPer(tipo)
  const personaleBloccato = tipo === 'personale' && !isAdmin

  const valutate = useMemo(() => {
    if (!foglio) return []
    return tipo === 'personale'
      ? valutaPersonale(foglio, mappa, esistenti.personale ?? { emailRoster: new Set(), emailInviti: new Set() })
      : valutaAziende(foglio, mappa, esistenti.aziende ?? { nomi: new Set(), email: new Set(), partiteIva: new Set() })
  }, [foglio, mappa, tipo, esistenti])

  const pronte = valutate.filter((r) => r.record)
  const duplicati = valutate.filter((r) => r.duplicato)
  const conErrori = valutate.filter((r) => r.errori.length > 0)
  const obbligatoriNonMappati = campi.filter((c) => c.obbligatorio && (mappa[c.chiave] ?? -1) < 0)

  function cambiaTipo(nuovo: TipoImport) {
    setTipo(nuovo)
    setFase('scelta')
    setFoglio(null)
    setEsito(null)
    setErrore('')
  }

  async function scaricaTemplate() {
    setErrore('')
    try {
      const blob = await generaTemplate(tipo)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = tipo === 'personale' ? 'template-personale.xlsx' : 'template-aziende.xlsx'
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setErrore(messaggioErrore(e))
    }
  }

  async function caricaEsistenti(t: TipoImport) {
    if (t === 'personale') {
      const [profili, inviti] = await Promise.all([
        supabase.from('profiles').select('email'),
        supabase.from('inviti').select('email').is('accettato_il', null),
      ])
      return {
        personale: {
          emailRoster: new Set((oppureErrore(profili) as { email: string }[]).map((p) => p.email.toLowerCase())),
          emailInviti: new Set((oppureErrore(inviti) as { email: string }[]).map((p) => p.email.toLowerCase())),
        },
      }
    }
    const aziende = oppureErrore(await supabase.from('aziende').select('nome, email, partita_iva')) as {
      nome: string; email: string | null; partita_iva: string | null
    }[]
    return {
      aziende: {
        nomi: new Set(aziende.map((a) => normalizzaNomeAzienda(a.nome))),
        email: new Set(aziende.map((a) => a.email?.toLowerCase()).filter(Boolean) as string[]),
        partiteIva: new Set(aziende.map((a) => a.partita_iva).filter(Boolean) as string[]),
      },
    }
  }

  async function onFile(file: File) {
    setErrore('')
    setLavoro(true)
    try {
      const letto = file.name.toLowerCase().endsWith('.csv')
        ? leggiCsv(await file.text(), campiPer(tipo))
        : await leggiXlsx(await file.arrayBuffer(), campiPer(tipo))
      if (letto.intestazioni.length === 0 || letto.righe.length === 0) {
        setErrore('Il file sembra vuoto: serve una riga di intestazioni e almeno una riga di dati.')
        return
      }
      setEsistenti(await caricaEsistenti(tipo))
      setNomeFile(file.name)
      setFoglio(letto)
      setMappa(mappaAutomatica(campiPer(tipo), letto.intestazioni))
      setFase('anteprima')
    } catch (e) {
      setErrore(`File non leggibile: ${messaggioErrore(e)}. Usa un .xlsx o un .csv esportato da Excel o Google Fogli.`)
    } finally {
      setLavoro(false)
    }
  }

  async function importa() {
    if (!profilo) return
    setErrore('')
    setLavoro(true)
    const righe = valutate.filter((r) => r.record)
    const falliti: EsitoImport['falliti'] = []
    let inseriti = 0
    const tabella = tipo === 'personale' ? 'inviti' : 'aziende'
    const recordDi = (r: RigaValutata<unknown>) =>
      tipo === 'personale' ? { ...(r.record as object), creato_da: profilo.id } : (r.record as object)

    // Blocchi da 100; se un blocco fallisce si riprova riga per riga per isolare l'errore.
    for (let i = 0; i < righe.length; i += 100) {
      const blocco = righe.slice(i, i + 100)
      const { error } = await supabase.from(tabella).insert(blocco.map(recordDi))
      if (!error) {
        inseriti += blocco.length
        continue
      }
      for (const r of blocco) {
        const { error: errRiga } = await supabase.from(tabella).insert(recordDi(r))
        if (errRiga) falliti.push({ numero: r.numero, motivo: messaggioErrore(errRiga) })
        else inseriti++
      }
    }

    setEsito({
      inseriti,
      saltati: duplicati.map((r) => ({ numero: r.numero, motivo: r.duplicato as string })),
      errori: conErrori.map((r) => ({ numero: r.numero, motivo: r.errori.join('; ') })),
      falliti,
    })
    setFase('esito')
    setLavoro(false)
  }

  return (
    <>
      <Intestazione
        titolo="Importa da Excel"
        sottotitolo="Roster e aziende da file .xlsx o .csv, con anteprima e controllo duplicati"
        indietro={tipo === 'personale' ? '/admin/utenti' : '/crm'}
      />

      <div className="mb-4 grid grid-cols-2 gap-2" role="tablist" aria-label="Cosa importare">
        {(Object.keys(ETICHETTA_TIPO) as TipoImport[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tipo === t}
            onClick={() => cambiaTipo(t)}
            className={`min-h-12 rounded-xl px-3 text-sm font-medium ring-1 transition-colors ${
              tipo === t ? 'bg-brand-600 text-white ring-brand-600' : 'bg-white text-slate-700 ring-slate-300 hover:bg-slate-50'
            }`}
          >
            {ETICHETTA_TIPO[t]}
          </button>
        ))}
      </div>

      {errore && <div className="mb-4"><Avviso>{errore}</Avviso></div>}

      {personaleBloccato ? (
        <Avviso tipo="info">
          L’import del personale crea inviti e richiede il ruolo <strong>admin</strong>. Puoi importare le aziende, oppure chiedere a un
          amministratore di importare il roster.
        </Avviso>
      ) : fase === 'scelta' ? (
        <Scheda className="space-y-4">
          <p className="text-sm text-slate-600">
            {tipo === 'personale'
              ? 'Ogni riga diventa un invito con nome, telefono, competenze, ruolo e tariffa. All’import non parte nessuna email: gli inviti si inviano dopo, dalla pagina Utenti.'
              : 'Ogni riga diventa un’azienda nel CRM. Chi è già presente (stesso nome, email o partita IVA) viene saltato e segnalato, mai sovrascritto.'}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className={`inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl bg-brand-600 px-4 text-base font-medium text-white hover:bg-brand-700 ${lavoro ? 'pointer-events-none opacity-60' : ''}`}>
              {lavoro ? 'Lettura file…' : 'Carica file .xlsx o .csv'}
              <input
                type="file"
                accept=".xlsx,.csv"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  e.target.value = ''
                  if (f) void onFile(f)
                }}
              />
            </label>
            <Bottone variante="secondario" onClick={() => void scaricaTemplate()}>
              Scarica template Excel
            </Bottone>
          </div>
          <p className="text-xs text-slate-500">
            La prima riga del file deve contenere le intestazioni (Nome, Email, Telefono…). Le colonne vengono riconosciute in automatico e
            puoi correggerle prima di importare.
          </p>
        </Scheda>
      ) : fase === 'anteprima' && foglio ? (
        <div className="space-y-4">
          <Scheda>
            <h2 className="mb-1 font-semibold">Colonne del file: {nomeFile}</h2>
            <p className="mb-4 text-sm text-slate-500">Controlla che ogni campo punti alla colonna giusta.</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {campi.map((campo) => (
                <Campo key={campo.chiave} etichetta={`${campo.etichetta}${campo.obbligatorio ? ' *' : ''}`} aiuto={campo.aiuto}>
                  <Select
                    value={mappa[campo.chiave] ?? -1}
                    onChange={(e) => setMappa((m) => ({ ...m, [campo.chiave]: Number(e.target.value) }))}
                  >
                    <option value={-1}>— Non importare —</option>
                    {foglio.intestazioni.map((h, i) => (
                      <option key={i} value={i}>{h || `Colonna ${i + 1}`}</option>
                    ))}
                  </Select>
                </Campo>
              ))}
            </div>
            {obbligatoriNonMappati.length > 0 && (
              <div className="mt-4">
                <Avviso>Manca la colonna obbligatoria: {obbligatoriNonMappati.map((c) => c.etichetta).join(', ')}. Assegnala qui sopra per continuare.</Avviso>
              </div>
            )}
          </Scheda>

          <Scheda>
            <h2 className="mb-2 font-semibold">
              Anteprima: {pronte.length} da importare · {duplicati.length} duplicati saltati · {conErrori.length} con errori
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-2 pr-2 font-medium">Riga</th>
                    {tipo === 'personale' ? (
                      <><th className="py-2 pr-2 font-medium">Nome</th><th className="py-2 pr-2 font-medium">Email</th><th className="py-2 pr-2 font-medium">Telefono</th><th className="py-2 pr-2 font-medium">Ruolo · Tariffa</th></>
                    ) : (
                      <><th className="py-2 pr-2 font-medium">Azienda</th><th className="py-2 pr-2 font-medium">Referente</th><th className="py-2 pr-2 font-medium">Email</th><th className="py-2 pr-2 font-medium">Telefono</th></>
                    )}
                    <th className="py-2 font-medium">Esito</th>
                  </tr>
                </thead>
                <tbody>
                  {valutate.slice(0, 50).map((r) => (
                    <tr key={r.numero} className="border-b border-slate-100 align-top">
                      <td className="py-2 pr-2 text-slate-500">{r.numero}</td>
                      {tipo === 'personale' ? (
                        <>
                          <td className="py-2 pr-2">{[r.valori.nome, r.valori.cognome].filter(Boolean).join(' ') || '—'}</td>
                          <td className="py-2 pr-2">{r.valori.email || '—'}</td>
                          <td className="py-2 pr-2">{r.valori.telefono || '—'}</td>
                          <td className="py-2 pr-2">{[r.valori.ruolo, r.valori.tariffa_oraria].filter(Boolean).join(' · ') || '—'}</td>
                        </>
                      ) : (
                        <>
                          <td className="py-2 pr-2">{r.valori.nome || '—'}</td>
                          <td className="py-2 pr-2">{r.valori.referente || '—'}</td>
                          <td className="py-2 pr-2">{r.valori.email || '—'}</td>
                          <td className="py-2 pr-2">{r.valori.telefono || '—'}</td>
                        </>
                      )}
                      <td className="py-2">
                        {r.errori.length > 0 ? (
                          <span className="text-red-700">{r.errori.join('; ')}</span>
                        ) : r.duplicato ? (
                          <span className="text-amber-700">Saltata: {r.duplicato}</span>
                        ) : (
                          <span className="text-emerald-700">Pronta{r.avvisi.length > 0 ? ` (${r.avvisi.join('; ')})` : ''}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {valutate.length > 50 && <p className="mt-2 text-xs text-slate-500">Mostrate le prime 50 righe su {valutate.length}; i conteggi sopra le includono tutte.</p>}
          </Scheda>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Bottone caricamento={lavoro} disabled={pronte.length === 0 || obbligatoriNonMappati.length > 0} onClick={() => void importa()}>
              Importa {pronte.length} {tipo === 'personale' ? 'collaboratori' : 'aziende'}
            </Bottone>
            <Bottone variante="fantasma" onClick={() => cambiaTipo(tipo)}>Cambia file</Bottone>
          </div>
          {tipo === 'personale' && (
            <p className="text-xs text-slate-500">Nessuna email parte adesso: trovi gli inviti in attesa nella pagina Utenti, da lì li invii quando vuoi.</p>
          )}
        </div>
      ) : esito ? (
        <Scheda className="space-y-4">
          <h2 className="font-semibold">Import completato</h2>
          <ul className="space-y-1 text-sm">
            <li><strong>{esito.inseriti}</strong> {tipo === 'personale' ? 'inviti creati' : 'aziende inserite'}</li>
            <li><strong>{esito.saltati.length}</strong> duplicati saltati</li>
            <li><strong>{esito.errori.length}</strong> righe con errori, non importate</li>
            {esito.falliti.length > 0 && <li><strong>{esito.falliti.length}</strong> righe rifiutate dal database</li>}
          </ul>
          {[...esito.saltati, ...esito.errori, ...esito.falliti].length > 0 && (
            <ul className="max-h-64 space-y-1 overflow-y-auto text-sm text-slate-600">
              {esito.saltati.map((s) => <li key={`s${s.numero}`}>Riga {s.numero}: saltata — {s.motivo}</li>)}
              {esito.errori.map((s) => <li key={`e${s.numero}`}>Riga {s.numero}: {s.motivo}</li>)}
              {esito.falliti.map((s) => <li key={`f${s.numero}`}>Riga {s.numero}: {s.motivo}</li>)}
            </ul>
          )}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to={tipo === 'personale' ? '/admin/utenti' : '/crm'}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-brand-600 px-4 text-base font-medium text-white hover:bg-brand-700"
            >
              {tipo === 'personale' ? 'Vai agli inviti in attesa' : 'Vai al CRM'}
            </Link>
            <Bottone variante="secondario" onClick={() => cambiaTipo(tipo)}>Importa un altro file</Bottone>
          </div>
        </Scheda>
      ) : null}
    </>
  )
}
