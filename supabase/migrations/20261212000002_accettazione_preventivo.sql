-- =============================================================================
-- Link di accettazione del preventivo, con firma e richiesta di acconto.
--
-- Lo staff genera un link pubblico: il sistema congela uno snapshot di ciò che il
-- cliente vede (mai costi, margine o note interne) e salva solo l'hash del token.
-- Il cliente, senza account, accetta firmando o rifiuta. La pagina pubblica non
-- legge mai le tabelle: passa dalla Edge Function `preventivo-pubblico`, che usa
-- la service role e chiama le funzioni qui sotto (eseguibili solo da service_role).
-- Pagamento dell'acconto: per ora bonifico con conferma manuale; la tabella
-- richieste_pagamento è già pronta per un pagamento online futuro.
-- =============================================================================

create type public.stato_link_preventivo as enum ('attivo', 'accettato', 'rifiutato', 'scaduto', 'revocato');
create type public.stato_richiesta_pagamento as enum ('in_attesa', 'pagata', 'scaduta', 'annullata');

-- Dati per l'acconto (l'importo viene calcolato e congelato alla generazione del link)
alter table public.preventivi
  add column acconto_pct     numeric(5,2) check (acconto_pct between 0 and 100),
  add column acconto_importo numeric(12,2) check (acconto_importo >= 0);

alter table public.impostazioni
  add column iban_pagamenti         text,
  add column intestatario_pagamenti text,
  add column acconto_pct_default    numeric(5,2) not null default 30 check (acconto_pct_default between 0 and 100),
  add column soglia_margine_avviso  numeric(5,2) check (soglia_margine_avviso between 0 and 100);

