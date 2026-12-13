-- Un evento pianificato può essere ancora "da confermare" (opzione del cliente, data bloccata
-- in attesa di risposta). Sul calendario della Home è arancione; confermato è verde.
alter table public.eventi add column da_confermare boolean not null default false;

-- Un evento concluso o annullato non è più in attesa di conferma
alter table public.eventi add constraint eventi_da_confermare_pianificato
  check (not da_confermare or stato = 'pianificato');
