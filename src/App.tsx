import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth, usePermessi } from './auth/AuthProvider'
import { Layout } from './components/Layout'
import { Avviso, Bottone, Caricamento } from './components/ui'
import { configurato } from './lib/supabase'
import Login, { GuscioAuth } from './pages/auth/Login'
import Dashboard from './pages/Dashboard'

// Le schermate si scaricano solo quando servono: il primo caricamento resta
// leggero anche con poca rete. Nel pacchetto principale restano solo Login
// (prima schermata da sloggati, contiene anche GuscioAuth usato qui sotto)
// e Dashboard (home dopo l'accesso).
const Benvenuto = lazy(() => import('./pages/auth/Benvenuto'))
const RecuperaPassword = lazy(() => import('./pages/auth/RecuperaPassword'))
const Registrati = lazy(() => import('./pages/auth/Registrati'))
const ReimpostaPassword = lazy(() => import('./pages/auth/ReimpostaPassword'))
const Compensi = lazy(() => import('./pages/Compensi'))
const EventoDettaglio = lazy(() => import('./pages/eventi/EventoDettaglio'))
const Eventi = lazy(() => import('./pages/eventi/Eventi'))
const ModuloEvento = lazy(() => import('./pages/eventi/ModuloEvento'))
const DisponibilitaPersonale = lazy(() => import('./pages/DisponibilitaPersonale'))
const GruppoLavoro = lazy(() => import('./pages/eventi/GruppoLavoro'))
const ListaCarico = lazy(() => import('./pages/eventi/ListaCarico'))
const DocumentiEvento = lazy(() => import('./pages/eventi/DocumentiEvento'))
const OrdineServizio = lazy(() => import('./pages/eventi/OrdineServizio'))
const AziendaDettaglio = lazy(() => import('./pages/crm/AziendaDettaglio'))
const Aziende = lazy(() => import('./pages/crm/Aziende'))
const ModuloAzienda = lazy(() => import('./pages/crm/ModuloAzienda'))
const Disponibilita = lazy(() => import('./pages/Disponibilita'))
const Documenti = lazy(() => import('./pages/Documenti'))
const Personale = lazy(() => import('./pages/Personale'))
const Report = lazy(() => import('./pages/Report'))
const Menu = lazy(() => import('./pages/Menu'))
const PreventivoDettaglio = lazy(() => import('./pages/preventivi/PreventivoDettaglio'))
const NuovoPreventivo = lazy(() =>
  import('./pages/preventivi/PreventivoDettaglio').then((m) => ({ default: m.NuovoPreventivo })),
)
const Preventivi = lazy(() => import('./pages/preventivi/Preventivi'))
const SopralluogoDettaglio = lazy(() => import('./pages/sopralluoghi/SopralluogoDettaglio'))
const NuovoSopralluogo = lazy(() =>
  import('./pages/sopralluoghi/SopralluogoDettaglio').then((m) => ({ default: m.NuovoSopralluogo })),
)
const ZonaDettaglio = lazy(() => import('./pages/sopralluoghi/ZonaDettaglio'))
const Sopralluoghi = lazy(() => import('./pages/sopralluoghi/Sopralluoghi'))
const MieiTurni = lazy(() => import('./pages/MieiTurni'))
const Notifiche = lazy(() => import('./pages/Notifiche'))
const Rimborsi = lazy(() => import('./pages/Rimborsi'))
const Profilo = lazy(() => import('./pages/Profilo'))
const Impostazioni = lazy(() => import('./pages/admin/Impostazioni'))
const Utenti = lazy(() => import('./pages/admin/Utenti'))
const Fatture = lazy(() => import('./pages/fatture/Fatture'))
const FatturaDettaglio = lazy(() => import('./pages/fatture/FatturaDettaglio'))
const ModuloFattura = lazy(() => import('./pages/fatture/ModuloFattura'))

