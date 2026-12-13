-- =============================================================================
-- Attrezzature interne e a noleggio: catalogo con pezzi di proprietà, fornitori e
-- costi di noleggio; collegamento alle voci della lista di carico; quanto noleggiare
-- per evento (fabbisogno meno i pezzi propri non già impegnati da altri eventi dello
-- stesso giorno); ordini per fornitore e costo dei noleggi nel margine reale.
--
-- Un articolo può essere solo interno (quantita_propria > 0, senza fornitore), solo a
-- noleggio (quantita_propria = 0) o misto: i pezzi che mancano si noleggiano.
-- Costi e fornitori sono interni: solo lo staff li vede.
-- =============================================================================

create table public.fornitori_noleggio (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null check (length(trim(nome)) > 0),
  telefono    text,
  email       text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  note        text,
  attivo      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create unique index fornitori_noleggio_nome on public.fornitori_noleggio (lower(trim(nome)));
create trigger fornitori_noleggio_updated_at before update on public.fornitori_noleggio
  for each row execute function public.set_updated_at();

create table public.attrezzature (
  id              uuid primary key default gen_random_uuid(),
  nome            text not null check (length(trim(nome)) > 0),
  reparto         text not null default 'allestimento'
                    check (reparto in ('sala', 'bar', 'cucina', 'allestimento', 'consumabili')),
  unita           text not null default 'pz',
  quantita_propria integer not null default 0 check (quantita_propria >= 0),     -- pezzi di proprietà in magazzino
  costo_unitario  numeric(10,2) not null default 0 check (costo_unitario >= 0),  -- € di noleggio per unità, per evento
  fornitore_id    uuid references public.fornitori_noleggio (id) on delete set null,
  attiva          boolean not null default true,
  note            text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
-- Il nome è la chiave con cui le voci della lista di carico si collegano in automatico
create unique index attrezzature_nome on public.attrezzature (lower(trim(nome)));
create index attrezzature_fornitore on public.attrezzature (fornitore_id);
create trigger attrezzature_updated_at before update on public.attrezzature
  for each row execute function public.set_updated_at();

create type public.stato_ordine_noleggio as enum ('bozza', 'inviato', 'confermato', 'annullato');

-- Ordine a un fornitore per un evento. Le righe sono la fotografia della lista al momento
-- dell'ordine; l'importo parte dalla stima e lo staff lo corregge con quello della fattura.
create table public.ordini_noleggio (
  id            uuid primary key default gen_random_uuid(),
  evento_id     uuid not null references public.eventi (id) on delete cascade,
  fornitore_id  uuid not null references public.fornitori_noleggio (id) on delete restrict,
  -- [{ "attrezzatura_id": "…", "voce": "Sedia Tiffany", "quantita": 120, "unita": "pz", "costo_unitario": 2.5 }, …]
  righe         jsonb not null default '[]'::jsonb check (jsonb_typeof(righe) = 'array'),
  importo       numeric(12,2) not null default 0 check (importo >= 0),
  stato         public.stato_ordine_noleggio not null default 'bozza',
  inviato_il    timestamptz,
  confermato_il timestamptz,
  note          text,
  creato_da     uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
-- Un solo ordine valido per evento e fornitore: per rifarlo si annulla il precedente
create unique index ordini_noleggio_attivo on public.ordini_noleggio (evento_id, fornitore_id) where stato <> 'annullato';
create index ordini_noleggio_evento on public.ordini_noleggio (evento_id);
create trigger ordini_noleggio_updated_at before update on public.ordini_noleggio
  for each row execute function public.set_updated_at();

create or replace function public.ordine_noleggio_date()
returns trigger language plpgsql set search_path = public as $$
begin
  if new.stato = 'inviato' and new.inviato_il is null then new.inviato_il := now(); end if;
  if new.stato = 'confermato' then
    new.inviato_il := coalesce(new.inviato_il, now());
    new.confermato_il := coalesce(new.confermato_il, now());
  elsif new.stato in ('bozza', 'inviato') then
    new.confermato_il := null;
  end if;
  if new.stato = 'bozza' then new.inviato_il := null; end if;
  return new;
end $$;
create trigger ordini_noleggio_date before insert or update of stato on public.ordini_noleggio
  for each row execute function public.ordine_noleggio_date();

create trigger ordini_noleggio_audit after insert or update or delete on public.ordini_noleggio
  for each row execute function public.registra_audit();

-- -----------------------------------------------------------------------------
-- Fabbisogno per evento e articolo, dalle voci della lista di carico collegate al
-- catalogo (campo "attrezzatura_id" nelle voci JSON). Tra eventi non annullati dello
-- stesso giorno i pezzi propri vanno a chi è stato creato prima (ordine stabile, così il
-- totale noleggiato è esattamente quello che manca); il resto si noleggia.
-- -----------------------------------------------------------------------------
create view public.fabbisogno_attrezzature with (security_invoker = true) as
with richieste as (
  select l.evento_id, e.data, e.created_at, (v.el ->> 'attrezzatura_id')::uuid as attrezzatura_id,
         sum(greatest((v.el ->> 'quantita')::numeric, 0)) as richiesta
  from public.liste_carico l
  join public.eventi e on e.id = l.evento_id and e.stato <> 'annullato'
  cross join lateral jsonb_array_elements(l.voci) as v(el)
  where (v.el ->> 'attrezzatura_id') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and jsonb_typeof(v.el -> 'quantita') = 'number'
  group by l.evento_id, e.data, e.created_at, (v.el ->> 'attrezzatura_id')::uuid
)
select
  r.evento_id,
  r.data,
  a.id as attrezzatura_id,
  a.fornitore_id,
  r.richiesta,
  a.quantita_propria,
  x.impegnata_altri,
  greatest(0, r.richiesta - greatest(0, a.quantita_propria - x.impegnata_altri)) as da_noleggiare,
  a.costo_unitario
from richieste r
join public.attrezzature a on a.id = r.attrezzatura_id
cross join lateral (
  select coalesce(sum(o.richiesta), 0) as impegnata_altri
  from richieste o
  where o.attrezzatura_id = r.attrezzatura_id and o.data = r.data
    and (o.created_at, o.evento_id) < (r.created_at, r.evento_id)
) x;

-- Stima del noleggio per evento e fornitore (fornitore nullo = pezzi che mancano senza fornitore)
create view public.stima_noleggio_evento with (security_invoker = true) as
select evento_id, fornitore_id,
       count(*)::int as voci,
       sum(da_noleggiare) as pezzi,
       round(sum(da_noleggiare * costo_unitario), 2) as importo
from public.fabbisogno_attrezzature
where da_noleggiare > 0
group by evento_id, fornitore_id;

-- -----------------------------------------------------------------------------
-- Report: il costo dei noleggi entra nei costi reali. Conta solo l'importo degli
-- ordini confermati; se ci sono noleggi stimati o ordinati ma non confermati il
-- margine è parziale (noleggi_da_confermare > 0). Colonne nuove in coda.
-- -----------------------------------------------------------------------------
create or replace view public.report_eventi with (security_invoker = true) as
select
  e.id as evento_id,
  e.nome,
  e.data,
  e.stato,
  e.azienda_id,
  p.id as preventivo_id,
  p.numero as preventivo_numero,
  coalesce(pt.imponibile, 0) as ricavo,
  coalesce(pt.costo, 0) as costo_preventivato,
  coalesce((select sum(t.compenso_lordo) from public.turni t where t.evento_id = e.id and t.stato = 'completato'), 0) as costo_personale,
  coalesce((select sum(t.ore_totali) from public.turni t where t.evento_id = e.id and t.stato = 'completato'), 0) as ore_lavorate,
  coalesce((select sum(r.importo) from public.rimborsi r where r.evento_id = e.id and r.stato in ('approvato', 'rimborsato')), 0) as costo_rimborsi,
  (select count(*) from public.turni t where t.evento_id = e.id and t.stato = 'confermato')::int as turni_senza_ore,
  coalesce((select sum(o.importo) from public.ordini_noleggio o where o.evento_id = e.id and o.stato = 'confermato'), 0) as costo_noleggi,
  (
    select count(*) from (
      select s.fornitore_id from public.stima_noleggio_evento s where s.evento_id = e.id
      union
      select o.fornitore_id from public.ordini_noleggio o where o.evento_id = e.id and o.stato in ('bozza', 'inviato')
    ) f
    where f.fornitore_id is null
       or not exists (select 1 from public.ordini_noleggio c where c.evento_id = e.id and c.fornitore_id = f.fornitore_id and c.stato = 'confermato')
  )::int as noleggi_da_confermare
from public.eventi e
left join lateral (
  select pr.id, pr.numero from public.preventivi pr
  where pr.evento_id = e.id and pr.stato = 'accettato'
  order by pr.data_esito desc nulls last limit 1
) p on true
left join public.preventivi_totali pt on pt.preventivo_id = p.id;

-- -----------------------------------------------------------------------------
-- Row Level Security: tutto solo staff (costi e fornitori sono interni)
-- -----------------------------------------------------------------------------
alter table public.fornitori_noleggio    enable row level security;
alter table public.attrezzature enable row level security;
alter table public.ordini_noleggio       enable row level security;

create policy fornitori_noleggio_staff on public.fornitori_noleggio for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy attrezzature_staff on public.attrezzature for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy ordini_noleggio_staff on public.ordini_noleggio for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

revoke all on public.fornitori_noleggio, public.attrezzature, public.ordini_noleggio, public.fabbisogno_attrezzature, public.stima_noleggio_evento from anon;
