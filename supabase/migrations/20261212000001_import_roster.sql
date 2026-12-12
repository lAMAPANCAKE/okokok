-- =============================================================================
-- Import roster da Excel: l'invito porta con sé i dati anagrafici del
-- collaboratore (nome, cognome, telefono, competenze), così l'import crea
-- inviti completi senza inviare email. Alla registrazione il trigger copia
-- i dati nel profilo; l'utente li conferma o corregge in "Benvenuto".
-- =============================================================================

alter table public.inviti
  add column nome       text,
  add column cognome    text,
  add column telefono   text,
  add column competenze text[] not null default '{}';

-- Come prima, ma il profilo nasce già con i dati dell'invito (se presenti).
create or replace function public.gestisci_nuovo_utente()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  inv public.inviti;
begin
  select * into inv
  from public.inviti
  where lower(email) = lower(new.email) and accettato_il is null
  order by creato_il desc
  limit 1;

  insert into public.profiles (id, email, nome, cognome, telefono, ruolo, competenze, tariffa_oraria, attivo)
  values (
    new.id,
    new.email,
    coalesce(inv.nome, ''),
    coalesce(inv.cognome, ''),
    inv.telefono,
    coalesce(inv.ruolo, 'collaboratore'),
    coalesce(inv.competenze, '{}'),
    coalesce(inv.tariffa_oraria, 0),
    inv.id is not null
  );
  insert into public.profili_privati (id) values (new.id);

  if inv.id is not null then
    update public.inviti set accettato_il = now() where id = inv.id;
  end if;
  return new;
end $$;
