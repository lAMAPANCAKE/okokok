-- =============================================================================
-- Copertura turni per mansione e inviti a ondate con scadenza.
--
-- Lo staff indica il fabbisogno dell'evento per mansione (es. 8 camerieri 17–01).
-- Una campagna invita il personale a ondate: prima un gruppo (es. "fidati"), poi
-- il successivo. Chi non risponde entro la scadenza passa a "scaduto" e parte
-- l'ondata dopo. Se arrivano più conferme del necessario, le eccedenti vanno in
-- lista d'attesa e vengono promosse quando un confermato si ritira.
-- Le scadenze sono dati: avanza_campagne() le applica quando viene chiamata
-- (apertura delle pagine, pulsante "Aggiorna", ogni risposta), senza bisogno
-- di uno scheduler.
-- =============================================================================

alter type public.stato_turno add value if not exists 'scaduto';
alter type public.stato_turno add value if not exists 'in_attesa';

-- -----------------------------------------------------------------------------
-- Fabbisogno per mansione
-- -----------------------------------------------------------------------------
create table public.fabbisogno_personale (
  id                 uuid primary key default gen_random_uuid(),
  evento_id          uuid not null references public.eventi (id) on delete cascade,
  mansione           text not null check (length(trim(mansione)) > 0),
  quantita_richiesta integer not null check (quantita_richiesta between 1 and 500),
  ora_inizio         time not null,
  ora_fine           time not null,
  tariffa_proposta   numeric(8,2) check (tariffa_proposta >= 0),
  note               text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  unique (evento_id, mansione, ora_inizio)
);
create index fabbisogno_personale_evento on public.fabbisogno_personale (evento_id);
create trigger fabbisogno_personale_updated_at before update on public.fabbisogno_personale
  for each row execute function public.set_updated_at();

-- Il totale del fabbisogno tiene aggiornato personale_richiesto (usato da viste e dashboard)
create or replace function public.sincronizza_personale_richiesto()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  ev uuid := coalesce(new.evento_id, old.evento_id);
  totale integer;
begin
  select sum(quantita_richiesta) into totale from public.fabbisogno_personale where evento_id = ev;
  if totale is not null then
    update public.eventi set personale_richiesto = totale where id = ev and personale_richiesto is distinct from totale;
  end if;
  return coalesce(new, old);
end $$;
create trigger fabbisogno_sincronizza after insert or update or delete on public.fabbisogno_personale
  for each row execute function public.sincronizza_personale_richiesto();

-- -----------------------------------------------------------------------------
-- Gruppi di priorità (una persona può stare in più gruppi)
-- -----------------------------------------------------------------------------
create table public.gruppi_personale (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null unique check (length(trim(nome)) > 0),
  descrizione text,
  created_at  timestamptz not null default now()
);

create table public.gruppi_personale_membri (
  gruppo_id        uuid not null references public.gruppi_personale (id) on delete cascade,
  collaboratore_id uuid not null references public.profiles (id) on delete cascade,
  primary key (gruppo_id, collaboratore_id)
);
create index gruppi_personale_membri_collaboratore on public.gruppi_personale_membri (collaboratore_id);

-- -----------------------------------------------------------------------------
-- Campagne di inviti
-- -----------------------------------------------------------------------------
create table public.campagne_invito (
  id                     uuid primary key default gen_random_uuid(),
  fabbisogno_id          uuid not null references public.fabbisogno_personale (id) on delete cascade,
  stato                  text not null default 'attiva' check (stato in ('attiva', 'completata', 'esaurita', 'chiusa')),
  ondata_corrente        integer not null default 0,
  scadenza_ondata        timestamptz,
  ore_scadenza_risposta  numeric(5,1) not null default 12 check (ore_scadenza_risposta between 0.5 and 168),
  creata_da              uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);
create unique index campagne_invito_una_attiva on public.campagne_invito (fabbisogno_id) where stato = 'attiva';
create trigger campagne_invito_updated_at before update on public.campagne_invito
  for each row execute function public.set_updated_at();

