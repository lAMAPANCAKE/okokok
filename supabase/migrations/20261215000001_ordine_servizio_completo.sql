-- =============================================================================
-- Ordine di servizio completo, sul modello degli operativi reali dei catering:
-- testata (tipologia, ospiti adulti/bambini, pasti staff, agenzia, contatti location,
-- accessi), spazi per momento con piano maltempo, momenti del menù (ora, durata,
-- servizio), tavoli, logistica di location e cucina, ranghi e squadre del personale,
-- briefing e regole, allegati originali (PDF, planimetrie, layout cucina).
--
-- Le strutture ripetute sono JSON (come scaletta e menù): l'ordine si legge e si salva
-- tutto insieme e i collaboratori con turno confermato lo vedono già oggi.
-- =============================================================================

alter table public.ordini_servizio
  -- Testata
  add column tipologia          text,            -- es. "Matrimonio", "Cocktail + cena placée", "Brunch"
  add column stile              text,            -- set-up: "Elegante", "Rustico elegante"
  add column menu_scelto        text,            -- nome del menù a listino (es. "Brunelleschi")
  add column riferimento        text,            -- rif. interno o del cliente (es. "RIF 29785_26")
  add column revisione          text,            -- es. "REV.2 del 5/10"
  add column compilato_da       text,            -- "Servizio di …"
  add column ospiti_adulti      integer check (ospiti_adulti >= 0),
  add column ospiti_bambini     integer check (ospiti_bambini >= 0),
  add column seggioloni         integer check (seggioloni >= 0),
  add column pasti_staff_pranzo integer check (pasti_staff_pranzo >= 0),
  add column pasti_staff_cena   integer check (pasti_staff_cena >= 0),
  add column pasti_staff_note   text,
  add column agenzia            text,            -- agenzia o wedding planner
  add column agenzia_contatto   text,
  add column agenzia_telefono   text,
  add column location_contatto  text,
  add column location_telefono  text,
  add column indirizzo          text,
  add column accessi            text,            -- furgoni, ingresso fornitori, parcheggio, cancello
  -- Personale
  add column briefing_ora       time,
  add column regole             text,            -- regole per tutti: puntualità, barba, capelli, foglio firma…
  -- Piano maltempo attivo: le zone mostrate allo staff diventano quelle del piano B
  add column maltempo           boolean not null default false,
  -- [{ "momento": "Aperitivo", "bel_tempo": "Giardino lato destro", "maltempo": "Sala interna" }, …]
  add column spazi     jsonb not null default '[]'::jsonb check (jsonb_typeof(spazi) = 'array'),
  -- [{ "nome": "Aperitivo", "ora": "17:30", "durata": "1h30", "luogo": "…", "servizio": "a passaggio", "note": "" }, …]
  add column momenti   jsonb not null default '[]'::jsonb check (jsonb_typeof(momenti) = 'array'),
  -- [{ "nome": "Tavolo 3", "pax": 10, "note": "allergia frutta a guscio" }, …]
  add column tavoli    jsonb not null default '[]'::jsonb check (jsonb_typeof(tavoli) = 'array'),
  -- [{ "voce": "Corrente/prese", "valore": "Industriali, portare adattatori" }, …]
  add column logistica jsonb not null default '[]'::jsonb check (jsonb_typeof(logistica) = 'array'),
  -- [{ "nome": "Gruppo A", "arrivo": "17:30", "operativi": "18:00", "fine": "", "referente": "Marco",
  --    "compito": "Passaggio bere poi sbarazzo", "numero": 8, "membri": "Rossi, Bianchi…" }, …]
  add column ranghi    jsonb not null default '[]'::jsonb check (jsonb_typeof(ranghi) = 'array'),
  -- [{ "nome": "Operativo originale.pdf", "path": "<evento>/<uuid>.pdf", "tipo": "application/pdf", "dimensione": 123456 }, …]
  add column allegati  jsonb not null default '[]'::jsonb check (jsonb_typeof(allegati) = 'array');

-- Storage privato per gli allegati (cartella = id evento). Leggono lo staff e chi ha un
-- turno confermato nell'evento, come l'ordine di servizio; scrive solo lo staff.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ordini-servizio', 'ordini-servizio', false, 20971520,
        array['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/heic',
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'])
on conflict (id) do nothing;

create policy ordini_servizio_file_lettura on storage.objects for select to authenticated
  using (
    bucket_id = 'ordini-servizio'
    and (
      public.is_staff()
      or exists (
        select 1 from public.turni t
        where t.evento_id::text = (storage.foldername(name))[1]
          and t.collaboratore_id = auth.uid()
          and t.stato in ('confermato', 'completato')
      )
    )
  );
create policy ordini_servizio_file_caricamento on storage.objects for insert to authenticated
  with check (bucket_id = 'ordini-servizio' and public.is_staff());
create policy ordini_servizio_file_eliminazione on storage.objects for delete to authenticated
  using (bucket_id = 'ordini-servizio' and public.is_staff());