// L'editor 3D (three.js) si scarica solo quando serve
const Allestimento3D = lazy(() => import('./pages/sopralluoghi/Allestimento3D'))
// L'import Excel (ExcelJS) si scarica solo quando serve
const Importa = lazy(() => import('./pages/Importa'))
const Copertura = lazy(() => import('./pages/Copertura'))
const GruppiPersonale = lazy(() => import('./pages/GruppiPersonale'))
const Attrezzature = lazy(() => import('./pages/Attrezzature'))
const PreventivoPubblico = lazy(() => import('./pages/pubblico/PreventivoPubblico'))

function Protetta({ children }: { children: ReactNode }) {
  const { session, profilo, caricamento, recuperoPassword, esci } = useAuth()
  const location = useLocation()

  if (caricamento) return <Caricamento />
  if (!session) return <Navigate to="/login" replace state={{ da: location.pathname }} />
  if (recuperoPassword) return <Navigate to="/reimposta-password" replace />
  if (!profilo || !profilo.attivo) {
    return (
      <GuscioAuth titolo="Account non attivo">
        <div className="space-y-4">
          <Avviso tipo="info">Il tuo account non è ancora attivo: l’amministrazione deve abilitarlo. Riprova più tardi o contattala.</Avviso>
          <Bottone variante="secondario" className="w-full" onClick={() => void esci()}>
            Esci
          </Bottone>
        </div>
      </GuscioAuth>
    )
  }
  if (!profilo.profilo_completo) return <Navigate to="/benvenuto" replace />
  return <>{children}</>
}

function SoloStaff({ children }: { children: ReactNode }) {
  return usePermessi().isStaff ? <>{children}</> : <Navigate to="/" replace />
}

function SoloAdmin({ children }: { children: ReactNode }) {
  return usePermessi().isAdmin ? <>{children}</> : <Navigate to="/" replace />
}

/** Documenti personali: proprietario e admin, non i responsabili (GDPR) */
function DocumentiConsentiti({ children }: { children: ReactNode }) {
  const { isStaff, isAdmin } = usePermessi()
  return !isStaff || isAdmin ? <>{children}</> : <Navigate to="/" replace />
}

function SoloOspite({ children }: { children: ReactNode }) {
  const { session, caricamento } = useAuth()
  if (caricamento) return <Caricamento />
  return session ? <Navigate to="/" replace /> : <>{children}</>
}

function ConfigurazioneMancante() {
  return (
    <GuscioAuth titolo="Configurazione mancante">
      <Avviso>
        Mancano le variabili <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code>. Copia <code>.env.example</code> in{' '}
        <code>.env.local</code> e inserisci i valori del tuo progetto Supabase (vedi README).
      </Avviso>
    </GuscioAuth>
  )
}