-- -----------------------------------------------------------------------------
-- Link pubblici
-- -----------------------------------------------------------------------------
create table public.link_preventivo (
  id             uuid primary key default gen_random_uuid(),
  preventivo_id  uuid not null references public.preventivi (id) on delete cascade,
  token_hash     text not null unique,          -- sha256 esadecimale del token: il token non si salva
  snapshot       jsonb not null,                -- quello che il cliente vede e firma
  snapshot_hash  text not null,
  scade_il       timestamptz not null,
  stato          public.stato_link_preventivo not null default 'attivo',
  creato_da      uuid references public.profiles (id) on delete set null default auth.uid(),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create unique index link_preventivo_un_attivo on public.link_preventivo (preventivo_id) where stato = 'attivo';
create trigger link_preventivo_updated_at before update on public.link_preventivo
  for each row execute function public.set_updated_at();

-- Esito dato dal cliente: una riga per link, immutabile
create table public.accettazioni_preventivo (
  id               uuid primary key default gen_random_uuid(),
  link_id          uuid not null unique references public.link_preventivo (id) on delete restrict,
  preventivo_id    uuid not null references public.preventivi (id) on delete cascade,
  esito            text not null check (esito in ('accettato', 'rifiutato')),
  nome_firmatario  text not null check (length(trim(nome_firmatario)) > 1),
  email_firmatario text check (email_firmatario is null or email_firmatario ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  firma_path       text,
  snapshot_hash    text not null,
  motivo_rifiuto   text,
  ip               inet,
  user_agent       text,
  created_at       timestamptz not null default now(),
  check (esito = 'rifiutato' or (firma_path is not null and email_firmatario is not null))
);
create index accettazioni_preventivo_preventivo on public.accettazioni_preventivo (preventivo_id);

create or replace function public.accettazioni_immutabili()
returns trigger language plpgsql as $$
begin
  raise exception 'L’accettazione firmata dal cliente non si modifica' using errcode = '42501';
end $$;
create trigger accettazioni_preventivo_immutabili before update on public.accettazioni_preventivo
  for each row execute function public.accettazioni_immutabili();

-- Un preventivo firmato dal cliente resta come prova: non si elimina
create or replace function public.preventivo_firmato_non_eliminabile()
returns trigger language plpgsql as $$
begin
  if exists (select 1 from public.accettazioni_preventivo where preventivo_id = old.id) then
    raise exception 'Il cliente ha risposto online a questo preventivo: non si può eliminare' using errcode = '42501';
  end if;
  return old;
end $$;
create trigger preventivi_firmati before delete on public.preventivi
  for each row execute function public.preventivo_firmato_non_eliminabile();

-- Richieste di pagamento verso il cliente (acconto, saldo). La contabilità resta in fatture/incassi.
create table public.richieste_pagamento (
  id             uuid primary key default gen_random_uuid(),
  preventivo_id  uuid not null references public.preventivi (id) on delete cascade,
  tipo           text not null check (tipo in ('acconto', 'saldo')),
  importo        numeric(12,2) not null check (importo > 0),
  stato          public.stato_richiesta_pagamento not null default 'in_attesa',
  metodo         text not null default 'bonifico' check (metodo in ('bonifico', 'online')),
  provider       text,
  provider_ref   text,
  link_pagamento text,
  pagata_il      timestamptz,
  registrata_da  uuid references public.profiles (id) on delete set null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index richieste_pagamento_preventivo on public.richieste_pagamento (preventivo_id);
create unique index richieste_pagamento_un_acconto on public.richieste_pagamento (preventivo_id)
  where tipo = 'acconto' and stato in ('in_attesa', 'pagata');
create trigger richieste_pagamento_updated_at before update on public.richieste_pagamento
  for each row execute function public.set_updated_at();

create or replace function public.regole_richiesta_pagamento()
returns trigger language plpgsql as $$
begin
  if new.stato is distinct from old.stato then
    if new.stato = 'pagata' then
      new.pagata_il := coalesce(new.pagata_il, now());
      new.registrata_da := coalesce(auth.uid(), new.registrata_da);
    elsif old.stato = 'pagata' then
      new.pagata_il := null;
      new.registrata_da := null;
    end if;
  end if;
  return new;
end $$;
create trigger richieste_pagamento_regole before update on public.richieste_pagamento
  for each row execute function public.regole_richiesta_pagamento();

create trigger richieste_pagamento_audit after insert or update or delete on public.richieste_pagamento
  for each row execute function public.registra_audit();
create trigger link_preventivo_audit_creazione after insert on public.link_preventivo
  for each row execute function public.registra_audit();
create trigger link_preventivo_audit_stato after update on public.link_preventivo
  for each row when (old.stato is distinct from new.stato)
  execute function public.registra_audit();

-- Se lo staff riporta in bozza o chiude a mano il preventivo, il link aperto non vale più
create or replace function public.preventivo_revoca_link()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.stato is distinct from old.stato and new.stato <> 'inviato' then
    update public.link_preventivo set stato = 'revocato' where preventivo_id = new.id and stato = 'attivo';
  end if;
  return new;
end $$;
create trigger preventivi_revoca_link after update on public.preventivi
  for each row execute function public.preventivo_revoca_link();

-- -----------------------------------------------------------------------------
-- Funzioni
-- -----------------------------------------------------------------------------
create or replace function public.hash_token(p_token text)
returns text language sql immutable as $$
  select encode(sha256(convert_to(p_token, 'UTF8')), 'hex')
$$;

-- Staff: genera il link (revoca il precedente). Restituisce il token una sola volta.
create or replace function public.crea_link_preventivo(p_preventivo uuid, p_acconto_pct numeric default null, p_scade_il date default null)
returns table (link_id uuid, token text, scade_il timestamptz)
language plpgsql security definer set search_path = public as $$
declare
  p public.preventivi;
  t public.preventivi_totali;
  a public.aziende;
  imp public.impostazioni;
  pct numeric(5,2);
  acconto numeric(12,2);
  scadenza timestamptz;
  tok text;
  snap jsonb;
  nuovo uuid;
begin
  if not public.is_staff() then
    raise exception 'Solo responsabili e amministratori generano link di accettazione' using errcode = '42501';
  end if;
  select * into p from public.preventivi where id = p_preventivo for update;
  if not found then raise exception 'Preventivo non trovato' using errcode = 'P0002'; end if;
  if p.stato not in ('bozza', 'inviato') then
    raise exception 'Il preventivo ha già un esito: riportalo in bozza per generare un nuovo link' using errcode = '42501';
  end if;
  select * into t from public.preventivi_totali where preventivo_id = p.id;
  if coalesce(t.voci, 0) = 0 then
    raise exception 'Aggiungi almeno una voce prima di generare il link' using errcode = '23514';
  end if;
  select * into a from public.aziende where id = p.azienda_id;
  select * into imp from public.impostazioni where id;

  pct := coalesce(p_acconto_pct, imp.acconto_pct_default, 0);
  if pct < 0 or pct > 100 then raise exception 'Acconto tra 0 e 100%%' using errcode = '23514'; end if;
  acconto := round(t.totale * pct / 100, 2);
  scadenza := (coalesce(p_scade_il, greatest(p.valido_fino, current_date + 7)) + 1)::timestamp
              at time zone 'Europe/Rome';
  if scadenza <= now() then raise exception 'La scadenza deve essere futura' using errcode = '23514'; end if;

  -- Una bozza diventa "inviato": da qui voci e prezzi sono bloccati
  update public.preventivi set acconto_pct = pct, acconto_importo = acconto,
    stato = 'inviato' where id = p.id;
  update public.link_preventivo set stato = 'revocato' where preventivo_id = p.id and stato = 'attivo';
  select * into p from public.preventivi where id = p.id;

  snap := jsonb_build_object(
    'versione', 1,
    'emittente', jsonb_build_object('ragione_sociale', imp.ragione_sociale, 'indirizzo', imp.indirizzo_sede,
      'partita_iva', imp.partita_iva, 'email', imp.email_commerciale, 'telefono', imp.telefono_commerciale),
    'cliente', jsonb_build_object('nome', a.nome, 'referente', a.referente),
    'preventivo', jsonb_build_object('numero', p.numero, 'titolo', p.titolo, 'data_evento', p.data_evento, 'luogo', p.luogo,
      'ospiti', p.ospiti, 'data_invio', p.data_invio, 'valido_fino', p.valido_fino, 'note_cliente', p.note_cliente),
    'voci', coalesce((select jsonb_agg(jsonb_build_object('tipo', v.tipo, 'descrizione', v.descrizione, 'quantita', v.quantita,
      'ore', v.ore, 'prezzo_unitario', v.prezzo_unitario, 'importo', v.importo) order by v.ordine, v.id)
      from public.preventivo_voci v where v.preventivo_id = p.id), '[]'::jsonb),
    'totali', jsonb_build_object('subtotale', t.subtotale, 'sconto_pct', p.sconto_pct, 'sconto', t.sconto,
      'imponibile', t.imponibile, 'iva_pct', p.iva_pct, 'iva', t.iva, 'totale', t.totale),
    'condizioni', imp.condizioni_preventivo,
    'acconto', jsonb_build_object('pct', pct, 'importo', acconto),
    'pagamento', jsonb_build_object('metodo', 'bonifico', 'iban', imp.iban_pagamenti,
      'intestatario', coalesce(imp.intestatario_pagamenti, imp.ragione_sociale), 'causale', 'Acconto preventivo ' || p.numero)
  );

  tok := replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '');
  insert into public.link_preventivo (preventivo_id, token_hash, snapshot, snapshot_hash, scade_il)
  values (p.id, public.hash_token(tok), snap, encode(sha256(convert_to(snap::text, 'UTF8')), 'hex'), scadenza)
  returning id into nuovo;

  return query select nuovo, tok, scadenza;
end $$;

-- Pubblico (via Edge Function): cosa vede il cliente aprendo il link
create or replace function public.preventivo_pubblico(p_token_hash text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  l public.link_preventivo;
  acc public.accettazioni_preventivo;
  pag public.richieste_pagamento;
begin
  select * into l from public.link_preventivo where token_hash = p_token_hash;
  if not found then return jsonb_build_object('stato', 'non_trovato'); end if;
  if l.stato = 'attivo' and l.scade_il <= now() then
    update public.link_preventivo set stato = 'scaduto' where id = l.id;
    l.stato := 'scaduto';
  end if;
  if l.stato = 'revocato' then
    return jsonb_build_object('stato', 'revocato', 'emittente', l.snapshot -> 'emittente');
  end if;
  select * into acc from public.accettazioni_preventivo where link_id = l.id;
  select * into pag from public.richieste_pagamento
    where preventivo_id = l.preventivo_id and tipo = 'acconto' and stato in ('in_attesa', 'pagata');
  return jsonb_build_object(
    'stato', l.stato,
    'scade_il', l.scade_il,
    'snapshot', l.snapshot,
    'esito', case when acc.id is null then null else jsonb_build_object('esito', acc.esito, 'nome', acc.nome_firmatario, 'il', acc.created_at) end,
    'acconto_stato', pag.stato
  );
end $$;

-- Pubblico (via Edge Function): accetta o rifiuta. Una sola risposta per link.
create or replace function public.rispondi_preventivo(
  p_token_hash text, p_esito text, p_nome text, p_email text default null, p_firma_path text default null,
  p_motivo text default null, p_ip inet default null, p_user_agent text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  l public.link_preventivo;
  p public.preventivi;
  s record;
begin
  if p_esito not in ('accettato', 'rifiutato') then raise exception 'Esito non valido' using errcode = '22023'; end if;
  select * into l from public.link_preventivo where token_hash = p_token_hash for update;
  if not found then raise exception 'Link non valido' using errcode = 'P0002'; end if;
  if l.stato = 'attivo' and l.scade_il <= now() then
    update public.link_preventivo set stato = 'scaduto' where id = l.id;
    return jsonb_build_object('ok', false, 'stato', 'scaduto');
  end if;
  if l.stato <> 'attivo' then return jsonb_build_object('ok', false, 'stato', l.stato); end if;
  select * into p from public.preventivi where id = l.preventivo_id for update;
  if p.stato <> 'inviato' then
    update public.link_preventivo set stato = 'revocato' where id = l.id;
    return jsonb_build_object('ok', false, 'stato', 'revocato');
  end if;

  insert into public.accettazioni_preventivo (link_id, preventivo_id, esito, nome_firmatario, email_firmatario, firma_path,
    snapshot_hash, motivo_rifiuto, ip, user_agent)
  values (l.id, p.id, p_esito, trim(p_nome), nullif(lower(trim(coalesce(p_email, ''))), ''), p_firma_path,
    l.snapshot_hash, nullif(trim(coalesce(p_motivo, '')), ''), p_ip, left(p_user_agent, 500));

  update public.link_preventivo set stato = p_esito::public.stato_link_preventivo where id = l.id;
  update public.preventivi set stato = p_esito::public.stato_preventivo,
    motivo_esito = case when p_esito = 'rifiutato' then nullif(trim(coalesce(p_motivo, '')), '') else 'Accettato online da ' || trim(p_nome) end
  where id = p.id;

  if p_esito = 'accettato' and coalesce((l.snapshot -> 'acconto' ->> 'importo')::numeric, 0) > 0 then
    insert into public.richieste_pagamento (preventivo_id, tipo, importo, metodo)
    values (p.id, 'acconto', (l.snapshot -> 'acconto' ->> 'importo')::numeric, 'bonifico')
    on conflict do nothing;
  end if;

  for s in select id from public.profiles where ruolo in ('responsabile', 'admin') and attivo loop
    perform public.notifica(s.id, 'preventivo',
      case when p_esito = 'accettato' then 'Preventivo ' || p.numero || ' accettato' else 'Preventivo ' || p.numero || ' rifiutato' end,
      trim(p_nome) || case when p_esito = 'accettato' then ' ha firmato online.' else coalesce(': ' || nullif(trim(coalesce(p_motivo, '')), ''), ' ha rifiutato online.') end,
      '/preventivi/' || p.id, 'esito-link:' || l.id);
  end loop;

  return jsonb_build_object('ok', true, 'stato', p_esito);
end $$;

-- Pubblico (via Edge Function): il cliente chiede una modifica. Il preventivo resta inviato.
create or replace function public.richiedi_modifiche_preventivo(p_token_hash text, p_nome text, p_testo text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  l public.link_preventivo;
  s record;
  numero text;
begin
  if length(trim(coalesce(p_testo, ''))) < 3 then raise exception 'Scrivi cosa vorresti cambiare' using errcode = '23514'; end if;
  select * into l from public.link_preventivo where token_hash = p_token_hash;
  if not found or l.stato <> 'attivo' or l.scade_il <= now() then return jsonb_build_object('ok', false); end if;
  numero := l.snapshot -> 'preventivo' ->> 'numero';
  for s in select id from public.profiles where ruolo in ('responsabile', 'admin') and attivo loop
    -- Chiave al minuto: un doppio invio non duplica la notifica
    perform public.notifica(s.id, 'preventivo', 'Richiesta di modifica sul preventivo ' || numero,
      left(coalesce(nullif(trim(p_nome), '') || ': ', '') || trim(p_testo), 1000),
      '/preventivi/' || l.preventivo_id, 'modifica-link:' || l.id || ':' || to_char(now(), 'YYYYMMDDHH24MI'));
  end loop;
  return jsonb_build_object('ok', true);
end $$;

revoke execute on function public.preventivo_pubblico(text) from public, anon, authenticated;
revoke execute on function public.rispondi_preventivo(text, text, text, text, text, text, inet, text) from public, anon, authenticated;
revoke execute on function public.richiedi_modifiche_preventivo(text, text, text) from public, anon, authenticated;
grant execute on function public.preventivo_pubblico(text) to service_role;
grant execute on function public.rispondi_preventivo(text, text, text, text, text, text, inet, text) to service_role;
grant execute on function public.richiedi_modifiche_preventivo(text, text, text) to service_role;
revoke execute on function public.crea_link_preventivo(uuid, numeric, date) from public, anon;
grant execute on function public.crea_link_preventivo(uuid, numeric, date) to authenticated;

-- -----------------------------------------------------------------------------
-- Row Level Security: solo staff; nessun accesso anonimo
-- -----------------------------------------------------------------------------
alter table public.link_preventivo         enable row level security;
alter table public.accettazioni_preventivo enable row level security;
alter table public.richieste_pagamento     enable row level security;

create policy link_preventivo_select on public.link_preventivo for select to authenticated using (public.is_staff());
-- Lo staff può solo revocare; la creazione passa da crea_link_preventivo()
create policy link_preventivo_revoca on public.link_preventivo for update to authenticated
  using (public.is_staff() and stato = 'attivo') with check (public.is_staff() and stato = 'revocato');
create policy accettazioni_select on public.accettazioni_preventivo for select to authenticated using (public.is_staff());
create policy richieste_pagamento_select on public.richieste_pagamento for select to authenticated using (public.is_staff());
create policy richieste_pagamento_insert on public.richieste_pagamento for insert to authenticated with check (public.is_staff());
create policy richieste_pagamento_update on public.richieste_pagamento for update to authenticated
  using (public.is_staff()) with check (public.is_staff());
create policy richieste_pagamento_delete on public.richieste_pagamento for delete to authenticated using (public.is_admin());

revoke all on public.link_preventivo, public.accettazioni_preventivo, public.richieste_pagamento from anon;
-- Del link lo staff cambia solo lo stato (snapshot e token restano quelli generati)
revoke insert, update, delete on public.link_preventivo from authenticated;
grant update (stato) on public.link_preventivo to authenticated;
revoke insert, update, delete on public.accettazioni_preventivo from authenticated;

-- Firme: bucket privato, scritto solo dalla Edge Function (service role), letto dallo staff
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('firme', 'firme', false, 524288, array['image/png'])
on conflict (id) do nothing;

create policy firme_lettura on storage.objects for select to authenticated
  using (bucket_id = 'firme' and public.is_staff());
