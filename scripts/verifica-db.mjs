// Verifica migrazioni, RLS e trigger su Postgres in WebAssembly (PGlite) con stub minimi di Supabase.
// Uso: npm run test:db  — non richiede Docker né un progetto Supabase.
import { PGlite } from '@electric-sql/pglite'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = process.argv[2] ?? fileURLToPath(new URL('../supabase/migrations', import.meta.url))
const db = new PGlite()
let ok = 0, ko = 0
const pass = (m) => { ok++; console.log('  ✓ ' + m) }
const fail = (m) => { ko++; console.log('  ✗ ' + m) }

await db.exec(`
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  create schema auth; create schema storage;
  create table auth.users (id uuid primary key default gen_random_uuid(), email text);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
  alter table storage.objects enable row level security;
  create function storage.foldername(name text) returns text[] language sql immutable as $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
  grant usage on schema public, auth, storage to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  alter default privileges in schema public grant all on tables to anon, authenticated;
  alter default privileges in schema public grant all on sequences to anon, authenticated;
  alter default privileges in schema public grant execute on functions to anon, authenticated;
  grant all on storage.objects to authenticated;
`)

console.log('Migrazioni:')
for (const f of readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()) {
  try { await db.exec(readFileSync(join(dir, f), 'utf8')); pass(f) } catch (e) { fail(`${f}: ${e.message}`); process.exit(1) }
}

// Esegue come utente autenticato (o come service/SQL editor se id è null)
async function come(id, sql, params = []) {
  await db.exec(id ? `set role authenticated; select set_config('request.jwt.claim.sub', '${id}', false);` : `reset role; select set_config('request.jwt.claim.sub', '', false);`)
  try { return await db.query(sql, params) } finally { await db.exec('reset role') }
}
async function deveFallire(id, sql, msg) {
  try { await come(id, sql); fail(msg + ' (non ha dato errore)') } catch (e) { pass(`${msg} → bloccato: ${e.message.slice(0, 80)}`) }
}

console.log('\nRegistrazione su invito:')
await come(null, `insert into inviti (email, ruolo, tariffa_oraria) values ('admin@x.it','admin',0), ('resp@x.it','responsabile',0), ('c1@x.it','collaboratore',12), ('c2@x.it','collaboratore',13)`)
const ids = {}
for (const e of ['admin@x.it', 'resp@x.it', 'c1@x.it', 'c2@x.it', 'intruso@x.it']) {
  ids[e] = (await come(null, `insert into auth.users (email) values ($1) returning id`, [e])).rows[0].id
}
const P = (await come(null, `select email, ruolo, tariffa_oraria::float t, attivo from profiles order by email`)).rows
const prof = Object.fromEntries(P.map((r) => [r.email, r]))
prof['admin@x.it'].ruolo === 'admin' && prof['admin@x.it'].attivo ? pass('admin creato da invito, attivo') : fail('admin da invito')
prof['c1@x.it'].t === 12 ? pass('tariffa presa dall’invito') : fail('tariffa invito')
prof['intruso@x.it'].attivo === false ? pass('utente senza invito resta disattivato') : fail('utente senza invito attivo')
const inv = (await come(null, `select count(*)::int n from inviti where accettato_il is null`)).rows[0].n
inv === 0 ? pass('inviti segnati come accettati') : fail('inviti non accettati')

const [A, R, C1, C2, X] = ['admin@x.it', 'resp@x.it', 'c1@x.it', 'c2@x.it', 'intruso@x.it'].map((e) => ids[e])
await come(null, `update profiles set profilo_completo = true`)

console.log('\nPermessi sul profilo:')
await deveFallire(C1, `update profiles set ruolo = 'admin' where id = '${C1}'`, 'collaboratore si promuove admin')
await deveFallire(C1, `update profiles set tariffa_oraria = 99 where id = '${C1}'`, 'collaboratore si alza la tariffa')
const r1 = await come(C1, `update profiles set nome = 'Mario' where id = '${C1}' returning nome`)
r1.rows[0]?.nome === 'Mario' ? pass('collaboratore modifica il proprio nome') : fail('modifica nome')
const vis = (await come(C1, `select count(*)::int n from profiles`)).rows[0].n
vis === 1 ? pass('collaboratore vede solo il proprio profilo') : fail(`collaboratore vede ${vis} profili`)
const visR = (await come(R, `select count(*)::int n from profiles`)).rows[0].n
visR === 5 ? pass('responsabile vede il roster') : fail(`responsabile vede ${visR}`)
await come(C1, `update profili_privati set iban = 'IT60X0542811101000000123456' where id = '${C1}'`)
const ibanR = (await come(R, `select count(*)::int n from profili_privati where id = '${C1}'`)).rows[0].n
ibanR === 0 ? pass('responsabile NON vede IBAN del collaboratore') : fail('responsabile vede IBAN')
const ibanA = (await come(A, `select iban from profili_privati where id = '${C1}'`)).rows[0]?.iban
ibanA ? pass('admin vede IBAN') : fail('admin non vede IBAN')
const xr = (await come(X, `select public.is_staff() s`)).rows[0].s
xr === false ? pass('utente disattivato non ha permessi') : fail('disattivato con permessi')
await come(A, `update profiles set tariffa_oraria = 14 where id = '${C1}'`)
pass('admin modifica la tariffa')

console.log('\nEventi e turni:')
await deveFallire(C1, `insert into eventi (nome, data) values ('X', current_date)`, 'collaboratore crea evento')
const ev = (await come(R, `insert into eventi (nome, data, personale_richiesto) values ('Gala', current_date + 3, 3) returning id`)).rows[0].id
const t1 = (await come(R, `insert into turni (evento_id, collaboratore_id, data, ora_inizio, ora_fine, mansione, tariffa_oraria) values ('${ev}','${C1}', current_date + 3, '19:00','01:00','sala',12) returning id`)).rows[0].id
const t2 = (await come(R, `insert into turni (evento_id, collaboratore_id, data, ora_inizio, ora_fine, mansione, tariffa_oraria) values ('${ev}','${C2}', current_date + 3, '19:00','01:00','bar',13) returning id`)).rows[0].id
const evC1 = (await come(C1, `select count(*)::int n from eventi`)).rows[0].n
evC1 === 1 ? pass('collaboratore vede l’evento in cui ha un turno') : fail('collaboratore non vede evento')
const tC1 = (await come(C1, `select count(*)::int n from turni`)).rows[0].n
tC1 === 1 ? pass('collaboratore vede solo il proprio turno') : fail(`collaboratore vede ${tC1} turni`)
const evX = (await come(X, `select count(*)::int n from eventi`)).rows[0].n
evX === 0 ? pass('estraneo non vede eventi') : fail('estraneo vede eventi')
await come(C1, `update turni set tariffa_oraria = 50 where id = '${t1}'`)
;(await come(null, `select tariffa_oraria::float t from turni where id = '${t1}'`)).rows[0].t === 12 ? pass('collaboratore non cambia la tariffa del turno (0 righe aggiornate)') : fail('tariffa turno modificata dal collaboratore')
const upd = await come(C1, `update turni set stato = 'confermato' where id = '${t1}' returning id`)
upd.rows.length === 0 ? pass('collaboratore non aggiorna turni direttamente') : fail('collaboratore aggiorna turni')
await come(C1, `select rispondi_turno('${t1}', true)`)
const st = (await come(R, `select stato from turni where id = '${t1}'`)).rows[0].stato
st === 'confermato' ? pass('rispondi_turno: accettato') : fail(`stato ${st}`)
await deveFallire(C1, `select rispondi_turno('${t1}', false)`, 'risposta doppia')
await deveFallire(C1, `select rispondi_turno('${t2}', true)`, 'risposta a turno altrui')

console.log('\nOrdine di servizio:')
await come(R, `insert into ordini_servizio (evento_id, menu, scaletta) values ('${ev}', '[{"portata":"Antipasti","piatto":"Vitello tonnato","allergeni":[3,4]}]', '[{"ora":"19:00","attivita":"Arrivo ospiti"}]')`)
;(await come(C1, `select count(*)::int n from ordini_servizio`)).rows[0].n === 1 ? pass('il collaboratore con turno confermato legge l’ordine di servizio') : fail('ordine non visibile al collaboratore confermato')
;(await come(C2, `select count(*)::int n from ordini_servizio`)).rows[0].n === 0 ? pass('chi ha il turno solo proposto non lo vede') : fail('ordine visibile a turno proposto')
;(await come(X, `select count(*)::int n from ordini_servizio`)).rows[0].n === 0 ? pass('chi non lavora all’evento non lo vede') : fail('ordine visibile a estranei')
await come(C1, `update ordini_servizio set note = 'x' where evento_id = '${ev}'`)
;(await come(R, `select coalesce(note, '') n from ordini_servizio where evento_id = '${ev}'`)).rows[0].n === '' ? pass('il collaboratore non modifica l’ordine di servizio') : fail('collaboratore modifica ordine')
await deveFallire(R, `insert into ordini_servizio (evento_id, menu) values ('${ev}', '{}')`, 'menù che non è un elenco')
await come(R, `update ordini_servizio set tipologia = 'Matrimonio', ospiti_adulti = 120, ospiti_bambini = 6, maltempo = true,
  spazi = '[{"momento":"Aperitivo","bel_tempo":"Giardino","maltempo":"Sala interna"}]', ranghi = '[{"nome":"Gruppo A","arrivo":"17:30","numero":8}]' where evento_id = '${ev}'`)