export default function App() {
  if (!configurato) return <ConfigurazioneMancante />

  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/login" element={<SoloOspite><Login /></SoloOspite>} />
          <Route path="/recupera-password" element={<SoloOspite><Suspense fallback={<Caricamento />}><RecuperaPassword /></Suspense></SoloOspite>} />
          <Route path="/registrati" element={<SoloOspite><Suspense fallback={<Caricamento />}><Registrati /></Suspense></SoloOspite>} />
          <Route path="/reimposta-password" element={<Suspense fallback={<Caricamento />}><ReimpostaPassword /></Suspense>} />
          <Route path="/benvenuto" element={<Suspense fallback={<Caricamento />}><Benvenuto /></Suspense>} />
          {/* Pagina pubblica per il cliente: nessun accesso richiesto */}
          <Route path="/p/:token" element={<Suspense fallback={<Caricamento />}><PreventivoPubblico /></Suspense>} />

          <Route
            path="/sopralluoghi/:id/allestimento"
            element={<Protetta><SoloStaff><Suspense fallback={<Caricamento />}><Allestimento3D /></Suspense></SoloStaff></Protetta>}
          />

          <Route element={<Protetta><Layout /></Protetta>}>
            <Route index element={<Dashboard />} />
            <Route path="turni" element={<MieiTurni />} />
            <Route path="compensi" element={<Compensi />} />
            <Route path="profilo" element={<Profilo />} />
            <Route path="rimborsi" element={<Rimborsi />} />
            <Route path="notifiche" element={<Notifiche />} />
            <Route path="documenti" element={<DocumentiConsentiti><Documenti /></DocumentiConsentiti>} />

            <Route path="eventi" element={<SoloStaff><Eventi /></SoloStaff>} />
            <Route path="eventi/nuovo" element={<SoloStaff><ModuloEvento /></SoloStaff>} />
            <Route path="eventi/:id" element={<SoloStaff><EventoDettaglio /></SoloStaff>} />
            <Route path="eventi/:id/modifica" element={<SoloStaff><ModuloEvento /></SoloStaff>} />
            {/* Aperto anche ai collaboratori con turno confermato: la protezione è nel database (RLS) */}
            <Route path="eventi/:id/ordine" element={<OrdineServizio />} />
            <Route path="eventi/:id/carico" element={<ListaCarico />} />
            <Route path="eventi/:id/documenti" element={<DocumentiEvento />} />
            <Route path="eventi/:id/gruppo" element={<SoloStaff><GruppoLavoro /></SoloStaff>} />
            <Route path="disponibilita-personale" element={<SoloStaff><DisponibilitaPersonale /></SoloStaff>} />

            <Route path="menu" element={<Menu />} />
            <Route path="disponibilita" element={<Disponibilita />} />
            <Route path="personale/:id" element={<SoloStaff><Personale /></SoloStaff>} />
            <Route path="copertura" element={<SoloStaff><Copertura /></SoloStaff>} />
            <Route path="gruppi" element={<SoloStaff><GruppiPersonale /></SoloStaff>} />
            <Route path="attrezzature" element={<SoloStaff><Attrezzature /></SoloStaff>} />
            <Route path="report" element={<SoloStaff><Report /></SoloStaff>} />
            <Route path="crm" element={<SoloStaff><Aziende /></SoloStaff>} />
            <Route path="crm/nuova" element={<SoloStaff><ModuloAzienda /></SoloStaff>} />
            <Route path="crm/:id" element={<SoloStaff><AziendaDettaglio /></SoloStaff>} />
            <Route path="crm/:id/modifica" element={<SoloStaff><ModuloAzienda /></SoloStaff>} />
            <Route path="preventivi" element={<SoloStaff><Preventivi /></SoloStaff>} />
            <Route path="preventivi/nuovo" element={<SoloStaff><NuovoPreventivo /></SoloStaff>} />
            <Route path="preventivi/:id" element={<SoloStaff><PreventivoDettaglio /></SoloStaff>} />
            <Route path="sopralluoghi" element={<SoloStaff><Sopralluoghi /></SoloStaff>} />
            <Route path="sopralluoghi/nuovo" element={<SoloStaff><NuovoSopralluogo /></SoloStaff>} />
            <Route path="sopralluoghi/:id" element={<SoloStaff><SopralluogoDettaglio /></SoloStaff>} />
            <Route path="sopralluoghi/:id/zone/:zonaId" element={<SoloStaff><ZonaDettaglio /></SoloStaff>} />

            <Route path="admin/utenti" element={<SoloAdmin><Utenti /></SoloAdmin>} />
            <Route path="importa" element={<SoloStaff><Suspense fallback={<Caricamento />}><Importa /></Suspense></SoloStaff>} />
            <Route path="admin/impostazioni" element={<SoloAdmin><Impostazioni /></SoloAdmin>} />
            <Route path="fatture" element={<SoloAdmin><Fatture /></SoloAdmin>} />
            <Route path="fatture/nuova" element={<SoloAdmin><ModuloFattura /></SoloAdmin>} />
            <Route path="fatture/:id" element={<SoloAdmin><FatturaDettaglio /></SoloAdmin>} />
            <Route path="fatture/:id/modifica" element={<SoloAdmin><ModuloFattura /></SoloAdmin>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