create table public.campagne_invito_ondate (
  campagna_id uuid not null references public.campagne_invito (id) on delete cascade,
  numero      integer not null check (numero >= 1),
  gruppo_id   uuid references public.gruppi_personale (id) on delete set null,  -- null = tutti gli altri
  max_inviti  integer check (max_inviti >= 1),                                     -- null = tutto il gruppo
  primary key (campagna_id, numero)
);

alter table public.turni
  add column fabbisogno_id uuid references public.fabbisogno_personale (id) on delete set null,
  add column campagna_id   uuid references public.campagne_invito (id) on delete set null,
  add column ondata        integer,
  add column scade_il      timestamptz;
create index turni_fabbisogno on public.turni (fabbisogno_id);
create index turni_campagna on public.turni (campagna_id);

-- -----------------------------------------------------------------------------
-- Copertura per mansione (conteggi dai turni collegati al fabbisogno)
-- I nuovi stati si confrontano come testo: la vista nasce nella stessa transazione
-- in cui vengono aggiunti all'enum.
-- -----------------------------------------------------------------------------
create view public.copertura_fabbisogno with (security_invoker = true) as
select
  f.id as fabbisogno_id,
  f.evento_id,
  f.mansione,
  f.ora_inizio,
  f.ora_fine,
  f.quantita_richiesta as richiesti,
  count(t.id) filter (where t.stato::text in ('confermato', 'completato'))::int as confermati,
  count(t.id) filter (where t.stato::text = 'proposto')::int as in_attesa_risposta,
  count(t.id) filter (where t.stato::text = 'in_attesa')::int as lista_attesa,
  count(t.id) filter (where t.stato::text in ('rifiutato', 'scaduto'))::int as rifiutati_scaduti,
  greatest(f.quantita_richiesta - count(t.id) filter (where t.stato::text in ('confermato', 'completato')), 0)::int as scoperti,
  min(t.scade_il) filter (where t.stato::text = 'proposto') as prossima_scadenza,
  (select c.id from public.campagne_invito c where c.fabbisogno_id = f.id order by c.created_at desc limit 1) as campagna_id,
  (select c.stato from public.campagne_invito c where c.fabbisogno_id = f.id order by c.created_at desc limit 1) as campagna_stato,
  (select c.ondata_corrente from public.campagne_invito c where c.fabbisogno_id = f.id order by c.created_at desc limit 1) as campagna_ondata
from public.fabbisogno_personale f
left join public.turni t on t.fabbisogno_id = f.id
group by f.id;

-- -----------------------------------------------------------------------------
-- Funzioni interne
-- -----------------------------------------------------------------------------
create or replace function public.notifica_staff_evento(p_evento uuid, p_titolo text, p_testo text, p_chiave text)
returns void language plpgsql security definer set search_path = public as $$
declare
  s record;
begin
  for s in
    select distinct id from (
      select creato_da as id from public.eventi where id = p_evento and creato_da is not null
      union select id from public.profiles where ruolo = 'admin' and attivo
    ) x
  loop
    perform public.notifica(s.id, 'copertura', p_titolo, p_testo, '/eventi/' || p_evento, p_chiave || ':' || s.id);
  end loop;
end $$;
revoke execute on function public.notifica_staff_evento(uuid, text, text, text) from public, anon, authenticated;

-- Lancia l'ondata successiva con candidati; salta le ondate senza nessuno da invitare
create or replace function public.lancia_ondata(p_campagna uuid)
returns integer language plpgsql security definer set search_path = public as $$
declare
  c public.campagne_invito;
  f public.fabbisogno_personale;
  e public.eventi;
  o public.campagne_invito_ondate;
  inizio timestamp;
  fine timestamp;
  invitati integer := 0;
  mancano integer;