const os2 = (await come(C1, `select tipologia, ospiti_adulti, maltempo, jsonb_array_length(spazi) s, jsonb_array_length(ranghi) r from ordini_servizio where evento_id = '${ev}'`)).rows[0]
os2?.tipologia === 'Matrimonio' && os2.ospiti_adulti === 120 && os2.maltempo === true && os2.s === 1 && os2.r === 1 ? pass('testata, spazi con piano maltempo e ranghi visibili al confermato') : fail('ordine completo ' + JSON.stringify(os2))
await deveFallire(R, `update ordini_servizio set ospiti_bambini = -1 where evento_id = '${ev}'`, 'ospiti negativi')
await deveFallire(R, `update ordini_servizio set tavoli = '{}' where evento_id = '${ev}'`, 'tavoli che non sono un elenco')
await come(R, `insert into storage.objects (bucket_id, name) values ('ordini-servizio', '${ev}/operativo.pdf')`)
pass('lo staff carica un allegato nella cartella dell’evento')
await deveFallire(C1, `insert into storage.objects (bucket_id, name) values ('ordini-servizio', '${ev}/mio.pdf')`, 'allegato caricato da un collaboratore')
const vede = async (u) => (await come(u, `select count(*)::int n from storage.objects where bucket_id = 'ordini-servizio'`)).rows[0].n
;(await vede(C1)) === 1 && (await vede(C2)) === 0 && (await vede(X)) === 0 ? pass('allegati visibili solo a staff e turni confermati dell’evento') : fail('visibilità allegati')
console.log('\nGruppo di lavoro:')
await come(R, `update eventi set punto_ritrovo = 'Ingresso di servizio', ora_ritrovo = '17:30', divisa = 'Camicia bianca', referente = 'Paolo 333' where id = '${ev}'`)
;(await come(C1, `select punto_ritrovo p, ora_ritrovo::text o, divisa d from eventi where id = '${ev}'`)).rows[0]?.p === 'Ingresso di servizio' ? pass('il collaboratore con turno vede punto di ritrovo e divisa') : fail('ritrovo non visibile')
await come(C1, `update eventi set divisa = 'x' where id = '${ev}'`)
;(await come(R, `select divisa from eventi where id = '${ev}'`)).rows[0].divisa === 'Camicia bianca' ? pass('il collaboratore non cambia i dati del ritrovo') : fail('collaboratore modifica divisa')

console.log('\nLista di carico:')
await come(R, `insert into liste_carico (evento_id, coperti, voci) values ('${ev}', 100, '[{"chiave":"a","reparto":"sala","voce":"Piatti piani","quantita":110,"caricato":false},{"chiave":"b","reparto":"bar","voce":"Tumbler","quantita":200,"caricato":false}]')`)
await come(C1, `select spunta_carico('${ev}', 'b', true)`)
const carico = (await come(R, `select voci from liste_carico where evento_id = '${ev}'`)).rows[0].voci
carico[1].caricato === true && carico[0].caricato === false && carico[1].quantita === 200 ? pass('il collaboratore confermato spunta una voce al carico, il resto non cambia') : fail('spunta carico ' + JSON.stringify(carico))
await deveFallire(C2, `select spunta_carico('${ev}', 'a', true)`, 'spunta da chi ha il turno solo proposto')
await deveFallire(X, `select spunta_carico('${ev}', 'a', true)`, 'spunta da chi non lavora all’evento')
await come(C1, `update liste_carico set scorta_pct = 50 where evento_id = '${ev}'`)
;(await come(R, `select scorta_pct from liste_carico where evento_id = '${ev}'`)).rows[0].scorta_pct === 10 ? pass('il collaboratore non modifica la lista di carico') : fail('collaboratore modifica lista')

console.log('\nDocumenti per reparto (BEO):')
const regDoc = (u, tipo, hash) => come(u, `select versione, id from registra_documento_evento('${ev}', '${tipo}', '{"tipo":"${tipo}","menu":[]}'::jsonb, '${hash}')`)
const d1 = (await regDoc(R, 'beo_sala', 'a'.repeat(64))).rows[0]
const d1b = (await regDoc(R, 'beo_sala', 'a'.repeat(64))).rows[0]
const d2 = (await regDoc(R, 'beo_sala', 'b'.repeat(64))).rows[0]
d1.versione === 1 && d1b.id === d1.id && d2.versione === 2 ? pass('stesso contenuto non crea versioni doppie, contenuto nuovo crea la versione 2') : fail('versioni ' + JSON.stringify({ d1, d1b, d2 }))
await regDoc(R, 'beo_cliente', 'c'.repeat(64))
const docC1 = (await come(C1, `select tipo from documenti_evento order by tipo`)).rows.map((r) => r.tipo)
docC1.length === 2 && docC1.every((t) => t === 'beo_sala') ? pass('il collaboratore confermato legge i documenti interni ma non quello del cliente') : fail('visibilità documenti ' + JSON.stringify(docC1))
;(await come(C2, `select count(*)::int n from documenti_evento`)).rows[0].n === 0 && (await come(X, `select count(*)::int n from documenti_evento`)).rows[0].n === 0
  ? pass('turno solo proposto ed estranei non vedono i documenti') : fail('documenti visibili a proposto/estraneo')
const notDoc = (await come(C1, `select titolo, link from notifiche where tipo = 'documento' order by creato_il`)).rows
notDoc.length === 2 && notDoc[0].link === `/eventi/${ev}/documenti` && /sala/.test(notDoc[0].titolo)
  ? pass('chi ha il turno confermato riceve una notifica per ogni nuova versione interna (non per il cliente)') : fail('notifiche documenti ' + JSON.stringify(notDoc))
;(await come(C2, `select count(*)::int n from notifiche where tipo = 'documento'`)).rows[0].n === 0 ? pass('chi ha il turno solo proposto non riceve la notifica') : fail('notifica a proposto')
await deveFallire(C1, `select registra_documento_evento('${ev}', 'beo_bar', '{}'::jsonb, '${'d'.repeat(64)}')`, 'documento generato da un collaboratore')
await deveFallire(R, `insert into documenti_evento (evento_id, tipo, versione, snapshot, hash_sorgente) values ('${ev}', 'beo_bar', 9, '{}', '${'e'.repeat(64)}')`, 'versione inserita senza la funzione')
await deveFallire(R, `select registra_documento_evento('${ev}', 'beo_bar', '[]'::jsonb, '${'f'.repeat(64)}')`, 'contenuto che non è un oggetto')
await come(R, `update documenti_evento set versione = 7 where evento_id = '${ev}'`)
await come(R, `delete from documenti_evento where evento_id = '${ev}'`)
;(await come(A, `select count(*)::int n from documenti_evento where versione = 7`)).rows[0].n === 0 && (await come(A, `select count(*)::int n from documenti_evento`)).rows[0].n === 3
  ? pass('le versioni non si modificano e il responsabile non le elimina') : fail('versioni modificabili')
await come(A, `delete from documenti_evento where tipo = 'beo_cliente' and evento_id = '${ev}'`)
;(await come(A, `select count(*)::int n from documenti_evento`)).rows[0].n === 2 ? pass('l’admin può eliminare una versione') : fail('admin non elimina')
;(await come(C1, `select count(*)::int n from liste_carico`)).rows[0].n === 1 ? pass('il collaboratore confermato legge la lista di carico') : fail('lista non visibile al confermato')
const regola = (await come(A, `select coperti_per_cameriere_min a, coperti_per_cameriere_max b from impostazioni`)).rows[0]
regola.a === 10 && regola.b === 12 ? pass('regola camerieri predefinita: 1 ogni 10–12 coperti') : fail('regola camerieri ' + JSON.stringify(regola))
await deveFallire(A, `update impostazioni set coperti_per_cameriere_min = 15`, 'minimo coperti per cameriere oltre il massimo')
await come(C2, `select rispondi_turno('${t2}', false, 'impegno')`)
const cop = (await come(R, `select * from eventi_copertura where evento_id = '${ev}'`)).rows[0]
cop.confermati === 1 && cop.rifiutati === 1 && cop.mancanti === 2 ? pass('copertura: 1 confermato, 1 rifiutato, mancano 2') : fail('copertura ' + JSON.stringify(cop))

console.log('\nOre e compensi:')
await come(R, `update impostazioni set magg_notturno = 99`)
;(await come(null, `select magg_notturno::float m from impostazioni`)).rows[0].m === 0 ? pass('responsabile non cambia le maggiorazioni (0 righe aggiornate)') : fail('maggiorazioni modificate dal responsabile')
await come(A, `update impostazioni set magg_notturno = 20, magg_festivo = 50`)
await deveFallire(R, `update turni set ore_totali = 6 where id = '${t2}'`, 'ore su turno rifiutato')
await deveFallire(R, `update turni set ore_totali = 6, ore_notturne = 7 where id = '${t1}'`, 'notturne > totali')
const comp = (await come(R, `update turni set ore_totali = 6, ore_notturne = 1 where id = '${t1}' returning compenso_lordo::float c, stato`)).rows[0]
comp.c === 74.4 && comp.stato === 'completato' ? pass('compenso 12 €/h × (6 + 1×20%) = 74,40 e stato completato') : fail('compenso ' + JSON.stringify(comp))
await come(A, `update impostazioni set magg_notturno = 30`)
const comp2 = (await come(R, `update turni set note = 'ok' where id = '${t1}' returning compenso_lordo::float c`)).rows[0].c
comp2 === 74.4 ? pass('cambio maggiorazioni non altera compensi già registrati') : fail('storico alterato ' + comp2)
const riep = (await come(C1, `select * from riepilogo_mensile`)).rows
riep.length === 1 && Number(riep[0].compenso_lordo) === 74.4 ? pass('riepilogo mensile del collaboratore') : fail('riepilogo ' + JSON.stringify(riep))
const riepC2 = (await come(C2, `select count(*)::int n from riepilogo_mensile`)).rows[0].n
riepC2 === 0 ? pass('riepilogo non mostra compensi altrui') : fail('riepilogo altrui visibile')
await deveFallire(R, `delete from turni where id = '${t1}'`, 'eliminazione turno completato')
await deveFallire(R, `delete from eventi where id = '${ev}'`, 'eliminazione evento con ore registrate')

console.log('\nAudit log:')
const aud = (await come(A, `select tabella, azione from audit_log`)).rows
aud.some((r) => r.tabella === 'turni' && r.azione === 'UPDATE') && aud.some((r) => r.tabella === 'profiles') && aud.some((r) => r.tabella === 'impostazioni')
  ? pass(`registrate ${aud.length} modifiche (turni, tariffe, maggiorazioni)`) : fail('audit incompleto')
