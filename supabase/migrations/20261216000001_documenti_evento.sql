-- =============================================================================
-- Documenti per reparto (BEO / function sheet) generati dalla scheda evento.
--
-- Ogni generazione è una versione immutabile: snapshot JSON di ciò che il reparto
-- deve sapere (programma, menù, allergie, personale, carico…) e hash del contenuto.
-- Se i dati dell'evento cambiano, l'app confronta l'hash e segnala "da rigenerare";
-- le versioni precedenti restano consultabili con data e autore.
--
-- Lettura: staff tutto; collaboratore con turno confermato/completato nell'evento
-- solo i documenti interni (mai quello per il cliente). Scrittura solo dalla funzione
-- registra_documento_evento (numerazione atomica + avviso ai collaboratori).
-- =============================================================================

create type public.tipo_documento_evento as enum ('beo_sala', 'beo_cucina', 'beo_bar', 'beo_logistica', 'beo_cliente');

create table public.documenti_evento (
  id            uuid primary key default gen_random_uuid(),
  evento_id     uuid not null references public.eventi (id) on delete cascade,
  tipo          public.tipo_documento_evento not null,
  versione      integer not null check (versione > 0),
  snapshot      jsonb not null check (jsonb_typeof(snapshot) = 'object'),
  hash_sorgente text not null check (length(hash_sorgente) between 16 and 128),
  pdf_path      text,
  creato_da     uuid references public.profiles (id) on delete set null,
  created_at    timestamptz not null default now(),
  unique (evento_id, tipo, versione)
);
create index documenti_evento_evento on public.documenti_evento (evento_id, tipo, versione desc);

alter table public.documenti_evento enable row level security;
create policy documenti_evento_select on public.documenti_evento for select to authenticated
  using (
    public.is_staff()
    or (
      tipo <> 'beo_cliente'
      and exists (
        select 1 from public.turni t
        where t.evento_id = documenti_evento.evento_id
          and t.collaboratore_id = auth.uid()
          and t.stato in ('confermato', 'completato')
      )
    )
  );
-- Nessun insert/update diretto: le versioni nascono solo da registra_documento_evento
create policy documenti_evento_delete on public.documenti_evento for delete to authenticated using (public.is_admin());
revoke all on public.documenti_evento from anon;

-- Registra una nuova versione. Se l'ultima ha lo stesso hash non ne crea un'altra
-- (doppio clic, rigenerazione senza modifiche) e restituisce quella esistente.
create or replace function public.registra_documento_evento(
  p_evento uuid, p_tipo public.tipo_documento_evento, p_snapshot jsonb, p_hash text
) returns public.documenti_evento
language plpgsql security definer set search_path = public as $$
declare
  ultimo public.documenti_evento;
  nuovo  public.documenti_evento;
  nome_evento text;
  etichetta text;
  c record;
begin
  if not public.is_staff() then
    raise exception 'Solo lo staff genera i documenti dell''evento' using errcode = '42501';
  end if;
  select nome into nome_evento from public.eventi where id = p_evento;
  if nome_evento is null then
    raise exception 'Evento inesistente' using errcode = 'P0002';
  end if;
  if p_snapshot is null or jsonb_typeof(p_snapshot) <> 'object' then
    raise exception 'Contenuto del documento non valido' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtext('documenti_evento:' || p_evento || ':' || p_tipo));
  select * into ultimo from public.documenti_evento
   where evento_id = p_evento and tipo = p_tipo order by versione desc limit 1;
  if found and ultimo.hash_sorgente = p_hash then
    return ultimo;
  end if;

  insert into public.documenti_evento (evento_id, tipo, versione, snapshot, hash_sorgente, creato_da)
  values (p_evento, p_tipo, coalesce(ultimo.versione, 0) + 1, p_snapshot, p_hash, auth.uid())
  returning * into nuovo;

  -- Chi lavora all'evento sa subito che c'è una versione nuova (il documento cliente resta allo staff)
  if p_tipo <> 'beo_cliente' then
    etichetta := case p_tipo
      when 'beo_sala' then 'sala' when 'beo_cucina' then 'cucina'
      when 'beo_bar' then 'bar' else 'logistica' end;
    for c in
      select distinct collaboratore_id from public.turni
       where evento_id = p_evento and stato in ('confermato', 'completato')
    loop
      perform public.notifica(c.collaboratore_id, 'documento',
        'Documento ' || etichetta || ' aggiornato',
        nome_evento || ': versione ' || nuovo.versione || ' del documento ' || etichetta || '.',
        '/eventi/' || p_evento || '/documenti',
        'documento:' || nuovo.id || ':' || c.collaboratore_id);
    end loop;
  end if;
  return nuovo;
end $$;
revoke execute on function public.registra_documento_evento(uuid, public.tipo_documento_evento, jsonb, text) from public, anon;
grant execute on function public.registra_documento_evento(uuid, public.tipo_documento_evento, jsonb, text) to authenticated;
