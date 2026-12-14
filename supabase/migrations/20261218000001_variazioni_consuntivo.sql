-- =============================================================================
-- Variazioni di prezzo dopo il preventivo e consuntivo a evento chiuso
--
-- variazioni_evento: ogni cambio di ricavo (ospiti in più, servizio aggiunto, sconto) o di
-- costo (spesa non prevista) dopo il preventivo accettato, con data, motivo e chi l'ha
-- registrato. Importo con segno: positivo aumenta, negativo riduce.
--
-- consuntivi_evento: il conto finale congelato quando l'evento è concluso. Da lì in poi
-- le variazioni sono bloccate; un admin può riaprirlo.
-- =============================================================================

create table public.variazioni_evento (
  id           uuid primary key default gen_random_uuid(),
  evento_id    uuid not null references public.eventi (id) on delete cascade,
  data         date not null default current_date,
  tipo         text not null check (tipo in ('ricavo', 'costo')),
  categoria    text not null default 'altro'
               check (categoria in ('ospiti', 'servizi', 'sconto', 'personale', 'fornitori', 'altro')),
  descrizione  text not null check (length(trim(descrizione)) > 0),
  importo      numeric(12,2) not null check (importo <> 0),
  creato_da    uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at   timestamptz not null default now()
);
create index variazioni_evento_evento on public.variazioni_evento (evento_id, data);

create table public.consuntivi_evento (
  evento_id   uuid primary key references public.eventi (id) on delete cascade,
  ricavo      numeric(12,2) not null,
  costo       numeric(12,2) not null,
  margine     numeric(12,2) generated always as (ricavo - costo) stored,
  -- Le voci al momento della chiusura: { ricavo_preventivo, variazioni_ricavo, personale, ... }
  dettaglio   jsonb not null,
  note        text,
  chiuso_da   uuid references public.profiles (id) on delete set null default auth.uid(),
  chiuso_il   timestamptz not null default now()
);

-- Con il consuntivo chiuso le variazioni non si toccano più
create or replace function public.blocca_variazioni_chiuse()
returns trigger language plpgsql set search_path = public as $$
begin
  -- (se l'evento stesso viene eliminato, le sue variazioni se ne vanno con lui)
  if exists (select 1 from public.consuntivi_evento c join public.eventi e on e.id = c.evento_id
             where c.evento_id = coalesce(new.evento_id, old.evento_id)) then
    raise exception 'Il consuntivo di questo evento è chiuso: riaprilo per cambiare le variazioni';
  end if;
  return coalesce(new, old);
end $$;
create trigger variazioni_evento_bloccate before insert or update or delete on public.variazioni_evento
  for each row execute function public.blocca_variazioni_chiuse();

alter table public.variazioni_evento enable row level security;
alter table public.consuntivi_evento enable row level security;

create policy variazioni_evento_staff on public.variazioni_evento for all to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy consuntivi_evento_select on public.consuntivi_evento for select to authenticated
  using (public.is_staff());
-- Si chiude con chiudi_consuntivo(); si riapre (delete) solo da admin
create policy consuntivi_evento_delete on public.consuntivi_evento for delete to authenticated
  using (public.is_admin());

revoke all on public.variazioni_evento, public.consuntivi_evento from anon;

-- -----------------------------------------------------------------------------
-- Report: le variazioni entrano nei conti; se il consuntivo è chiuso valgono i suoi numeri.
-- Colonne nuove in coda.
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
  )::int as noleggi_da_confermare,
  coalesce((select sum(v.importo) from public.variazioni_evento v where v.evento_id = e.id and v.tipo = 'ricavo'), 0) as variazioni_ricavo,
  coalesce((select sum(v.importo) from public.variazioni_evento v where v.evento_id = e.id and v.tipo = 'costo'), 0) as variazioni_costo,
  c.chiuso_il as consuntivo_chiuso_il,
  c.ricavo as consuntivo_ricavo,
  c.costo as consuntivo_costo
from public.eventi e
left join lateral (
  select pr.id, pr.numero from public.preventivi pr
  where pr.evento_id = e.id and pr.stato = 'accettato'
  order by pr.data_esito desc nulls last limit 1
) p on true
left join public.preventivi_totali pt on pt.preventivo_id = p.id
left join public.consuntivi_evento c on c.evento_id = e.id;

-- -----------------------------------------------------------------------------
-- Chiusura del consuntivo: solo staff, solo eventi conclusi. Congela le voci di oggi.
-- -----------------------------------------------------------------------------
create or replace function public.chiudi_consuntivo(p_evento uuid, p_note text default null)
returns public.consuntivi_evento
language plpgsql security definer set search_path = public as $$
declare
  r public.report_eventi;
  out public.consuntivi_evento;
  v_ricavo numeric;
  v_costo numeric;
begin
  if not public.is_staff() then
    raise exception 'Solo lo staff può chiudere un consuntivo';
  end if;
  if not exists (select 1 from public.eventi where id = p_evento and stato = 'concluso') then
    raise exception 'Il consuntivo si chiude quando l''evento è concluso';
  end if;
  if exists (select 1 from public.consuntivi_evento where evento_id = p_evento) then
    raise exception 'Il consuntivo di questo evento è già chiuso';
  end if;
  select * into r from public.report_eventi where evento_id = p_evento;
  v_ricavo := r.ricavo + r.variazioni_ricavo;
  v_costo := r.costo_personale + r.costo_rimborsi + r.costo_noleggi + r.variazioni_costo;
  insert into public.consuntivi_evento (evento_id, ricavo, costo, dettaglio, note)
  values (
    p_evento, v_ricavo, v_costo,
    jsonb_build_object(
      'preventivo_numero', r.preventivo_numero,
      'ricavo_preventivo', r.ricavo,
      'variazioni_ricavo', r.variazioni_ricavo,
      'costo_preventivato', r.costo_preventivato,
      'personale', r.costo_personale,
      'ore_lavorate', r.ore_lavorate,
      'rimborsi', r.costo_rimborsi,
      'noleggi', r.costo_noleggi,
      'variazioni_costo', r.variazioni_costo,
      'turni_senza_ore', r.turni_senza_ore,
      'noleggi_da_confermare', r.noleggi_da_confermare,
      'variazioni', coalesce((
        select jsonb_agg(jsonb_build_object('data', v.data, 'tipo', v.tipo, 'categoria', v.categoria, 'descrizione', v.descrizione, 'importo', v.importo) order by v.data, v.created_at)
        from public.variazioni_evento v where v.evento_id = p_evento
      ), '[]'::jsonb)
    ),
    nullif(trim(p_note), '')
  )
  returning * into out;
  return out;
end $$;

revoke all on function public.chiudi_consuntivo(uuid, text) from public, anon;
grant execute on function public.chiudi_consuntivo(uuid, text) to authenticated;