const audUser = (await come(A, `select utente_id from audit_log where tabella = 'impostazioni' limit 1`)).rows[0].utente_id
audUser === A ? pass('audit registra chi ha fatto la modifica') : fail('audit senza utente')
const audR = (await come(R, `select count(*)::int n from audit_log`)).rows[0].n
audR === 0 ? pass('responsabile non legge l’audit log') : fail('responsabile legge audit')

console.log('\nStorage foto:')
await come(C1, `insert into storage.objects (bucket_id, name) values ('foto-profilo', '${C1}/foto.jpg')`)
pass('collaboratore carica nella propria cartella')
await deveFallire(C1, `insert into storage.objects (bucket_id, name) values ('foto-profilo', '${C2}/foto.jpg')`, 'caricamento nella cartella altrui')
const fotoC2 = (await come(C2, `select count(*)::int n from storage.objects where bucket_id = 'foto-profilo'`)).rows[0].n
fotoC2 === 0 ? pass('collaboratore non vede foto altrui') : fail('foto altrui visibili')
const fotoR = (await come(R, `select count(*)::int n from storage.objects where bucket_id = 'foto-profilo'`)).rows[0].n
fotoR === 1 ? pass('responsabile vede le foto del roster') : fail('responsabile non vede foto')

// ============================ Fase 2 ============================
console.log('\nNotifiche:')
const notC1 = (await come(C1, `select tipo, titolo from notifiche`)).rows
notC1.some((n) => n.titolo === 'Nuovo turno da confermare') ? pass('turno proposto → notifica al collaboratore') : fail('notifica turno mancante')
const notAltrui = (await come(C2, `select count(*)::int n from notifiche where utente_id = '${C1}'`)).rows[0].n
notAltrui === 0 ? pass('notifiche altrui non visibili') : fail('notifiche altrui visibili')
await deveFallire(C1, `select notifica('${C2}', 'x', 'falsa', null, null)`, 'utente crea notifiche a piacere')

console.log('\nDocumenti:')
const mancantiPrima = (await come(C1, `select count(*)::int n from documenti_mancanti`)).rows[0].n
mancantiPrima === 3 ? pass('3 documenti obbligatori mancanti all’inizio') : fail(`mancanti ${mancantiPrima}`)
await come(C1, `insert into storage.objects (bucket_id, name) values ('documenti', '${C1}/ci.jpg')`)
await deveFallire(C1, `insert into storage.objects (bucket_id, name) values ('documenti', '${C2}/ci.jpg')`, 'file documento nella cartella altrui')
const doc = (await come(C1, `insert into documenti (tipo, file_path, scadenza, stato_verifica) values ('carta_identita', '${C1}/ci.jpg', current_date + 10, 'approvato') returning id, stato_verifica`)).rows[0]
doc.stato_verifica === 'in_verifica' ? pass('il collaboratore non può auto-approvarsi (forzato “in verifica”)') : fail('auto-approvazione documento')
await deveFallire(C1, `insert into documenti (collaboratore_id, tipo, file_path) values ('${C2}', 'altro', 'x')`, 'documento a nome di altri')
const docR = (await come(R, `select count(*)::int n from documenti`)).rows[0].n
docR === 0 ? pass('il responsabile NON vede i documenti personali') : fail('responsabile vede documenti')
const fileR = (await come(R, `select count(*)::int n from storage.objects where bucket_id = 'documenti'`)).rows[0].n
fileR === 0 ? pass('il responsabile NON scarica i file dei documenti') : fail('responsabile vede file documenti')
const mancantiDopo = (await come(C1, `select count(*)::int n from documenti_mancanti`)).rows[0].n
mancantiDopo === 2 ? pass('dopo il caricamento ne mancano 2') : fail(`mancanti dopo ${mancantiDopo}`)
const val = (await come(C1, `select validita, giorni_alla_scadenza g from documenti_validita where id = '${doc.id}'`)).rows[0]
val.validita === 'in_scadenza' && val.g === 10 ? pass('validità: in scadenza tra 10 giorni') : fail('validità ' + JSON.stringify(val))
const appr = (await come(A, `update documenti set stato_verifica = 'approvato' where id = '${doc.id}' returning verificato_da`)).rows[0]
appr.verificato_da === A ? pass('admin approva e resta traccia di chi ha verificato') : fail('verifica admin')
;(await come(C1, `select count(*)::int n from notifiche where titolo = 'Documento approvato'`)).rows[0].n === 1 ? pass('notifica di approvazione al collaboratore') : fail('notifica approvazione')
await deveFallire(C1, `update documenti set scadenza = current_date + 900 where id = '${doc.id}'`, 'modifica di un documento già approvato')
await come(C1, `delete from documenti where id = '${doc.id}'`)
;(await come(A, `select count(*)::int n from documenti where id = '${doc.id}'`)).rows[0].n === 1 ? pass('documento approvato non eliminabile dal collaboratore') : fail('documento approvato eliminato')
const prom = (await come(null, `select genera_promemoria_scadenze() n`)).rows[0].n
const promC1 = (await come(C1, `select count(*)::int n from notifiche where tipo = 'scadenza'`)).rows[0].n
const promA = (await come(A, `select count(*)::int n from notifiche where tipo = 'scadenza'`)).rows[0].n
prom === 1 && promC1 === 1 && promA === 1 ? pass('promemoria scadenza (soglia 15 gg) a collaboratore e admin') : fail(`promemoria ${prom}/${promC1}/${promA}`)
await come(null, `select genera_promemoria_scadenze()`)
;(await come(C1, `select count(*)::int n from notifiche where tipo = 'scadenza'`)).rows[0].n === 1 ? pass('promemoria non duplicato se rilanciato') : fail('promemoria duplicato')
await deveFallire(C1, `select genera_promemoria_scadenze()`, 'utente lancia i promemoria')

console.log('\nRimborsi e pagamenti:')
const rb = (await come(C1, `insert into rimborsi (tipo, data_spesa, importo, stato) values ('viaggio', current_date, 20, 'rimborsato') returning id, stato`)).rows[0]
rb.stato === 'richiesto' ? pass('nuova richiesta forzata a “richiesto”') : fail('stato iniziale ' + rb.stato)
await deveFallire(C1, `update rimborsi set stato = 'approvato' where id = '${rb.id}'`, 'collaboratore approva il proprio rimborso')
;(await come(C2, `select count(*)::int n from rimborsi`)).rows[0].n === 0 ? pass('rimborsi altrui non visibili') : fail('rimborsi altrui visibili')
await deveFallire(R, `update rimborsi set stato = 'rimborsato' where id = '${rb.id}'`, 'rimborsato senza approvazione')
await deveFallire(R, `update rimborsi set stato = 'approvato', importo = 200 where id = '${rb.id}'`, 'responsabile cambia l’importo approvando')
await come(R, `update rimborsi set stato = 'approvato' where id = '${rb.id}'`)
const saldo1 = Number((await come(C1, `select saldo from saldi`)).rows[0].saldo)
saldo1 === 94.4 ? pass('saldo = 74,40 compensi + 20 rimborso approvato = 94,40') : fail('saldo ' + saldo1)
await come(R, `update rimborsi set stato = 'rimborsato' where id = '${rb.id}'`)
const pagR = (await come(C1, `select tipo, importo::float i from pagamenti`)).rows
pagR.length === 1 && pagR[0].tipo === 'rimborso' && pagR[0].i === 20 ? pass('rimborso pagato → pagamento registrato automaticamente') : fail('pagamento rimborso ' + JSON.stringify(pagR))
await deveFallire(R, `update rimborsi set stato = 'rifiutato' where id = '${rb.id}'`, 'modifica di un rimborso già pagato')
await deveFallire(A, `delete from pagamenti where tipo = 'rimborso'`, 'eliminazione del pagamento di un rimborso')
await deveFallire(C1, `insert into pagamenti (collaboratore_id, importo) values ('${C1}', 1000)`, 'collaboratore registra un pagamento')
await come(R, `insert into pagamenti (collaboratore_id, importo, tipo) values ('${C1}', 50, 'acconto')`)
const saldo2 = (await come(C1, `select compensi::float c, rimborsi::float r, pagato::float p, saldo::float s from saldi`)).rows[0]
saldo2.s === 24.4 && saldo2.p === 70 ? pass('saldo dopo acconto 50 € e rimborso pagato: 24,40 € dovuti') : fail('saldo2 ' + JSON.stringify(saldo2))
;(await come(C1, `select count(*)::int n from saldi`)).rows[0].n === 1 ? pass('il collaboratore vede solo il proprio saldo') : fail('saldi altrui visibili')
const mov = (await come(C1, `select tipo from movimenti`)).rows.map((r) => r.tipo).sort()
JSON.stringify(mov) === JSON.stringify(['compenso', 'pagamento', 'pagamento', 'rimborso']) ? pass('movimenti: compenso, rimborso, 2 pagamenti') : fail('movimenti ' + JSON.stringify(mov))
const rbR = (await come(R, `insert into rimborsi (tipo, data_spesa, importo) values ('pasti', current_date, 15) returning id`)).rows[0].id
await deveFallire(R, `update rimborsi set stato = 'approvato' where id = '${rbR}'`, 'responsabile approva un proprio rimborso')
await come(A, `update rimborsi set stato = 'approvato' where id = '${rbR}'`)
pass('l’admin può approvare il rimborso del responsabile')
await come(C1, `insert into storage.objects (bucket_id, name) values ('ricevute', '${C1}/scontrino.jpg')`)
;(await come(R, `select count(*)::int n from storage.objects where bucket_id = 'ricevute'`)).rows[0].n === 1 ? pass('il responsabile vede le ricevute da approvare') : fail('ricevute non visibili allo staff')
;(await come(C2, `select count(*)::int n from storage.objects where bucket_id = 'ricevute'`)).rows[0].n === 0 ? pass('ricevute altrui non visibili') : fail('ricevute altrui visibili')
const audP = (await come(A, `select count(*)::int n from audit_log where tabella in ('pagamenti', 'rimborsi', 'documenti')`)).rows[0].n
audP >= 5 ? pass(`audit su pagamenti/rimborsi/documenti (${audP} voci)`) : fail('audit fase 2 ' + audP)