begin
  select * into c from public.campagne_invito where id = p_campagna for update;
  if c.stato <> 'attiva' then return 0; end if;
  select * into f from public.fabbisogno_personale where id = c.fabbisogno_id;
  select * into e from public.eventi where id = f.evento_id;
  inizio := e.data + f.ora_inizio;
  fine := e.data + f.ora_fine + case when f.ora_fine <= f.ora_inizio then interval '1 day' else interval '0' end;

  loop
    select * into o from public.campagne_invito_ondate where campagna_id = c.id and numero = c.ondata_corrente + 1;
    if not found then
      update public.campagne_invito set stato = 'esaurita', scadenza_ondata = null where id = c.id;
      select cf.scoperti into mancano from public.copertura_fabbisogno cf where cf.fabbisogno_id = f.id;
      if mancano > 0 then
        perform public.notifica_staff_evento(e.id, 'Inviti finiti: mancano ' || mancano || ' ' || f.mansione,
          e.nome || ' · ' || to_char(e.data, 'DD/MM') || '. Invita qualcuno a mano o aggiungi un’ondata.', 'esaurita:' || c.id);
      end if;
      return 0;
    end if;
    c.ondata_corrente := o.numero;

    insert into public.turni (evento_id, collaboratore_id, data, ora_inizio, ora_fine, mansione, tariffa_oraria, stato,
      fabbisogno_id, campagna_id, ondata, scade_il)
    select e.id, p.id, e.data, f.ora_inizio, f.ora_fine, f.mansione, coalesce(f.tariffa_proposta, p.tariffa_oraria, 0), 'proposto',
      f.id, c.id, o.numero, now() + make_interval(mins => (c.ore_scadenza_risposta * 60)::int)
    from public.profiles p
    left join public.valutazioni_medie vm on vm.collaboratore_id = p.id
    where p.attivo and p.ruolo = 'collaboratore'
      and (o.gruppo_id is null or exists (select 1 from public.gruppi_personale_membri m where m.gruppo_id = o.gruppo_id and m.collaboratore_id = p.id))
      -- mai due inviti per lo stesso fabbisogno (né a chi ha già rifiutato o lasciato scadere)
      and not exists (select 1 from public.turni t where t.fabbisogno_id = f.id and t.collaboratore_id = p.id)
      -- già nell'evento per un'altra mansione: non lo raddoppio
      and not exists (select 1 from public.turni t where t.evento_id = e.id and t.collaboratore_id = p.id
                        and t.stato::text in ('proposto', 'confermato', 'in_attesa', 'completato'))
      and not exists (select 1 from public.indisponibilita i where i.collaboratore_id = p.id and i.data = e.data)
      -- nessun turno sovrapposto in altri eventi
      and not exists (
        select 1 from public.turni t
        where t.collaboratore_id = p.id and t.stato::text in ('proposto', 'confermato', 'in_attesa')
          and t.data between e.data - 1 and e.data + 1
          and tsrange(t.data + t.ora_inizio, t.data + t.ora_fine + case when t.ora_fine <= t.ora_inizio then interval '1 day' else interval '0' end)
              && tsrange(inizio, fine))
    order by exists (select 1 from unnest(p.competenze) k where f.mansione ilike '%' || k || '%') desc, vm.media desc nulls last, p.cognome, p.nome
    limit o.max_inviti;
    get diagnostics invitati = row_count;

    if invitati > 0 then
      update public.campagne_invito set ondata_corrente = o.numero,
        scadenza_ondata = now() + make_interval(mins => (c.ore_scadenza_risposta * 60)::int)
      where id = c.id;
      return invitati;
    end if;
    update public.campagne_invito set ondata_corrente = o.numero where id = c.id;
  end loop;
end $$;
revoke execute on function public.lancia_ondata(uuid) from public, anon, authenticated;

-- Promuove dalla lista d'attesa (in ordine di risposta) finché c'è posto
create or replace function public.promuovi_lista_attesa(p_fabbisogno uuid)
returns integer language plpgsql security definer set search_path = public as $$
declare
  posti integer;
  t record;
  n integer := 0;
begin
  perform 1 from public.fabbisogno_personale where id = p_fabbisogno for update;
  select scoperti into posti from public.copertura_fabbisogno where fabbisogno_id = p_fabbisogno;
  for t in
    select id, collaboratore_id from public.turni
    where fabbisogno_id = p_fabbisogno and stato::text = 'in_attesa'
    order by risposto_il, created_at
    limit greatest(coalesce(posti, 0), 0)
  loop
    update public.turni set stato = 'confermato' where id = t.id;
    perform public.notifica(t.collaboratore_id, 'turno', 'Si è liberato un posto: sei confermato',
      (select e.nome || ' · ' || to_char(e.data, 'DD/MM') from public.eventi e join public.turni x on x.evento_id = e.id where x.id = t.id),
      '/turni', 'promosso:' || t.id);
    n := n + 1;
  end loop;
  return n;
