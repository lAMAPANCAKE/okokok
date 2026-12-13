import { Link } from 'react-router-dom'
import { useAuth, usePermessi } from '../auth/AuthProvider'
import { Tessera } from '../components/aree'
import { ConteggioEuro } from '../components/Conteggio'
import { useEntrata } from '../lib/animazioni'
import { AREE } from '../lib/aree'
import { Avviso, Caricamento, Statistica, Vuoto } from '../components/ui'
import CalendarioEventi from '../components/CalendarioEventi'
import { formatData, formatEuro, formatOre, oggiIso } from '../lib/format'
import { supabase } from '../lib/supabase'
import { Commerciale, DaFare } from '../components/RiepilogoStaff'
import { oppureErrore, useDati } from '../lib/useDati'
import { SchedaTurno, type TurnoConEvento } from './MieiTurni'

const SOTTO_I_RIQUADRI = ':scope > :not([aria-label="Accesso rapido"])'

function saluto() {
  const h = new Date().getHours()
  return h < 13 ? 'Buongiorno' : h < 18 ? 'Buon pomeriggio' : 'Buonasera'
}

export default function Dashboard() {
  const { profilo } = useAuth()
  const { isStaff } = usePermessi()
  return (
    <>
      <header className="mb-6 pt-2">
        <p className="text-[13px] font-semibold tracking-wide text-slate-500 uppercase">
          {formatData(oggiIso(), { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h1 className="mt-0.5 text-[34px] leading-[1.1] font-bold md:text-[40px]">
          {saluto()}, {profilo?.nome || 'benvenuto'}.
        </h1>
      </header>
      {isStaff ? <DashboardStaff /> : <DashboardCollaboratore />}
    </>
  )
}

/** Riquadri per entrare nelle aree principali, con un numero quando c'è qualcosa da guardare */
function AccessoRapido({ chiavi, badge = {} }: { chiavi: string[]; badge?: Record<string, { valore: number; allerta?: boolean }> }) {
  const { isStaff, isAdmin } = usePermessi()
  const entrata = useEntrata<HTMLElement>()
  const aree = chiavi.map((k) => AREE.find((a) => a.chiave === k)).filter((a) => a && a.visibile({ isStaff, isAdmin }))
  return (
    <section ref={entrata} aria-label="Accesso rapido" className="grid grid-cols-3 gap-3">
      {aree.map((a) => a && (
        <Tessera key={a.chiave} to={a.to} icona={a.icona} colore={a.colore} etichetta={a.etichetta}
          badge={badge[a.chiave]?.valore || undefined} allerta={badge[a.chiave]?.allerta} />
      ))}
    </section>
  )
}

function DashboardCollaboratore() {
  const { profilo } = useAuth()
  const oggi = oggiIso()
  const inizioMese = oggi.slice(0, 8) + '01'

  const { dati, errore, caricamento, ricarica } = useDati(async () => {
    const [prossimi, mese, documenti, mancanti, saldo] = await Promise.all([
      supabase.from('turni').select('*, eventi(nome, luogo, note, cliente, punto_ritrovo, ora_ritrovo, divisa, referente)').eq('collaboratore_id', profilo!.id).gte('data', oggi).in('stato', ['proposto', 'confermato']).order('data').order('ora_inizio').limit(10),
      supabase.from('turni').select('ore_totali, compenso_lordo').eq('collaboratore_id', profilo!.id).eq('stato', 'completato').gte('data', inizioMese),
      supabase.from('documenti_validita').select('validita').eq('collaboratore_id', profilo!.id).eq('piu_recente', true),
      supabase.from('documenti_mancanti').select('tipo').eq('collaboratore_id', profilo!.id),
      supabase.from('saldi').select('saldo').eq('collaboratore_id', profilo!.id).maybeSingle(),
    ])
    const righeMese = oppureErrore(mese) as { ore_totali: number; compenso_lordo: number }[]
    const validita = (oppureErrore(documenti) as { validita: string }[]).map((d) => d.validita)
    return {
      prossimi: oppureErrore(prossimi) as TurnoConEvento[],
      ore: righeMese.reduce((s, r) => s + Number(r.ore_totali ?? 0), 0),
      compenso: righeMese.reduce((s, r) => s + Number(r.compenso_lordo ?? 0), 0),
      documentiDaSistemare: validita.filter((v) => v !== 'valido').length + (oppureErrore(mancanti) as unknown[]).length,
      saldo: Number((oppureErrore(saldo) as { saldo: number } | null)?.saldo ?? 0),
    }
  }, [profilo?.id, oggi])

  // Sotto i riquadri (che entrano per conto loro) il resto della pagina sale in sequenza
  const entrata = useEntrata<HTMLDivElement>(!caricamento && !!dati, SOTTO_I_RIQUADRI)

  if (caricamento) return <Caricamento />
  if (errore || !dati) return <Avviso>{errore}</Avviso>

  const daConfermare = dati.prossimi.filter((t) => t.stato === 'proposto')
  const prossimo = dati.prossimi.find((t) => t.stato === 'confermato')

  return (
    <div ref={entrata} className="space-y-6">
      <AccessoRapido
        chiavi={['turni', 'disponibilita', 'compensi', 'documenti', 'rimborsi', 'profilo']}
        badge={{ turni: { valore: daConfermare.length, allerta: true }, documenti: { valore: dati.documentiDaSistemare, allerta: true } }}
      />
      {dati.documentiDaSistemare > 0 && (
        <Link to="/documenti" className="block premibile rounded-2xl bg-orange-50 p-4">
          <p className="text-[15px] font-semibold text-orange-900">Documenti da sistemare: {dati.documentiDaSistemare}</p>
          <p className="text-sm text-orange-800">Mancanti, in scadenza, scaduti o rifiutati. Tocca per aggiornarli →</p>
        </Link>
      )}
      {daConfermare.length > 0 && (
        <section>
          <h2 className="mb-2.5 text-[20px] font-bold">Turni da confermare ({daConfermare.length})</h2>
          <ul className="space-y-3">
            {daConfermare.map((t) => (
              <li key={t.id}><SchedaTurno turno={t} onRisposto={() => void ricarica()} /></li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-2.5 text-[20px] font-bold">Prossimo turno</h2>
        {prossimo ? <SchedaTurno turno={prossimo} /> : <Vuoto titolo="Nessun turno confermato in programma" />}
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
          <Link to="/turni" className="inline-flex min-h-11 items-center underline-offset-2 hover:underline">Vedi tutti i turni →</Link>
          <Link to="/disponibilita" className="inline-flex min-h-11 items-center underline-offset-2 hover:underline">Segna quando non sei disponibile →</Link>
        </div>
      </section>

      <section>
        <h2 className="mb-2.5 text-[20px] font-bold">Questo mese</h2>
        <div className="grid grid-cols-2 gap-3">
          <Statistica etichetta="Ore lavorate" valore={formatOre(dati.ore)} />
          <Statistica etichetta="Compenso lordo" valore={formatEuro(dati.compenso)} />
        </div>
        <Link to="/compensi" className="mt-3 flex items-center justify-between premibile rounded-2xl bg-white p-4 shadow-sm hover:shadow-md">
          <span className="text-sm text-slate-600">Saldo da ricevere</span>
          <ConteggioEuro valore={dati.saldo} daZero className="text-lg font-semibold tabular-nums" />
        </Link>
      </section>
    </div>
  )
}

function DashboardStaff() {
  const { isAdmin } = usePermessi()
  return (
    <div className="space-y-6">
      <CalendarioEventi />
      {/* Sul telefono "Da fare" e "Commerciale" stanno nella tendina a sinistra (☰) */}
      <div className="hidden space-y-6 md:block">
        <DaFare isAdmin={isAdmin} />
        <Commerciale />
      </div>
    </div>
  )
}