// ============================ Fase 3 ============================
console.log('\nCRM, preventivi e sopralluoghi:')
await deveFallire(C1, `insert into aziende (nome) values ('X')`, 'collaboratore crea un’azienda')
const az = (await come(R, `insert into aziende (nome, referente) values ('Cliente Prova', 'Rossi') returning id, stato_pipeline, responsabile_id`)).rows[0]
az.stato_pipeline === 'da_contattare' && az.responsabile_id === R ? pass('azienda creata “da contattare”, assegnata a chi la crea') : fail('azienda ' + JSON.stringify(az))
;(await come(C1, `select count(*)::int n from aziende`)).rows[0].n === 0 ? pass('il collaboratore non vede il CRM') : fail('collaboratore vede aziende')
const so = (await come(R, `insert into sopralluoghi (azienda_id, titolo, checklist) values ('${az.id}', 'Villa', '[{"chiave":"accessi","stato":"ok"}]') returning id`)).rows[0].id
;(await come(C1, `select count(*)::int n from sopralluoghi`)).rows[0].n === 0 ? pass('il collaboratore non vede i sopralluoghi') : fail('collaboratore vede sopralluoghi')
const zona = (await come(R, `insert into sopralluogo_zone (sopralluogo_id, tipo, nome, voci) values ('${so}', 'bar', 'Bar', '["Bancone bar operativo"]') returning id`)).rows[0].id
;(await come(C1, `select count(*)::int n from sopralluogo_zone`)).rows[0].n === 0 ? pass('il collaboratore non vede le zone del sopralluogo') : fail('collaboratore vede zone')
await deveFallire(R, `insert into sopralluogo_zone (sopralluogo_id, tipo, nome) values ('${so}', 'piscina', 'X')`, 'zona di tipo sconosciuto')
const orig = (await come(R, `insert into sopralluogo_file (sopralluogo_id, zona_id, file_path, tipo) values ('${so}', '${zona}', '${so}/vuota.jpg', 'foto') returning id`)).rows[0].id
await come(R, `insert into sopralluogo_file (sopralluogo_id, zona_id, origine_id, file_path, tipo, scelto) values ('${so}', '${zona}', '${orig}', '${so}/allestita.jpg', 'rendering', true)`)
;(await come(R, `select count(*)::int n from sopralluogo_file where zona_id = '${zona}' and tipo = 'rendering' and origine_id = '${orig}'`)).rows[0].n === 1 ? pass('rendering della zona collegato alla foto originale') : fail('rendering zona')
await come(R, `delete from sopralluogo_zone where id = '${zona}'`)
;(await come(R, `select count(*)::int n from sopralluogo_file where file_path like '${so}/%alla%' or file_path like '${so}/vuota%'`)).rows[0].n === 0 ? pass('eliminando la zona si eliminano le sue foto') : fail('foto zona orfane')
await come(R, `update sopralluoghi set allestimento = '{"versione":1,"oggetti":[{"id":"t1","tipo":"tondo_150","x":0,"z":0,"rot":0,"sedie":8}]}' where id = '${so}'`)
;(await come(R, `select allestimento->'oggetti'->0->>'tipo' t from sopralluoghi where id = '${so}'`)).rows[0].t === 'tondo_150' ? pass('allestimento 3D salvato sul sopralluogo') : fail('allestimento 3D')
await deveFallire(R, `update sopralluoghi set allestimento = '[]' where id = '${so}'`, 'allestimento 3D che non è un oggetto')
await come(R, `insert into storage.objects (bucket_id, name) values ('sopralluoghi', '${so}/foto.jpg')`)
await deveFallire(C1, `insert into storage.objects (bucket_id, name) values ('sopralluoghi', '${so}/x.jpg')`, 'collaboratore carica foto di sopralluogo')
;(await come(C1, `select count(*)::int n from storage.objects where bucket_id = 'sopralluoghi'`)).rows[0].n === 0 ? pass('foto sopralluoghi riservate allo staff') : fail('foto sopralluoghi visibili')

const p1 = (await come(R, `insert into preventivi (azienda_id, sopralluogo_id, titolo, stato, iva_pct, sconto_pct) values ('${az.id}', '${so}', 'Gala', 'accettato', 22, 10) returning id, numero, stato, valido_fino`)).rows[0]
const p2 = (await come(A, `insert into preventivi (azienda_id, titolo) values ('${az.id}', 'Cena') returning numero`)).rows[0]
const anno = new Date().getFullYear()
p1.numero === `${anno}-001` && p2.numero === `${anno}-002` ? pass(`numerazione progressiva ${p1.numero}, ${p2.numero}`) : fail('numerazione ' + p1.numero + ' ' + p2.numero)
p1.stato === 'bozza' && p1.valido_fino ? pass('nuovo preventivo sempre in bozza, con validità predefinita') : fail('stato iniziale ' + p1.stato)
await come(R, `insert into preventivo_voci (preventivo_id, tipo, descrizione, quantita, ore, prezzo_unitario, costo_unitario) values
  ('${p1.id}', 'personale', 'Camerieri', 4, 6, 25, 15),
  ('${p1.id}', 'servizio', 'Guardaroba', 1, null, 100, 40)`)
const tot = (await come(R, `select subtotale::float s, sconto::float sc, imponibile::float i, iva::float v, totale::float t, costo::float c, margine::float m, margine_pct::float mp, persone::float pe from preventivi_totali where preventivo_id = '${p1.id}'`)).rows[0]
tot.s === 700 && tot.sc === 70 && tot.i === 630 && tot.v === 138.6 && tot.t === 768.6 && tot.c === 400 && tot.m === 230 && tot.pe === 4
  ? pass('totali: 700 − 10% = 630 + IVA 138,60 = 768,60; costo 400, margine 230 (36,5%)') : fail('totali ' + JSON.stringify(tot))
;(await come(C1, `select count(*)::int n from preventivi_totali`)).rows[0].n === 0 ? pass('margini invisibili al collaboratore') : fail('collaboratore vede margini')
await come(R, `update preventivi set stato = 'inviato' where id = '${p1.id}'`)
const dopoInvio = (await come(R, `select p.data_invio, a.stato_pipeline from preventivi p join aziende a on a.id = p.azienda_id where p.id = '${p1.id}'`)).rows[0]
dopoInvio.data_invio && dopoInvio.stato_pipeline === 'in_trattativa' ? pass('inviato → data di invio e azienda “in trattativa”') : fail('invio ' + JSON.stringify(dopoInvio))
await deveFallire(R, `update preventivi set sconto_pct = 50 where id = '${p1.id}'`, 'modifica di un preventivo già inviato')
await deveFallire(R, `insert into preventivo_voci (preventivo_id, descrizione) values ('${p1.id}', 'extra')`, 'nuova voce su preventivo inviato')
await deveFallire(R, `delete from preventivo_voci where preventivo_id = '${p1.id}'`, 'eliminazione voci da preventivo inviato')
await come(R, `update preventivi set note_interne = 'cliente chiede sconto' where id = '${p1.id}'`)
pass('note interne modificabili anche dopo l’invio')
await come(R, `delete from preventivi where id = '${p1.id}'`)
;(await come(R, `select count(*)::int n from preventivi where id = '${p1.id}'`)).rows[0].n === 1 ? pass('il responsabile non elimina un preventivo inviato') : fail('preventivo inviato eliminato')
await come(R, `update preventivi set stato = 'accettato' where id = '${p1.id}'`)
const acc = (await come(R, `select p.data_esito, a.stato_pipeline from preventivi p join aziende a on a.id = p.azienda_id where p.id = '${p1.id}'`)).rows[0]
acc.data_esito && acc.stato_pipeline === 'cliente_attivo' ? pass('accettato → azienda “cliente attivo”') : fail('accettato ' + JSON.stringify(acc))
await come(R, `update preventivi set stato = 'bozza' where id = '${p1.id}'`)
const riaperto = (await come(R, `select data_invio, data_esito from preventivi where id = '${p1.id}'`)).rows[0]
!riaperto.data_invio && !riaperto.data_esito ? pass('riportato in bozza: date di invio ed esito azzerate') : fail('riapertura ' + JSON.stringify(riaperto))
await deveFallire(R, `update preventivi set progressivo = 99 where id = '${p1.id}'`, 'cambio del numero di preventivo')
;(await come(A, `select count(*)::int n from audit_log where tabella = 'preventivi'`)).rows[0].n >= 3 ? pass('cambi di stato dei preventivi nel registro modifiche') : fail('audit preventivi')

await come(R, `insert into followup (azienda_id, data, nota) values ('${az.id}', current_date - 1, 'Richiamare per conferma')`)
await come(R, `insert into followup (azienda_id, data, nota) values ('${az.id}', current_date + 7, 'Più avanti')`)
const nfu = (await come(null, `select genera_promemoria_followup() n`)).rows[0].n
const notFu = (await come(R, `select titolo, link from notifiche where tipo = 'followup'`)).rows
nfu === 1 && notFu.length === 1 && notFu[0].link === `/crm/${az.id}` ? pass('follow-up scaduto → notifica a chi è assegnato (solo quelli dovuti)') : fail(`follow-up ${nfu} ${JSON.stringify(notFu)}`)
await come(null, `select genera_promemoria_followup()`)
;(await come(R, `select count(*)::int n from notifiche where tipo = 'followup'`)).rows[0].n === 1 ? pass('promemoria follow-up non duplicato') : fail('follow-up duplicato')
;(await come(C1, `select count(*)::int n from followup`)).rows[0].n === 0 ? pass('follow-up invisibili al collaboratore') : fail('follow-up visibili')
await come(R, `update eventi set azienda_id = '${az.id}' where id = '${ev}'`)
pass('evento collegato all’azienda cliente')