end $$;
revoke execute on function public.promuovi_lista_attesa(uuid) from public, anon, authenticated;

-- Applica scadenze, lista d'attesa e ondate. Idempotente: si può chiamare quante volte si vuole.
create or replace function public.avanza_campagne(p_evento uuid default null)
returns integer language plpgsql security definer set search_path = public as $$
declare
  c record;
  t record;
  mod integer := 0;
  n integer;
  cop record;
begin
  if auth.uid() is not null and not exists (select 1 from public.profiles where id = auth.uid() and attivo) then
    raise exception 'Utente non attivo' using errcode = '42501';
  end if;

  -- Inviti scaduti (anche fuori campagna, se hanno una scadenza)
  update public.turni set stato = 'scaduto'
  where stato = 'proposto' and scade_il is not null and scade_il <= now()
    and (p_evento is null or evento_id = p_evento);
  get diagnostics n = row_count; mod := mod + n;

  -- Sollecito a chi ha meno di 2 ore per rispondere
  for t in
    select tu.id, tu.collaboratore_id, tu.scade_il, e.nome from public.turni tu join public.eventi e on e.id = tu.evento_id
    where tu.stato = 'proposto' and tu.scade_il > now() and tu.scade_il <= now() + interval '2 hours'
      and (p_evento is null or tu.evento_id = p_evento)
  loop
    perform public.notifica(t.collaboratore_id, 'turno', 'Rispondi entro le ' || to_char(t.scade_il at time zone 'Europe/Rome', 'HH24:MI'),
      t.nome || ': conferma o rifiuta il turno, poi l’invito passa ad altri.', '/turni', 'sollecito:' || t.id);
  end loop;

  for c in
    select ca.id, ca.fabbisogno_id, f.evento_id, f.mansione, e.nome, e.data
    from public.campagne_invito ca
    join public.fabbisogno_personale f on f.id = ca.fabbisogno_id
    join public.eventi e on e.id = f.evento_id
    where ca.stato = 'attiva' and (p_evento is null or f.evento_id = p_evento)
  loop
    mod := mod + public.promuovi_lista_attesa(c.fabbisogno_id);
    select * into cop from public.copertura_fabbisogno where fabbisogno_id = c.fabbisogno_id;
    if cop.scoperti = 0 then
      update public.campagne_invito set stato = 'completata', scadenza_ondata = null where id = c.id;
      perform public.notifica_staff_evento(c.evento_id, 'Copertura completa: ' || c.mansione,
        c.nome || ' · ' || to_char(c.data, 'DD/MM') || ': ' || cop.confermati || '/' || cop.richiesti || ' confermati.', 'completa:' || c.id);
      mod := mod + 1;
    elsif cop.in_attesa_risposta = 0 then
      -- nessuno deve più rispondere e mancano persone: ondata successiva
      perform public.lancia_ondata(c.id);
      mod := mod + 1;
    end if;
  end loop;
  return mod;
end $$;
revoke execute on function public.avanza_campagne(uuid) from public, anon;
grant execute on function public.avanza_campagne(uuid) to authenticated;

-- Staff: avvia gli inviti per una mansione. p_ondate = [{"gruppo_id": uuid|null, "max_inviti": int|null}, …]
create or replace function public.avvia_campagna(p_fabbisogno uuid, p_ondate jsonb, p_ore_scadenza numeric default 12)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  f public.fabbisogno_personale;
  e public.eventi;
  nuova uuid;
  o jsonb;
  i integer := 0;
