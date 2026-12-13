// "Da fare" (cose da approvare, pagare, verificare) e "Commerciale" (preventivi, follow-up,
// clienti): stanno nella tendina laterale sul telefono e sotto il calendario su schermi larghi.
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthProvider'
import { Conteggio } from './Conteggio'
import { sale } from '../lib/animazioni'
import { formatEuro, isoGiorno, oggiIso } from '../lib/format'
import { supabase } from '../lib/supabase'
import { ETICHETTA_PIPELINE, type StatoPipeline } from '../lib/types'
import { oppureErrore, useDati } from '../lib/useDati'

export function DaFare({ isAdmin }: { isAdmin: boolean }) {
  const { profilo } = useAuth()
  const { dati } = useDati(async () => {
    const conta = async (q: PromiseLike<{ count: number | null; error: unknown }>) => {
      const r = await q
      if (r.error) throw r.error
      return r.count ?? 0
    }
    let rimborsiQ = supabase.from('rimborsi').select('id', { count: 'exact', head: true }).eq('stato', 'richiesto')
    if (!isAdmin) rimborsiQ = rimborsiQ.neq('collaboratore_id', profilo!.id)
    const rimborsi = await conta(rimborsiQ)
    if (!isAdmin) return { rimborsi, verifica: 0, scadenze: 0, daPagare: 0, daAttivare: 0, invitiAperti: 0, fattureScadute: 0, importoScaduto: 0 }
    const [verifica, scadenze, saldi, daAttivare, scadute, invitiAperti] = await Promise.all([
      conta(supabase.from('documenti').select('id', { count: 'exact', head: true }).eq('stato_verifica', 'in_verifica')),
      conta(supabase.from('documenti_validita').select('id', { count: 'exact', head: true }).eq('piu_recente', true).neq('stato_verifica', 'rifiutato').in('validita', ['in_scadenza', 'scaduto'])),
      supabase.from('saldi').select('saldo').gt('saldo', 0),
      // Include chi si è registrato da solo e attende l'abilitazione
      conta(supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('attivo', false)),
      supabase.from('fatture_stato').select('residuo').eq('stato', 'scaduta'),
      conta(supabase.from('inviti').select('id', { count: 'exact', head: true }).is('accettato_il', null)),
    ])
    const daPagare = (oppureErrore(saldi) as { saldo: number }[]).reduce((s, r) => s + Number(r.saldo), 0)
    const righeScadute = oppureErrore(scadute) as { residuo: number }[]
    const importoScaduto = righeScadute.reduce((s, r) => s + Number(r.residuo), 0)
    return { rimborsi, verifica, scadenze, daPagare, daAttivare, invitiAperti, fattureScadute: righeScadute.length, importoScaduto }
  }, [isAdmin, profilo?.id])

  if (!dati) return null
  const voci = [
    { to: '/rimborsi', testo: 'Rimborsi da approvare', valore: String(dati.rimborsi), attivo: dati.rimborsi > 0 },
    ...(isAdmin
      ? [
          { to: '/documenti', testo: 'Documenti da verificare', valore: String(dati.verifica), attivo: dati.verifica > 0 },
          { to: '/documenti', testo: 'Documenti in scadenza (30 gg)', valore: String(dati.scadenze), attivo: dati.scadenze > 0 },
          { to: '/compensi', testo: 'Saldi da pagare', valore: formatEuro(dati.daPagare), attivo: dati.daPagare > 0 },
          {
            to: '/fatture',
            testo: dati.fattureScadute ? `Fatture scadute da incassare (${dati.fattureScadute})` : 'Fatture scadute da incassare',
            valore: formatEuro(dati.importoScaduto),
            attivo: dati.importoScaduto > 0,
          },
          { to: '/admin/utenti#non-attivi', testo: 'Account non attivi da controllare', valore: String(dati.daAttivare), attivo: dati.daAttivare > 0 },
          { to: '/admin/utenti', testo: 'Inviti in attesa', valore: String(dati.invitiAperti), attivo: dati.invitiAperti > 0 },
        ]
      : []),
  ]
  // Solo quello che chiede davvero un'azione: le righe a zero non servono
  const attive = voci.filter((v) => v.attivo)
  return (
    <section ref={sale}>
      <h2 className="mb-2.5 text-[20px] font-bold">Da fare</h2>
      {attive.length === 0 ? (
        <p className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3.5 text-[15px] text-slate-700 shadow-sm"><span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#34c759] text-[11px] text-white" aria-hidden="true">✓</span>Tutto in ordine: niente da approvare, pagare o verificare.</p>
      ) : (
      <ul className="overflow-hidden rounded-2xl bg-white shadow-sm">
        {attive.map((v) => (
          <li key={v.testo}>
            <Link to={v.to} className="flex min-h-12 items-center justify-between gap-3 pl-4 transition-colors hover:bg-slate-50 active:bg-slate-100">
              <span className="flex min-h-12 flex-1 items-center justify-between gap-3 border-b border-slate-200 py-3 pr-4 [li:last-child_&]:border-b-0">
                <span className="text-[15px]">{v.testo}</span>
                <span className="flex items-center gap-2 text-[15px] text-slate-500 tabular-nums">{v.valore}<span aria-hidden="true" className="text-slate-300">›</span></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      )}
    </section>
  )
}

export function Commerciale() {
  const oggi = oggiIso()
  const fraSette = isoGiorno(new Date(Date.now() + 7 * 86400000))
  const { dati } = useDati(async () => {
    const [aperti, followup, aziende] = await Promise.all([
      supabase.from('preventivi').select('id').eq('stato', 'inviato'),
      supabase.from('followup').select('data').is('completato_il', null).lte('data', fraSette),
      supabase.from('aziende').select('stato_pipeline'),
    ])
    const idAperti = (oppureErrore(aperti) as { id: string }[]).map((p) => p.id)
    const totali = idAperti.length ? (oppureErrore(await supabase.from('preventivi_totali').select('imponibile').in('preventivo_id', idAperti)) as { imponibile: number }[]) : []
    const fu = oppureErrore(followup) as { data: string }[]
    const pipeline = {} as Record<StatoPipeline, number>
    for (const a of oppureErrore(aziende) as { stato_pipeline: StatoPipeline }[]) pipeline[a.stato_pipeline] = (pipeline[a.stato_pipeline] ?? 0) + 1
    return {
      aperti: idAperti.length,
      valore: totali.reduce((s, t) => s + Number(t.imponibile), 0),
      followupDovuti: fu.filter((f) => f.data <= oggi).length,
      followupSettimana: fu.filter((f) => f.data > oggi).length,
      pipeline,
    }
  }, [oggi, fraSette])

  if (!dati) return null
  return (
    <section ref={sale}>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-[20px] font-bold">Commerciale</h2>
        <Link to="/crm" className="inline-flex min-h-11 items-center text-[15px] text-brand-600 hover:underline">Clienti →</Link>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Link to="/preventivi" className="premibile rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
          <p className="text-[13px] font-medium text-slate-500">Preventivi aperti</p>
          <p className="mt-1 text-[28px] leading-tight font-semibold tracking-tight tabular-nums"><Conteggio valore={dati.aperti} /></p>
          <p className="text-xs text-slate-500">{formatEuro(dati.valore)} + IVA</p>
        </Link>
        <Link to="/crm" className="premibile rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
          <p className="text-[13px] font-medium text-slate-500">Follow-up</p>
          <p className={`mt-1 text-[28px] leading-tight font-semibold tracking-tight tabular-nums ${dati.followupDovuti > 0 ? 'text-orange-600' : ''}`}><Conteggio valore={dati.followupDovuti} /></p>
          <p className="text-xs text-slate-500">da fare oggi · {dati.followupSettimana} in settimana</p>
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(Object.keys(ETICHETTA_PIPELINE) as StatoPipeline[]).map((s) => (
          <span key={s} className="rounded-full bg-white px-3 py-1 text-[13px] text-slate-600 shadow-sm">
            {ETICHETTA_PIPELINE[s]} <span className="font-semibold text-slate-900 tabular-nums">{dati.pipeline[s] ?? 0}</span>
          </span>
        ))}
      </div>
    </section>
  )
}