// ============================ Fase 4 ============================
console.log('\nDisponibilità, valutazioni, push, report:')
const dataEv = (await come(null, `select data::text d from eventi where id = '${ev}'`)).rows[0].d
const t3 = (await come(R, `insert into turni (evento_id, collaboratore_id, data, ora_inizio, ora_fine, mansione, tariffa_oraria) values ('${ev}','${C2}', '${dataEv}', '19:00','23:00','bar',13) returning id`)).rows[0].id
await come(C2, `insert into indisponibilita (data, nota) values ('${dataEv}', 'impegno familiare')`)
;(await come(R, `select count(*)::int n from indisponibilita where collaboratore_id = '${C2}'`)).rows[0].n === 1 ? pass('lo staff vede le indisponibilità per assegnare i turni') : fail('indisponibilità non visibile allo staff')
;(await come(C1, `select count(*)::int n from indisponibilita`)).rows[0].n === 0 ? pass('indisponibilità altrui non visibili') : fail('indisponibilità altrui visibili')
await deveFallire(C1, `insert into indisponibilita (collaboratore_id, data) values ('${C2}', current_date)`, 'segnare indisponibile un altro')
await deveFallire(C2, `insert into indisponibilita (data) values ('${dataEv}')`, 'stesso giorno due volte')
;(await come(R, `select count(*)::int n from notifiche where tipo = 'indisponibilita'`)).rows[0].n === 1 ? pass('chi ha creato l’evento viene avvisato dell’indisponibilità su un turno già proposto') : fail('avviso indisponibilità mancante')
await come(R, `delete from turni where id = '${t3}'`)

await deveFallire(R, `insert into valutazioni (evento_id, collaboratore_id, punteggio) values ('${ev}', '${C2}', 4)`, 'valutare chi non ha lavorato all’evento')
await deveFallire(R, `insert into valutazioni (evento_id, collaboratore_id, punteggio) values ('${ev}', '${C1}', 6)`, 'punteggio fuori scala 1–5')
await come(R, `insert into valutazioni (evento_id, collaboratore_id, punteggio, note) values ('${ev}', '${C1}', 4, 'puntuale')`)
await deveFallire(R, `insert into valutazioni (evento_id, collaboratore_id, punteggio) values ('${ev}', '${C1}', 5)`, 'doppia valutazione per lo stesso evento')
const media = (await come(A, `select media::float m, valutazioni n from valutazioni_medie where collaboratore_id = '${C1}'`)).rows[0]
media.m === 4 && media.n === 1 ? pass('media valutazioni 4,0 su 1 evento') : fail('media ' + JSON.stringify(media))
;(await come(C1, `select count(*)::int n from valutazioni`)).rows[0].n === 0 ? pass('il collaboratore non vede le valutazioni') : fail('valutazioni visibili al collaboratore')

await come(C1, `insert into push_iscrizioni (endpoint, p256dh, auth) values ('https://push.example/1', 'k', 'a')`)
;(await come(C2, `select count(*)::int n from push_iscrizioni`)).rows[0].n === 0 ? pass('iscrizioni push private') : fail('iscrizioni push altrui visibili')
await deveFallire(C2, `insert into push_iscrizioni (utente_id, endpoint, p256dh, auth) values ('${C1}', 'https://push.example/2', 'k', 'a')`, 'iscrivere un altro utente ai push')
await come(null, `select notifica('${C1}', 'test', 'Prova push', null, null)`)
pass('senza pg_net/Vault la notifica in-app funziona comunque (push saltato)')

await come(R, `update preventivi set evento_id = '${ev}', stato = 'inviato' where id = '${p1.id}'`)
await come(R, `update preventivi set stato = 'accettato' where id = '${p1.id}'`)
await come(C1, `insert into rimborsi (tipo, data_spesa, importo, evento_id) values ('viaggio', current_date, 10, '${ev}')`)
await come(R, `update rimborsi set stato = 'approvato' where evento_id = '${ev}'`)
const rep = (await come(R, `select ricavo::float r, costo_preventivato::float cp, costo_personale::float cpe, costo_rimborsi::float cr, preventivo_numero n from report_eventi where evento_id = '${ev}'`)).rows[0]
rep.r === 630 && rep.cp === 400 && rep.cpe === 74.4 && rep.cr === 10 && rep.n === p1.numero
  ? pass('report evento: ricavo 630, costo personale 74,40 + rimborsi 10 (preventivato 400)') : fail('report ' + JSON.stringify(rep))
;(await come(C1, `select count(*)::int n from report_eventi where ricavo > 0`)).rows[0].n === 0 ? pass('il collaboratore non vede ricavi e margini') : fail('ricavi visibili al collaboratore')

// ============================ Fatture e incassi ============================
console.log('\nFatture e incassi:')
await deveFallire(R, `insert into fatture (numero, azienda_id, descrizione, imponibile) values ('1', '${az.id}', 'Gala', 630)`, 'il responsabile emette una fattura')
const fa = (await come(A, `insert into fatture (numero, azienda_id, preventivo_id, evento_id, descrizione, imponibile, iva_pct) values ('1', '${az.id}', '${p1.id}', '${ev}', 'Gala', 630, 22) returning id, iva::float iva, totale::float t`)).rows[0]
fa.iva === 138.6 && fa.t === 768.6 ? pass('fattura 630 + IVA 22% = 768,60') : fail('totali fattura ' + JSON.stringify(fa))
await deveFallire(A, `insert into fatture (numero, azienda_id, descrizione, imponibile) values ('1', '${az.id}', 'Doppia', 10)`, 'stesso numero di fattura nello stesso anno')
await deveFallire(A, `insert into fatture (numero, azienda_id, descrizione, imponibile, data_emissione, data_scadenza) values ('9', '${az.id}', 'X', 10, current_date, current_date - 1)`, 'scadenza prima dell’emissione')
;(await come(R, `select count(*)::int n from fatture_stato`)).rows[0].n === 0 ? pass('fatture invisibili al responsabile') : fail('responsabile vede fatture')
;(await come(C1, `select count(*)::int n from fatture_stato`)).rows[0].n === 0 ? pass('fatture invisibili al collaboratore') : fail('collaboratore vede fatture')
const statoF = async () => (await come(A, `select stato, incassato::float i, residuo::float r from fatture_stato where id = '${fa.id}'`)).rows[0]
;(await statoF()).stato === 'da_incassare' ? pass('nuova fattura “da incassare”') : fail('stato iniziale fattura')
await come(A, `insert into incassi (fattura_id, importo) values ('${fa.id}', 300)`)
const s1 = await statoF()
s1.stato === 'parziale' && s1.r === 468.6 ? pass('incasso parziale: restano 468,60') : fail('parziale ' + JSON.stringify(s1))
await deveFallire(A, `insert into incassi (fattura_id, importo) values ('${fa.id}', 500)`, 'incasso oltre il totale')
await deveFallire(R, `insert into incassi (fattura_id, importo) values ('${fa.id}', 10)`, 'il responsabile registra un incasso')
await deveFallire(A, `update fatture set annullata = true where id = '${fa.id}'`, 'annullare una fattura con incassi')
await deveFallire(A, `update fatture set imponibile = 100 where id = '${fa.id}'`, 'totale sotto quanto già incassato')
await deveFallire(A, `delete from fatture where id = '${fa.id}'`, 'eliminare una fattura con incassi')
await come(A, `insert into incassi (fattura_id, importo, metodo) values ('${fa.id}', 468.6, 'contanti')`)
;(await statoF()).stato === 'pagata' ? pass('saldata con il secondo incasso → pagata') : fail('stato dopo saldo')
const fs = (await come(A, `insert into fatture (numero, azienda_id, descrizione, imponibile, data_emissione, data_scadenza) values ('2', '${az.id}', 'Vecchia', 100, current_date - 60, current_date - 30) returning id`)).rows[0].id
;(await come(A, `select stato from fatture_stato where id = '${fs}'`)).rows[0].stato === 'scaduta' ? pass('non pagata oltre la scadenza → scaduta') : fail('scaduta')
await come(A, `update fatture set annullata = true where id = '${fs}'`)
;(await come(A, `select stato from fatture_stato where id = '${fs}'`)).rows[0].stato === 'annullata' ? pass('fattura senza incassi annullata') : fail('annullamento')
await deveFallire(A, `insert into incassi (fattura_id, importo) values ('${fs}', 10)`, 'incasso su fattura annullata')
;(await come(A, `select count(*)::int n from audit_log where tabella in ('fatture', 'incassi')`)).rows[0].n >= 5 ? pass('fatture e incassi nel registro modifiche') : fail('audit fatture')

console.log('\nImport Excel (inviti con dati anagrafici, aziende):')
await come(A, `insert into inviti (email, nome, cognome, telefono, competenze, ruolo, tariffa_oraria) values ('importato@x.it', 'Mario', 'Rossi', '3331234567', array['cameriere','bartender'], 'collaboratore', 15)`)
pass('admin crea un invito con dati anagrafici (import roster)')
await deveFallire(R, `insert into inviti (email) values ('altro@x.it')`, 'il responsabile crea un invito')
await deveFallire(A, `insert into inviti (email) values ('IMPORTATO@x.it')`, 'invito duplicato per la stessa email')
const idImportato = (await come(null, `insert into auth.users (email) values ('importato@x.it') returning id`)).rows[0].id
const pImp = (await come(null, `select nome, cognome, telefono, competenze, tariffa_oraria::float t, attivo from profiles where id = '${idImportato}'`)).rows[0]
pImp.nome === 'Mario' && pImp.cognome === 'Rossi' && pImp.telefono === '3331234567' && pImp.competenze.join(',') === 'cameriere,bartender' && pImp.t === 15 && pImp.attivo
  ? pass('alla registrazione il profilo eredita nome, telefono, competenze e tariffa dall’invito')
  : fail('dati invito non copiati nel profilo ' + JSON.stringify(pImp))
await deveFallire(C1, `insert into aziende (nome) values ('Azienda del collaboratore')`, 'il collaboratore crea un’azienda')
const azImp = (await come(R, `insert into aziende (nome, email, partita_iva) values ('Azienda Importata', 'info@importata.it', '01234567890') returning id`)).rows[0]
azImp.id ? pass('il responsabile importa un’azienda nel CRM') : fail('import azienda da responsabile')