begin
  if not public.is_staff() then
    raise exception 'Solo responsabili e amministratori avviano gli inviti' using errcode = '42501';
  end if;
  select * into f from public.fabbisogno_personale where id = p_fabbisogno for update;
  if not found then raise exception 'Mansione non trovata' using errcode = 'P0002'; end if;
  select * into e from public.eventi where id = f.evento_id;
  if e.stato <> 'pianificato' or e.data < current_date then
    raise exception 'Gli inviti si mandano solo per eventi pianificati e futuri' using errcode = '22023';
  end if;
  if jsonb_typeof(p_ondate) <> 'array' or jsonb_array_length(p_ondate) = 0 then
    raise exception 'Indica almeno un’ondata' using errcode = '22023';
  end if;
  if exists (select 1 from public.campagne_invito where fabbisogno_id = f.id and stato = 'attiva') then
    raise exception 'C’è già un invito in corso per questa mansione: chiudilo prima di avviarne un altro' using errcode = '23505';
  end if;

  insert into public.campagne_invito (fabbisogno_id, ore_scadenza_risposta) values (f.id, coalesce(p_ore_scadenza, 12)) returning id into nuova;
  for o in select * from jsonb_array_elements(p_ondate) loop
    i := i + 1;
    insert into public.campagne_invito_ondate (campagna_id, numero, gruppo_id, max_inviti)
    values (nuova, i, nullif(o ->> 'gruppo_id', '')::uuid, nullif(o ->> 'max_inviti', '')::int);
  end loop;
  perform public.lancia_ondata(nuova);
  return nuova;
end $$;
revoke execute on function public.avvia_campagna(uuid, jsonb, numeric) from public, anon;
grant execute on function public.avvia_campagna(uuid, jsonb, numeric) to authenticated;

