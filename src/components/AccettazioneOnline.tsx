import { useEffect, useState } from 'react'
import { formatData, formatEuro, formatPercentuale, isoGiorno } from '../lib/format'
import { messaggioErrore, supabase } from '../lib/supabase'
import type { AccettazionePreventivo, Azienda, Impostazioni, LinkPreventivo, Preventivo, RichiestaPagamento, TotaliPreventivo } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'
import { Avviso, Bottone, Campo, Input, Scheda } from './ui'

const urlLink = (token: string) => `${window.location.origin}${import.meta.env.BASE_URL}p/${token}`
const dataOra = (iso: string) =>
  new Date(iso).toLocaleString('it-IT', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

/** Il link scade a mezzanotte: mostro l'ultimo giorno utile */
const ultimoGiorno = (iso: string) => new Date(new Date(iso).getTime() - 1000).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' })

const ETICHETTA_LINK: Record<LinkPreventivo['stato'], string> = {
  attivo: 'Link attivo',
  accettato: 'Accettato dal cliente',
  rifiutato: 'Rifiutato dal cliente',
  scaduto: 'Link scaduto',
  revocato: 'Link revocato',
}

/**
 * Pannello "Accettazione online" nel dettaglio preventivo: genera il link pubblico,
 * mostra firma e dati dell'accettazione, segue l'acconto via bonifico.
 * Il link si vede solo appena generato (in database c'è solo l'hash del token).
 */
export function AccettazioneOnline({
  p, totali, imp, azienda, modificato, onCambiato,
}: {
  p: Preventivo
  totali: TotaliPreventivo
  imp: Impostazioni
  azienda: Azienda
  modificato: boolean
  onCambiato: () => void
}) {
  const [acconto, setAcconto] = useState(String(p.acconto_pct ?? imp.acconto_pct_default ?? 30))
  const [scadenza, setScadenza] = useState(p.valido_fino && p.valido_fino > isoGiorno(new Date()) ? p.valido_fino : '')
  const [nuovo, setNuovo] = useState<{ token: string; scade_il: string } | null>(null)
  const [copiato, setCopiato] = useState(false)
  const [errore, setErrore] = useState('')
  const [lavoro, setLavoro] = useState(false)
  const [firmaUrl, setFirmaUrl] = useState<string | null>(null)

  const { dati, ricarica } = useDati(async () => {
    const [link, acc, pag] = await Promise.all([
      supabase.from('link_preventivo').select('id, preventivo_id, scade_il, stato, created_at').eq('preventivo_id', p.id).order('created_at', { ascending: false }).limit(1).maybeSingle(),
      supabase.from('accettazioni_preventivo').select('*').eq('preventivo_id', p.id).order('created_at', { ascending: false }).limit(1).maybeSingle(),
      supabase.from('richieste_pagamento').select('*').eq('preventivo_id', p.id).eq('tipo', 'acconto').order('created_at', { ascending: false }).limit(1).maybeSingle(),
    ])
    return {
      link: oppureErrore(link) as LinkPreventivo | null,
      acc: oppureErrore(acc) as AccettazionePreventivo | null,
      pag: oppureErrore(pag) as RichiestaPagamento | null,
    }
  }, [p.id, p.stato])

  const firmaPath = dati?.acc?.firma_path
  useEffect(() => {
    if (!firmaPath) return
    let attivo = true
    void supabase.storage.from('firme').createSignedUrl(firmaPath, 600).then(({ data }) => attivo && setFirmaUrl(data?.signedUrl ?? null))
    return () => { attivo = false }
  }, [firmaPath])

  if (!dati) return null
  const { link, pag } = dati
  // L'esito mostrato è quello dell'ultimo link (dopo un rifiuto si può rimandare)
  const acc = dati.acc && link && dati.acc.link_id === link.id ? dati.acc : null
  const linkAttivo = link?.stato === 'attivo' && new Date(link.scade_il) > new Date() ? link : null
  const puoGenerare = p.stato === 'bozza' || p.stato === 'inviato'
  const pct = Number(acconto.replace(',', '.'))
  const importoAcconto = Number.isFinite(pct) ? Math.round(Number(totali.totale) * pct) / 100 : 0
  const margineBasso = imp.soglia_margine_avviso !== null && totali.margine_pct !== null && Number(totali.margine_pct) < Number(imp.soglia_margine_avviso)

  async function genera() {
    setErrore('')
    if (!(pct >= 0 && pct <= 100)) return setErrore('Acconto: una percentuale tra 0 e 100')
    if (Number(totali.voci) === 0) return setErrore('Aggiungi almeno una voce prima di generare il link')
    if (pct > 0 && !imp.iban_pagamenti) return setErrore('Manca l’IBAN per l’acconto: aggiungilo in Impostazioni oppure metti acconto 0%')
    if (p.stato === 'bozza' && !confirm('Il preventivo passerà a “inviato” e voci e prezzi non saranno più modificabili. Continuare?')) return
    if (linkAttivo && !confirm('Il link già mandato smetterà di funzionare. Generarne uno nuovo?')) return
    setLavoro(true)
    const { data, error } = await supabase.rpc('crea_link_preventivo', { p_preventivo: p.id, p_acconto_pct: pct, p_scade_il: scadenza || null })
    setLavoro(false)
    if (error) return setErrore(messaggioErrore(error))
    const riga = (Array.isArray(data) ? data[0] : data) as { token: string; scade_il: string }
    setNuovo({ token: riga.token, scade_il: riga.scade_il })
    setCopiato(false)
    await ricarica()
    onCambiato()
  }

  async function revoca() {
    if (!linkAttivo || !confirm('Revocare il link? Il cliente non potrà più accettare da quell’indirizzo.')) return
    setErrore('')
    const { error } = await supabase.from('link_preventivo').update({ stato: 'revocato' }).eq('id', linkAttivo.id)
    if (error) return setErrore(messaggioErrore(error))
    setNuovo(null)
    await ricarica()
  }

  async function copia(url: string) {
    try {
      await navigator.clipboard.writeText(url)
      setCopiato(true)
    } catch {
      setErrore('Non riesco a copiare: tieni premuto sul link per copiarlo')
    }
  }

  async function bonificoRicevuto(ricevuto: boolean) {
    if (!pag) return
    if (ricevuto && !confirm(`Confermi di aver ricevuto il bonifico di ${formatEuro(pag.importo)}?`)) return
    setErrore('')
    const { error } = await supabase.from('richieste_pagamento').update({ stato: ricevuto ? 'pagata' : 'in_attesa' }).eq('id', pag.id)
    if (error) return setErrore(messaggioErrore(error))
    await ricarica()
  }

  const url = nuovo ? urlLink(nuovo.token) : null
  const testoMessaggio = url
    ? `Buongiorno, ecco il preventivo ${p.numero} “${p.titolo}”. Può leggerlo e accettarlo online qui: ${url}`
    : ''

  return (
    <Scheda className="mb-4 space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">Accettazione online</h2>
        {link && <span className="text-[13px] text-slate-500">{ETICHETTA_LINK[link.stato === 'attivo' && !linkAttivo ? 'scaduto' : link.stato]}</span>}
      </div>

      {/* Esito dato dal cliente */}
      {acc && (
        <div className={`rounded-xl p-3 text-sm ${acc.esito === 'accettato' ? 'bg-green-50 text-green-900' : 'bg-red-50 text-red-900'}`}>
          <p className="font-medium">
            {acc.esito === 'accettato' ? 'Firmato' : 'Rifiutato'} da {acc.nome_firmatario} il {dataOra(acc.created_at)}
          </p>
          {acc.email_firmatario && <p>{acc.email_firmatario}</p>}
          {acc.motivo_rifiuto && <p className="mt-1">Motivo: {acc.motivo_rifiuto}</p>}
          {firmaUrl && <img src={firmaUrl} alt={`Firma di ${acc.nome_firmatario}`} className="mt-2 h-24 rounded-lg bg-white p-1 ring-1 ring-black/5" />}
          <p className="mt-2 text-xs opacity-70">
            {acc.ip && `IP ${acc.ip} · `}impronta del documento firmato {acc.snapshot_hash.slice(0, 12)}…
          </p>
        </div>
      )}

      {/* Acconto via bonifico */}
      {pag && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm">
          <div>
            <p className="font-medium">Acconto {formatEuro(pag.importo)}</p>
            <p className="text-slate-500">
              {pag.stato === 'pagata' ? `Bonifico ricevuto il ${formatData(pag.pagata_il!, { day: 'numeric', month: 'short', year: 'numeric' })}` : 'In attesa del bonifico'}
            </p>
          </div>
          {pag.stato === 'in_attesa' && <Bottone className="min-h-10 text-sm" onClick={() => void bonificoRicevuto(true)}>Bonifico ricevuto</Bottone>}
          {pag.stato === 'pagata' && <Bottone variante="fantasma" className="min-h-10 text-sm" onClick={() => void bonificoRicevuto(false)}>Annulla conferma</Bottone>}
        </div>
      )}

      {/* Link appena generato: si vede solo ora */}
      {url && nuovo && (
        <div className="space-y-2 rounded-xl bg-brand-50 p-3 text-sm">
          <p className="font-medium text-brand-800">Link pronto · valido fino al {ultimoGiorno(nuovo.scade_il)} compreso</p>
          <p className="break-all rounded-lg bg-white p-2 font-mono text-[12px] text-slate-700 ring-1 ring-black/5">{url}</p>
          <div className="flex flex-wrap gap-2">
            <Bottone className="min-h-10 text-sm" onClick={() => void copia(url)}>{copiato ? 'Copiato ✓' : 'Copia link'}</Bottone>
            {typeof navigator.share === 'function' && (
              <Bottone variante="secondario" className="min-h-10 text-sm" onClick={() => void navigator.share({ title: `Preventivo ${p.numero}`, text: testoMessaggio }).catch(() => {})}>
                Condividi…
              </Bottone>
            )}
            {azienda.email && (
              <a
                className="premibile inline-flex min-h-10 items-center rounded-full bg-slate-200/70 px-4 text-sm font-medium text-slate-900"
                href={`mailto:${azienda.email}?subject=${encodeURIComponent(`Preventivo ${p.numero}`)}&body=${encodeURIComponent(testoMessaggio)}`}
              >
                Email
              </a>
            )}
          </div>
          <p className="text-xs text-slate-500">
            Copialo adesso: per sicurezza non viene salvato e non si potrà rivedere. Se lo perdi, generane uno nuovo.
          </p>
        </div>
      )}

      {!url && linkAttivo && (
        <p className="text-sm text-slate-600">
          Il cliente ha un link valido fino al {ultimoGiorno(linkAttivo.scade_il)} compreso. Il link non si può rivedere: se non l’hai copiato, generane uno nuovo (il vecchio smetterà di funzionare).
        </p>
      )}

      {/* Generazione */}
      {puoGenerare && (
        <div className="space-y-3">
          {!link && (
            <p className="text-sm text-slate-600">
              Il cliente riceve un link: legge il preventivo, firma col dito e vede come pagare l’acconto. Nessun account richiesto.
            </p>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Campo etichetta="Acconto %" aiuto={pct > 0 ? `= ${formatEuro(importoAcconto)}` : 'Nessun acconto'}>
              <Input inputMode="decimal" value={acconto} onChange={(e) => setAcconto(e.target.value)} />
            </Campo>
            <Campo etichetta="Valido fino al">
              <Input type="date" min={isoGiorno(new Date())} value={scadenza} onChange={(e) => setScadenza(e.target.value)} />
            </Campo>
          </div>
          {margineBasso && (
            <Avviso tipo="info">
              Margine {formatPercentuale(totali.margine_pct)}: sotto la soglia del {formatPercentuale(imp.soglia_margine_avviso)} impostata. Controlla prezzi e costi prima di mandarlo.
            </Avviso>
          )}
          <div className="flex flex-wrap gap-2">
            <Bottone className="min-h-10 text-sm" caricamento={lavoro} disabled={modificato} onClick={() => void genera()}>
              {linkAttivo ? 'Genera nuovo link' : 'Genera link di accettazione'}
            </Bottone>
            {linkAttivo && <Bottone variante="fantasma" className="min-h-10 text-sm text-red-700" onClick={() => void revoca()}>Revoca link</Bottone>}
          </div>
          {modificato && <p className="text-xs text-amber-700">Salva le modifiche prima di generare il link.</p>}
        </div>
      )}

      {errore && <Avviso>{errore}</Avviso>}
    </Scheda>
  )
}