console.log('\nLink di accettazione del preventivo:')
{
  const comeAnon = async (sql) => { await db.exec('set role anon'); try { return await db.query(sql) } finally { await db.exec('reset role') } }
  const hash = async (t) => (await come(null, `select hash_token($1) h`, [t])).rows[0].h
  await come(A, `update impostazioni set iban_pagamenti = 'IT00X0000000000000000000000', acconto_pct_default = 30, condizioni_preventivo = 'Condizioni di prova'`)
  const pl = (await come(R, `insert into preventivi (azienda_id, titolo, note_interne) values ('${az.id}', 'Link', 'SEGRETO-INTERNO') returning id`)).rows[0].id
  await come(R, `insert into preventivo_voci (preventivo_id, tipo, descrizione, quantita, prezzo_unitario, costo_unitario) values ('${pl}', 'servizio', 'Allestimento', 2, 500, 321.5)`)
  await deveFallire(C1, `select * from crea_link_preventivo('${pl}')`, 'il collaboratore genera un link')
  await deveFallire(R, `insert into link_preventivo (preventivo_id, token_hash, snapshot, snapshot_hash, scade_il) values ('${pl}', 'x', '{}', 'x', now() + interval '1 day')`, 'link inserito a mano senza passare dalla funzione')
  const l1 = (await come(R, `select * from crea_link_preventivo('${pl}')`)).rows[0]
  const dopo = (await come(R, `select stato, acconto_pct::float pct, acconto_importo::float imp from preventivi where id = '${pl}'`)).rows[0]
  l1.token.length === 64 && dopo.stato === 'inviato' && dopo.pct === 30 && dopo.imp === 366
    ? pass('link generato: bozza → inviato, acconto 30% di 1.220 € = 366 €') : fail('crea link ' + JSON.stringify({ l1, dopo }))
  const salvato = (await come(R, `select token_hash, snapshot::text s from link_preventivo where id = '${l1.link_id}'`)).rows[0]
  salvato.token_hash === await hash(l1.token) && !salvato.s.includes(l1.token) ? pass('in database solo l’hash del token') : fail('token salvato in chiaro')
  ;!/costo|margine|note_interne|SEGRETO-INTERNO|321/.test(salvato.s) ? pass('lo snapshot per il cliente non contiene costi, margine né note interne') : fail('snapshot espone dati interni: ' + salvato.s)
  await deveFallire(R, `update link_preventivo set snapshot = '{}' where id = '${l1.link_id}'`, 'modifica dello snapshot da parte dello staff')
  try { const r = await comeAnon(`select count(*)::int n from link_preventivo`); r.rows[0].n === 0 ? pass('lettura anonima dei link: nessuna riga') : fail('anonimo legge i link') } catch { pass('lettura anonima dei link → bloccata') }
  try { await comeAnon(`select preventivo_pubblico('x')`); fail('anonimo chiama preventivo_pubblico') } catch { pass('anonimo non chiama le funzioni pubbliche direttamente (solo la Edge Function)') }
  await deveFallire(C1, `select rispondi_preventivo('${await hash(l1.token)}', 'accettato', 'Mario Rossi', 'm@x.it', 'f.png')`, 'utente autenticato chiama rispondi_preventivo')
  const vista = (await come(null, `select preventivo_pubblico($1) j`, [await hash(l1.token)])).rows[0].j
  vista.stato === 'attivo' && vista.snapshot.totali.totale == 1220 && vista.snapshot.voci.length === 1 && vista.snapshot.pagamento.iban
    ? pass('la pagina pubblica riceve voci, totale e coordinate di pagamento') : fail('vista pubblica ' + JSON.stringify(vista))

  const l2 = (await come(R, `select * from crea_link_preventivo('${pl}', 50)`)).rows[0]
  const vecchio = (await come(null, `select preventivo_pubblico($1) j`, [await hash(l1.token)])).rows[0].j
  vecchio.stato === 'revocato' && !vecchio.snapshot ? pass('rigenerare revoca il link precedente') : fail('vecchio link ' + JSON.stringify(vecchio))
  const conVecchio = (await come(null, `select rispondi_preventivo($1, 'accettato', 'Mario Rossi', 'm@x.it', 'f.png') j`, [await hash(l1.token)])).rows[0].j
  conVecchio.ok === false ? pass('con il link revocato non si accetta') : fail('accettato con link revocato')
  await deveFallire(null, `select rispondi_preventivo('${await hash(l2.token)}', 'accettato', 'Mario Rossi', 'm@x.it', null)`, 'accettazione senza firma')
  const ok = (await come(null, `select rispondi_preventivo($1, 'accettato', 'Mario Rossi', 'Mario@X.it', 'abc/f.png', null, '1.2.3.4', 'Test') j`, [await hash(l2.token)])).rows[0].j
  const stato = (await come(null, `select p.stato, p.data_esito, a.stato_pipeline, (select importo::float from richieste_pagamento where preventivo_id = p.id and tipo = 'acconto') acc,
    (select count(*)::int from notifiche where chiave = 'esito-link:${l2.link_id}') nn, (select email_firmatario from accettazioni_preventivo where preventivo_id = p.id) em
    from preventivi p join aziende a on a.id = p.azienda_id where p.id = '${pl}'`)).rows[0]
  ok.ok && stato.stato === 'accettato' && stato.data_esito && stato.stato_pipeline === 'cliente_attivo' && stato.acc === 610 && stato.nn >= 2 && stato.em === 'mario@x.it'
    ? pass('accettazione: preventivo accettato, pipeline aggiornata, acconto 610 € in attesa, staff notificato') : fail('accettazione ' + JSON.stringify({ ok, stato }))
  const doppia = (await come(null, `select rispondi_preventivo($1, 'rifiutato', 'Altro', null, null) j`, [await hash(l2.token)])).rows[0].j
  doppia.ok === false && doppia.stato === 'accettato' ? pass('seconda risposta sullo stesso link rifiutata') : fail('doppia risposta ' + JSON.stringify(doppia))
  await deveFallire(null, `update accettazioni_preventivo set nome_firmatario = 'Falso'`, 'modifica dell’accettazione firmata')
  await deveFallire(A, `delete from preventivi where id = '${pl}'`, 'eliminazione di un preventivo firmato dal cliente')
  await come(C1, `update richieste_pagamento set stato = 'pagata'`)
  ;(await come(null, `select stato from richieste_pagamento where preventivo_id = '${pl}'`)).rows[0].stato === 'in_attesa' ? pass('il collaboratore non segna pagato un acconto') : fail('collaboratore segna pagato')
  await come(R, `update richieste_pagamento set stato = 'pagata' where preventivo_id = '${pl}'`)
  const pagata = (await come(R, `select pagata_il, registrata_da from richieste_pagamento where preventivo_id = '${pl}'`)).rows[0]
  pagata.pagata_il && pagata.registrata_da === R ? pass('bonifico ricevuto: data e chi l’ha registrato') : fail('pagata ' + JSON.stringify(pagata))

  const ps = (await come(R, `insert into preventivi (azienda_id, titolo) values ('${az.id}', 'Scade') returning id`)).rows[0].id
  await come(R, `insert into preventivo_voci (preventivo_id, descrizione, quantita, ore, prezzo_unitario) values ('${ps}', 'Camerieri', 2, 5, 20)`)
  const l3 = (await come(R, `select * from crea_link_preventivo('${ps}', 0)`)).rows[0]
  const mod = (await come(null, `select richiedi_modifiche_preventivo($1, 'Anna', 'Si può spostare alle 20?') j`, [await hash(l3.token)])).rows[0].j
  const nMod = (await come(null, `select count(*)::int n from notifiche where chiave like 'modifica-link:${l3.link_id}:%'`)).rows[0].n
  mod.ok && nMod >= 2 ? pass('richiesta di modifica notificata allo staff, preventivo resta inviato') : fail('richiesta modifiche')
  await come(null, `update link_preventivo set scade_il = now() - interval '1 minute' where id = '${l3.link_id}'`)
  const scaduto = (await come(null, `select preventivo_pubblico($1) j`, [await hash(l3.token)])).rows[0].j
  const rispScaduto = (await come(null, `select rispondi_preventivo($1, 'accettato', 'Anna Bianchi', 'a@x.it', 'f.png') j`, [await hash(l3.token)])).rows[0].j
  scaduto.stato === 'scaduto' && rispScaduto.ok === false ? pass('link scaduto: si vede ma non si accetta') : fail('scaduto ' + JSON.stringify({ scaduto, rispScaduto }))
  const l4 = (await come(R, `select * from crea_link_preventivo('${ps}', 0)`)).rows[0]
  await come(R, `update preventivi set stato = 'bozza' where id = '${ps}'`)
  ;(await come(null, `select preventivo_pubblico($1) j`, [await hash(l4.token)])).rows[0].j.stato === 'revocato'
    ? pass('riportare in bozza revoca il link aperto') : fail('bozza non revoca il link')
  ;(await come(null, `select count(*)::int n from richieste_pagamento where preventivo_id = '${ps}'`)).rows[0].n === 0 ? pass('acconto 0%: nessuna richiesta di pagamento') : fail('acconto 0')
}