-- Staff: chiude la campagna; gli inviti ancora aperti vengono ritirati
create or replace function public.chiudi_campagna(p_campagna uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_staff() then
    raise exception 'Solo responsabili e amministratori chiudono gli inviti' using errcode = '42501';
  end if;
  update public.campagne_invito set stato = 'chiusa', scadenza_ondata = null where id = p_campagna and stato = 'attiva';
  update public.turni set stato = 'annullato', motivo_rifiuto = 'Invito ritirato'
  where campagna_id = p_campagna and stato = 'proposto';
end $$;
revoke execute on function public.chiudi_campagna(uuid) from public, anon;
grant execute on function public.chiudi_campagna(uuid) to authenticated;

-- -----------------------------------------------------------------------------
-- Risposta del collaboratore: scadenza e lista d'attesa
-- -----------------------------------------------------------------------------
create or replace function public.rispondi_turno(p_turno_id uuid, p_accetta boolean, p_motivo text default null)
returns public.turni language plpgsql security definer set search_path = public as $$
declare
  t public.turni;
  pieno boolean := false;
begin
  select * into t from public.turni where id = p_turno_id;
  if not found or t.collaboratore_id <> auth.uid() then
    raise exception 'Turno non trovato' using errcode = 'P0002';
  end if;
  -- Le accettazioni sulla stessa mansione passano una alla volta
  if t.fabbisogno_id is not null then
    perform 1 from public.fabbisogno_personale where id = t.fabbisogno_id for update;
  end if;
  select * into t from public.turni where id = p_turno_id for update;

  if t.stato = 'proposto' and t.scade_il is not null and t.scade_il <= now() then
    update public.turni set stato = 'scaduto' where id = p_turno_id;
    raise exception 'L’invito è scaduto: se sei ancora disponibile scrivi al responsabile' using errcode = '22023';
  end if;
  if t.stato <> 'proposto' then
    raise exception 'Hai già risposto a questo turno: per cambiare contatta il responsabile'
      using errcode = '22023';
  end if;

  if p_accetta and t.fabbisogno_id is not null then
    select scoperti = 0 into pieno from public.copertura_fabbisogno where fabbisogno_id = t.fabbisogno_id;
  end if;

  update public.turni
  set stato = case when not p_accetta then 'rifiutato'::public.stato_turno
                   when pieno then 'in_attesa'::public.stato_turno
                   else 'confermato'::public.stato_turno end,
      motivo_rifiuto = case when p_accetta then null else nullif(trim(p_motivo), '') end,
      risposto_il = now()
  where id = p_turno_id
  returning * into t;

  -- La risposta può completare la copertura o liberare l'ondata successiva
  if t.fabbisogno_id is not null then
    perform public.avanza_campagne(t.evento_id);
  end if;
  return t;
end $$;

-- Un confermato che si ritira (rifiutato/annullato dallo staff) libera il posto per la lista d'attesa
create or replace function public.turno_libera_posto()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.fabbisogno_id is not null and old.stato::text in ('confermato', 'in_attesa')
     and new.stato::text in ('rifiutato', 'annullato') then
    perform public.promuovi_lista_attesa(new.fabbisogno_id);
  end if;
  return new;
end $$;
create trigger turni_libera_posto after update of stato on public.turni
  for each row execute function public.turno_libera_posto();

-- Notifiche: nell'invito si legge entro quando rispondere; lista d'attesa e scadenza
create or replace function public.notifica_turno()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  nome_evento text;
begin
  select nome into nome_evento from public.eventi where id = new.evento_id;
  if tg_op = 'INSERT' and new.stato = 'proposto'
     or tg_op = 'UPDATE' and new.stato = 'proposto' and old.stato is distinct from 'proposto' then
    perform public.notifica(new.collaboratore_id, 'turno', 'Nuovo turno da confermare',
      coalesce(nome_evento, 'Evento') || ' · ' || to_char(new.data, 'DD/MM') || ' ' || to_char(new.ora_inizio, 'HH24:MI')
      || coalesce(' · rispondi entro ' || to_char(new.scade_il at time zone 'Europe/Rome', 'DD/MM HH24:MI'), ''), '/turni');
  elsif tg_op = 'UPDATE' and new.stato = 'annullato' and old.stato is distinct from 'annullato'
        and new.motivo_rifiuto is distinct from 'Invito ritirato' then
    perform public.notifica(new.collaboratore_id, 'turno', 'Turno annullato',
      coalesce(nome_evento, 'Evento') || ' · ' || to_char(new.data, 'DD/MM'), '/turni');
  elsif tg_op = 'UPDATE' and new.stato::text = 'in_attesa' and old.stato is distinct from new.stato then
    perform public.notifica(new.collaboratore_id, 'turno', 'Sei in lista d’attesa',
      coalesce(nome_evento, 'Evento') || ' · ' || to_char(new.data, 'DD/MM') || ': i posti sono già coperti, ti avvisiamo se se ne libera uno.', '/turni');
  elsif tg_op = 'UPDATE' and old.stato = new.stato and new.stato in ('proposto', 'confermato')
        and (new.ora_inizio, new.ora_fine, new.data) is distinct from (old.ora_inizio, old.ora_fine, old.data) then
    perform public.notifica(new.collaboratore_id, 'turno', 'Turno modificato',
      coalesce(nome_evento, 'Evento') || ' · ' || to_char(new.data, 'DD/MM') || ' ' || to_char(new.ora_inizio, 'HH24:MI') || '–' || to_char(new.ora_fine, 'HH24:MI'), '/turni');
  end if;
  return new;
end $$;

-- -----------------------------------------------------------------------------
-- Row Level Security: fabbisogno, gruppi e campagne solo per lo staff
-- -----------------------------------------------------------------------------
alter table public.fabbisogno_personale     enable row level security;
alter table public.gruppi_personale         enable row level security;
alter table public.gruppi_personale_membri  enable row level security;
alter table public.campagne_invito          enable row level security;
alter table public.campagne_invito_ondate   enable row level security;

create policy fabbisogno_staff on public.fabbisogno_personale for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy gruppi_staff on public.gruppi_personale for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy gruppi_membri_staff on public.gruppi_personale_membri for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy campagne_select on public.campagne_invito for select to authenticated using (public.is_staff());
create policy campagne_ondate_select on public.campagne_invito_ondate for select to authenticated using (public.is_staff());

revoke all on public.fabbisogno_personale, public.gruppi_personale, public.gruppi_personale_membri,
             public.campagne_invito, public.campagne_invito_ondate from anon;
-- Le campagne si creano e chiudono solo con le funzioni
revoke insert, update, delete on public.campagne_invito, public.campagne_invito_ondate from authenticated;