console.log('\nCopertura per mansione e inviti a ondate:')
{
  // Altri 5 collaboratori: 3 nel gruppo "fidati", uno indisponibile, uno già impegnato
  const col = []
  for (let i = 1; i <= 5; i++) {
    await come(null, `insert into inviti (email, ruolo, tariffa_oraria) values ('col${i}@x.it', 'collaboratore', 12)`)
    col.push((await come(null, `insert into auth.users (email) values ('col${i}@x.it') returning id`)).rows[0].id)
  }
  // C1 e C2 erano già nell'evento di prova: qui servono liberi, quindi uso un evento in un'altra data
  const evc = (await come(R, `insert into eventi (nome, data) values ('Gala copertura', current_date + 20) returning id`)).rows[0].id
  const altro = (await come(R, `insert into eventi (nome, data) values ('Altro evento', current_date + 20) returning id`)).rows[0].id
  await come(R, `insert into turni (evento_id, collaboratore_id, data, ora_inizio, ora_fine, mansione, tariffa_oraria, stato)
    values ('${altro}', '${col[4]}', current_date + 20, '20:00', '22:00', 'sala', 12, 'confermato')`)
  await come(null, `insert into indisponibilita (collaboratore_id, data) values ('${col[3]}', current_date + 20)`)
  const g = (await come(R, `insert into gruppi_personale (nome) values ('Fidati') returning id`)).rows[0].id
  await come(R, `insert into gruppi_personale_membri (gruppo_id, collaboratore_id) values ('${g}', '${col[0]}'), ('${g}', '${col[1]}'), ('${g}', '${col[2]}'), ('${g}', '${col[3]}')`)
  const fs = (await come(R, `insert into fabbisogno_personale (evento_id, mansione, quantita_richiesta, ora_inizio, ora_fine) values ('${evc}', 'sala', 2, '18:00', '01:00') returning id`)).rows[0].id
  const fb = (await come(R, `insert into fabbisogno_personale (evento_id, mansione, quantita_richiesta, ora_inizio, ora_fine, tariffa_proposta) values ('${evc}', 'bar', 3, '19:00', '23:00', 15) returning id`)).rows[0].id
  ;(await come(R, `select personale_richiesto from eventi where id = '${evc}'`)).rows[0].personale_richiesto === 5 ? pass('il fabbisogno aggiorna il personale richiesto (2 + 3)') : fail('personale_richiesto')
  ;(await come(C1, `select count(*)::int n from fabbisogno_personale`)).rows[0].n === 0 ? pass('il collaboratore non vede il fabbisogno') : fail('collaboratore vede fabbisogno')
  ;(await come(C1, `select count(*)::int n from gruppi_personale_membri`)).rows[0].n === 0 ? pass('il collaboratore non vede i gruppi') : fail('collaboratore vede gruppi')
  await deveFallire(C1, `select avvia_campagna('${fs}', '[{"gruppo_id": null}]')`, 'il collaboratore avvia gli inviti')

  const camp = (await come(R, `select avvia_campagna('${fs}', '[{"gruppo_id": "${g}"}, {"gruppo_id": null}]', 12) id`)).rows[0].id
  const invitati = (await come(R, `select collaboratore_id, ondata, scade_il from turni where campagna_id = '${camp}' and stato = 'proposto'`)).rows
  const idsInv = new Set(invitati.map((r) => r.collaboratore_id))
  invitati.length === 3 && [col[0], col[1], col[2]].every((c) => idsInv.has(c)) && invitati.every((r) => r.ondata === 1 && r.scade_il)
    ? pass('ondata 1: invitati i 3 "fidati" disponibili, con scadenza') : fail('ondata 1 ' + JSON.stringify(invitati))
  !idsInv.has(col[3]) ? pass('mai invitato chi si è segnato indisponibile') : fail('invitato un indisponibile')
  await deveFallire(R, `select avvia_campagna('${fs}', '[{"gruppo_id": null}]')`, 'seconda campagna sulla stessa mansione')

  const turnoDi = async (c, f) => (await come(null, `select id from turni where collaboratore_id = '${c}' and fabbisogno_id = '${f}'`)).rows[0].id
  await come(col[0], `select rispondi_turno('${await turnoDi(col[0], fs)}', true)`)
  await come(col[1], `select rispondi_turno('${await turnoDi(col[1], fs)}', true)`)
  await come(col[2], `select rispondi_turno('${await turnoDi(col[2], fs)}', true)`)
  const stati = (await come(null, `select collaboratore_id c, stato from turni where fabbisogno_id = '${fs}'`)).rows
  const st = Object.fromEntries(stati.map((r) => [r.c, r.stato]))
  st[col[0]] === 'confermato' && st[col[1]] === 'confermato' && st[col[2]] === 'in_attesa'
    ? pass('la terza conferma oltre il fabbisogno va in lista d’attesa') : fail('lista attesa ' + JSON.stringify(st))
  ;(await come(null, `select stato from campagne_invito where id = '${camp}'`)).rows[0].stato === 'completata' ? pass('copertura piena: campagna completata') : fail('campagna non completata')
  ;(await come(null, `select count(*)::int n from notifiche where chiave like 'completa:${camp}:%'`)).rows[0].n >= 1 ? pass('staff avvisato della copertura completa') : fail('notifica copertura completa')
  await come(R, `update turni set stato = 'annullato' where id = '${await turnoDi(col[0], fs)}'`)
  const promosso = (await come(null, `select stato from turni where id = '${await turnoDi(col[2], fs)}'`)).rows[0].stato
  const notPromo = (await come(null, `select count(*)::int n from notifiche where utente_id = '${col[2]}' and chiave like 'promosso:%'`)).rows[0].n
  promosso === 'confermato' && notPromo === 1 ? pass('un confermato si ritira: il primo in lista d’attesa viene promosso e avvisato') : fail('promozione ' + promosso)

  // Bar: dei "fidati" è libero solo chi è stato annullato sulla sala (col1); max 1 per ondata
  const campB = (await come(R, `select avvia_campagna('${fb}', '[{"gruppo_id": "${g}", "max_inviti": 1}, {"gruppo_id": null}]', 1) id`)).rows[0].id
  const inv1 = (await come(R, `select collaboratore_id c, ondata, tariffa_oraria::float t from turni where campagna_id = '${campB}'`)).rows
  inv1.length === 1 && inv1[0].c === col[0] && inv1[0].ondata === 1 && inv1[0].t === 15
    ? pass('ondata 1 limitata a 1 invito; chi era annullato su un’altra mansione torna disponibile; tariffa proposta') : fail('ondata 1 bar ' + JSON.stringify(inv1))
  await come(null, `update turni set scade_il = now() - interval '1 minute' where campagna_id = '${campB}'`)
  await come(R, `select avanza_campagne('${evc}')`)
  const inv2 = (await come(R, `select collaboratore_id c, ondata from turni where campagna_id = '${campB}' and stato = 'proposto'`)).rows
  const setB = new Set(inv2.map((r) => r.c))
  setB.has(C1) && setB.has(C2) && !setB.has(col[0]) && inv2.every((r) => r.ondata === 2)
    ? pass('invito scaduto → parte l’ondata 2 con tutti gli altri disponibili') : fail('ondata 2 ' + JSON.stringify(inv2))
  !setB.has(col[4]) ? pass('mai invitato chi ha un turno sovrapposto in un altro evento') : fail('invitato un sovrapposto')
  !setB.has(X) && !setB.has(A) && !setB.has(R) && !setB.has(col[3]) ? pass('mai invitati non attivi, staff o indisponibili') : fail('invitato non attivo/staff')
  await come(null, `update turni set scade_il = now() - interval '1 minute' where campagna_id = '${campB}' and stato = 'proposto'`)
  await deveFallire(C1, `select rispondi_turno('${await turnoDi(C1, fb)}', true)`, 'conferma dopo la scadenza dell’invito')
  await come(R, `select avanza_campagne('${evc}')`)
  await come(R, `select avanza_campagne('${evc}')`)
  const dopoScad = (await come(null, `select (select stato from campagne_invito where id = '${campB}') s,
    (select count(*)::int from turni where campagna_id = '${campB}' and stato = 'scaduto') sc,
    (select count(*)::int from turni where campagna_id = '${campB}') tot,
    (select count(*)::int from notifiche where chiave like 'esaurita:${campB}:%') ne`)).rows[0]
  dopoScad.s === 'esaurita' && dopoScad.sc === dopoScad.tot && dopoScad.tot === 1 + inv2.length && dopoScad.ne >= 1
    ? pass('ondate finite → campagna esaurita e staff avvisato') : fail('scadenza ' + JSON.stringify(dopoScad))
  const neDopo = (await come(null, `select count(*)::int n from notifiche where chiave like 'esaurita:${campB}:%'`)).rows[0].n
  await come(R, `select avanza_campagne()`)
  ;(await come(null, `select count(*)::int n from notifiche where chiave like 'esaurita:${campB}:%'`)).rows[0].n === neDopo ? pass('rieseguire avanza_campagne non duplica inviti né notifiche') : fail('avanza non idempotente')
  const cop = (await come(R, `select richiesti, confermati, rifiutati_scaduti, scoperti, campagna_stato from copertura_fabbisogno where fabbisogno_id = '${fb}'`)).rows[0]
  cop.richiesti === 3 && cop.confermati === 0 && cop.rifiutati_scaduti === 1 + inv2.length && cop.scoperti === 3 && cop.campagna_stato === 'esaurita'
    ? pass('cruscotto coerente: 3 richiesti, 0 confermati, tutti gli invitati scaduti, 3 scoperti') : fail('copertura ' + JSON.stringify(cop))
  ;(await come(C1, `select count(*)::int n from turni where stato = 'scaduto'`)).rows[0].n === 1 ? pass('il collaboratore vede il proprio invito scaduto, non quelli altrui') : fail('turni scaduti visibili')
  ;(await come(C1, `select count(*)::int n from campagne_invito`)).rows[0].n === 0 ? pass('il collaboratore non vede le campagne') : fail('collaboratore vede campagne')

  const fc = (await come(R, `insert into fabbisogno_personale (evento_id, mansione, quantita_richiesta, ora_inizio, ora_fine) values ('${evc}', 'guardaroba', 1, '18:00', '20:00') returning id`)).rows[0].id
  const campC = (await come(R, `select avvia_campagna('${fc}', '[{"gruppo_id": null}]') id`)).rows[0].id
  const apertiC = (await come(null, `select count(*)::int n from turni where campagna_id = '${campC}' and stato = 'proposto'`)).rows[0].n
  await come(R, `select chiudi_campagna('${campC}')`)
  const chiusa = (await come(null, `select (select stato from campagne_invito where id = '${campC}') s, (select count(*)::int from turni where campagna_id = '${campC}' and stato = 'annullato' and motivo_rifiuto = 'Invito ritirato') n`)).rows[0]
  apertiC > 0 && chiusa.s === 'chiusa' && chiusa.n === apertiC ? pass('chiudere la campagna ritira gli inviti aperti') : fail('chiusura ' + JSON.stringify({ apertiC, chiusa }))
}

console.log('\nAttrezzature interne e a noleggio:')
{
  const evn = (await come(R, `insert into eventi (nome, data) values ('Gala noleggi', current_date + 30) returning id`)).rows[0].id
  const fo = (await come(R, `insert into fornitori_noleggio (nome, telefono) values ('Noleggi Rossi', '3330000000') returning id`)).rows[0].id
  const fo2 = (await come(R, `insert into fornitori_noleggio (nome) values ('Tovagliati Srl') returning id`)).rows[0].id
  await deveFallire(R, `insert into fornitori_noleggio (nome) values ('  noleggi rossi ')`, 'fornitore con lo stesso nome')
  const se = (await come(R, `insert into attrezzature (nome, reparto, costo_unitario, fornitore_id) values ('Sedia Tiffany', 'sala', 2.5, '${fo}') returning id`)).rows[0].id
  const ta = (await come(R, `insert into attrezzature (nome, reparto, costo_unitario, fornitore_id) values ('Tovaglia 3x3', 'sala', 8, '${fo2}') returning id`)).rows[0].id
  const sf = (await come(R, `insert into attrezzature (nome, costo_unitario) values ('Gazebo 4x4', 120) returning id`)).rows[0].id
  await deveFallire(R, `insert into attrezzature (nome, costo_unitario) values ('Sedia tiffany', 1)`, 'articolo con lo stesso nome')
  await deveFallire(R, `insert into attrezzature (nome, costo_unitario) values ('Prova', -1)`, 'costo negativo')
  await come(R, `insert into liste_carico (evento_id, voci) values ('${evn}', '[
    {"chiave":"a","reparto":"sala","voce":"Sedia Tiffany","quantita":100,"caricato":false,"attrezzatura_id":"${se}"},
    {"chiave":"b","reparto":"sala","voce":"Tovaglia 3x3","quantita":12,"caricato":false,"attrezzatura_id":"${ta}"},
    {"chiave":"c","reparto":"allestimento","voce":"Gazebo","quantita":2,"caricato":false,"attrezzatura_id":"${sf}"},
    {"chiave":"d","reparto":"sala","voce":"Piatti","quantita":50,"caricato":false,"attrezzatura_id":"non-un-uuid"},
    {"chiave":"e","reparto":"sala","voce":"Sedia extra","quantita":"tante","caricato":false,"attrezzatura_id":"${se}"}]')`)
  const stima = (await come(R, `select fornitore_id, importo::float i from stima_noleggio_evento where evento_id = '${evn}' order by importo`)).rows
  const per = Object.fromEntries(stima.map((r) => [r.fornitore_id ?? 'senza', r.i]))
  stima.length === 3 && per[fo] === 250 && per[fo2] === 96 && per.senza === 240
    ? pass('stima noleggio per fornitore dalla lista (voci non collegate o non numeriche ignorate)') : fail('stima ' + JSON.stringify(stima))
  let rep = (await come(R, `select costo_noleggi::float c, noleggi_da_confermare n from report_eventi where evento_id = '${evn}'`)).rows[0]
  rep.c === 0 && rep.n === 3 ? pass('report: 3 noleggi da confermare, nessun costo contato') : fail('report noleggi ' + JSON.stringify(rep))
  const o1 = (await come(R, `insert into ordini_noleggio (evento_id, fornitore_id, importo) values ('${evn}', '${fo}', 250) returning id`)).rows[0].id
  await deveFallire(R, `insert into ordini_noleggio (evento_id, fornitore_id) values ('${evn}', '${fo}')`, 'secondo ordine attivo allo stesso fornitore per lo stesso evento')
  await come(R, `update ordini_noleggio set stato = 'confermato', importo = 230 where id = '${o1}'`)
  const od = (await come(R, `select inviato_il is not null i, confermato_il is not null c from ordini_noleggio where id = '${o1}'`)).rows[0]
  od.i && od.c ? pass('confermare un ordine registra le date di invio e conferma') : fail('date ordine ' + JSON.stringify(od))
  await come(R, `update attrezzature set fornitore_id = '${fo2}' where id = '${sf}'`)
  await come(R, `insert into ordini_noleggio (evento_id, fornitore_id, importo, stato) values ('${evn}', '${fo2}', 336, 'confermato')`)
  rep = (await come(R, `select costo_noleggi::float c, noleggi_da_confermare n from report_eventi where evento_id = '${evn}'`)).rows[0]
  rep.c === 566 && rep.n === 0 ? pass('report: costi dagli ordini confermati (importo di fattura), nulla da confermare') : fail('report noleggi confermati ' + JSON.stringify(rep))
  await come(R, `update ordini_noleggio set stato = 'annullato' where id = '${o1}'`)
  await come(R, `insert into ordini_noleggio (evento_id, fornitore_id, importo) values ('${evn}', '${fo}', 250)`)
  rep = (await come(R, `select costo_noleggi::float c, noleggi_da_confermare n from report_eventi where evento_id = '${evn}'`)).rows[0]
  rep.c === 336 && rep.n === 1 ? pass('ordine annullato e rifatto: torna da confermare') : fail('report dopo annullo ' + JSON.stringify(rep))
  // Attrezzatura interna: 80 sedie proprie, due eventi lo stesso giorno
  const sp = (await come(R, `insert into attrezzature (nome, reparto, quantita_propria, costo_unitario, fornitore_id) values ('Sedia pieghevole', 'sala', 80, 1.5, '${fo}') returning id`)).rows[0].id
  const g1 = (await come(R, `insert into eventi (nome, data) values ('Pranzo A', current_date + 40) returning id`)).rows[0].id
  const g2 = (await come(R, `insert into eventi (nome, data) values ('Cena B', current_date + 40) returning id`)).rows[0].id
  const g3 = (await come(R, `insert into eventi (nome, data) values ('Altro giorno', current_date + 41) returning id`)).rows[0].id
  await come(R, `insert into liste_carico (evento_id, voci) values
    ('${g1}', '[{"chiave":"a","reparto":"sala","voce":"Sedie","quantita":50,"caricato":false,"attrezzatura_id":"${sp}"}]'),
    ('${g2}', '[{"chiave":"a","reparto":"sala","voce":"Sedie","quantita":60,"caricato":false,"attrezzatura_id":"${sp}"}]'),
    ('${g3}', '[{"chiave":"a","reparto":"sala","voce":"Sedie","quantita":70,"caricato":false,"attrezzatura_id":"${sp}"}]')`)
  const fab = async () => Object.fromEntries((await come(R, `select evento_id, da_noleggiare::int d from fabbisogno_attrezzature where attrezzatura_id = '${sp}'`)).rows.map((r) => [r.evento_id, r.d]))
  let f = await fab()
  f[g1] === 0 && f[g2] === 30 && f[g3] === 0
    ? pass('pezzi propri contesi nello stesso giorno: vanno al primo evento, il secondo noleggia solo i 30 che mancano; altri giorni liberi') : fail('fabbisogno ' + JSON.stringify(f))
  await come(R, `update eventi set stato = 'annullato' where id = '${g2}'`)
  f = await fab()
  f[g1] === 0 && f[g2] === undefined ? pass('un evento annullato libera i pezzi propri') : fail('annullato ' + JSON.stringify(f))
  await come(R, `update attrezzature set fornitore_id = null, quantita_propria = 60 where id = '${sp}'`)
  await come(R, `update liste_carico set voci = jsonb_set(voci, '{0,quantita}', '75') where evento_id = '${g3}'`)
  const sf3 = (await come(R, `select fornitore_id, pezzi::int p from stima_noleggio_evento where evento_id = '${g3}'`)).rows
  const rep3 = (await come(R, `select noleggi_da_confermare n from report_eventi where evento_id = '${g3}'`)).rows[0]
  sf3.length === 1 && sf3[0].fornitore_id === null && sf3[0].p === 15 && rep3.n === 1
    ? pass('solo interno senza fornitore: i 15 pezzi mancanti restano segnalati e il margine è parziale') : fail('mancanti ' + JSON.stringify({ sf3, rep3 }))
  await deveFallire(R, `delete from fornitori_noleggio where id = '${fo}'`, 'eliminare un fornitore con ordini')
  ;(await come(C1, `select (select count(*) from attrezzature) + (select count(*) from fornitori_noleggio) + (select count(*) from ordini_noleggio) + (select count(*) from stima_noleggio_evento) n`)).rows[0].n == 0
    ? pass('il collaboratore non vede catalogo, fornitori, ordini né stime') : fail('noleggi visibili al collaboratore')
  await come(C1, `insert into attrezzature (nome) values ('Intruso')`).then(() => fail('collaboratore inserisce in catalogo'), () => pass('il collaboratore non scrive nel catalogo'))
}

console.log('\nScript DEMO commerciale:')
try {
  const seed = readFileSync(join(dir, '..', 'seed-demo-fase3.sql'), 'utf8')
  await db.exec('reset role; select set_config(\'request.jwt.claim.sub\', \'\', false);')
  await db.exec(seed)
  await db.exec(seed) // rieseguibile
  const demo = (await come(null, `select count(*)::int a, (select count(*)::int from preventivi p join aziende z on z.id = p.azienda_id where z.nome like 'DEMO %') p from aziende where nome like 'DEMO %'`)).rows[0]
  const statoInviato = (await come(null, `select p.stato, z.stato_pipeline from preventivi p join aziende z on z.id = p.azienda_id where z.nome = 'DEMO Studio Legale Bianchi'`)).rows[0]
  demo.a === 3 && demo.p === 2 && statoInviato.stato === 'inviato' && statoInviato.stato_pipeline === 'in_trattativa'
    ? pass('seed-demo-fase3.sql: 3 aziende, 2 preventivi, rieseguibile') : fail('seed fase 3 ' + JSON.stringify({ demo, statoInviato }))
} catch (e) {
  fail('seed-demo-fase3.sql: ' + e.message)
}
try {
  // Il seed di fase 4 richiede gli utenti DEMO: qui deve fermarsi con un messaggio chiaro
  await db.exec(readFileSync(join(dir, '..', 'seed-demo-fase4.sql'), 'utf8'))
  fail('seed-demo-fase4.sql senza dati DEMO avrebbe dovuto fermarsi')
} catch (e) {
  ;/Esegui prima/.test(e.message) ? pass('seed-demo-fase4.sql: si ferma se mancano i dati DEMO precedenti') : fail('seed-demo-fase4.sql: ' + e.message)
}

console.log(`\nRisultato: ${ok} ok, ${ko} falliti`)
process.exit(ko ? 1 : 0)
