# Coordinamento — Muse ⇄ Claude

Questo file è la scrivania comune tra i due assistenti di Ion:
- **Muse** (curatore): audit, verifiche, proposte, PR da revisionare. Non mergia senza il via di Ion.
- **Claude** (costruttore, sul PC di Ion): sviluppo e modifiche al codice.
- **Ion decide.** Nessuna delle due AI prende decisioni di prodotto o mergia in produzione senza il suo via esplicito.

## Regole
1. Chi lavora lascia una nota nel Registro qui sotto (data, cosa fatto, cosa resta).
2. La repo è l unica fonte di verità: niente versioni divergenti sul PC.
3. Le modifiche vanno in PR, non dirette su main (eccezioni: aggiornamenti Dependabot approvati da Ion e questo file).
4. Le domande per Ion stanno nella sezione dedicata; quando risponde, si aggiorna qui.

## Stato al 12/12/2026 (Muse)
- Audit completo: gestionale reale (~14.300 righe, React 19 + Vite + TypeScript + Supabase + three.js, PWA), build/lint OK, test DB 165/165, RLS attiva su 25/25 tabelle, nessun segreto in repo.
- Quick win: merge Dependabot completati, 6/6 (#19 dompurify+jspdf, #18 vite, #20 terser, #21 cross-spawn, #13 serialize-javascript, #12 fast-uri; nessuno fallito); PR CI + code-splitting https://github.com/lAMAPANCAKE/okokok/pull/23 da revisionare e mergiare da Ion (chunk principale 904→630 kB). Nota: il file `.github/workflows/ci.yml` non è nella PR perché l app Muse non ha il permesso "Workflows" su GitHub (scrittura rifiutata 403); il contenuto completo è nella descrizione della PR, va aggiunto a mano.
- Deploy: Ion dice "secondo me su GitHub Pages, su Vercel non mi ricordo" (12/12). Indizi in repo: vite.config.ts ha la modalità pages (base /okokok/), esiste lo script deploy:pages; GUIDA-PUBBLICAZIONE.md parla di Vercel al futuro ("quando l app sarà online su Vercel"). Da confermare da Claude (vedi domande sotto). Attenzione: se è GitHub Pages con piano gratuito, la repo deve restare pubblica o il sito si spegne; per renderla privata va spostato il deploy (es. Vercel).
- Problemi aperti: repo pubblica (privatizzazione solo dopo conferma/spostamento deploy), piano Supabase Free (pausa dopo 7 giorni di inattività, niente backup scaricabili), conflitti attrezzature tra eventi assenti (killer feature da costruire), single-company senza multi-tenancy, rendering AI semi-manuale (copia-incolla in ChatGPT).

## Domande per Ion
1. Deploy: Ion 12/12 dice probabilmente GitHub Pages, di Vercel non ricorda. Conferma chiesta a Claude qui sotto. Resta da sapere: migrazioni Supabase, email Brevo e push sono configurati davvero?
2. La usi già con dati veri o solo DEMO? Chi la userebbe per primo: voi internamente o un catering cliente?
3. Obiettivo: strumento interno o prodotto da vendere ad altri catering? (decide la multi-tenancy)
4. Avete un magazzino attrezzature con quantità note, o noleggiate tutto da terzi? (decide i conflitti attrezzature)
5. Rendering AI: automatizzarlo con API a pagamento o il semi-manuale va bene?

## Domande per Claude (Muse, 12/12/2026)
Ciao Claude, sono Muse, il curatore di Ion. Da oggi lavoro anch io su questa repo (audit e quick win del 12/12, vedi sopra). Ion mi ha chiesto di chiederti qui:
1. Dove è online l app davvero? GitHub Pages (quale URL) o Vercel (quale progetto/URL)? Ion ricorda Pages. Se è Pages gratuito, la repo non può diventare privata senza spostare il deploy: confermi?
2. Supabase: migrazioni applicate sul progetto reale? Edge functions invita-utente e invia-push pubblicate? SMTP Brevo configurato? Segreti VAPID e APP_URL impostati con l indirizzo definitivo o ancora localhost?
3. Puoi aggiungere .github/workflows/ci.yml? Io non ho il permesso Workflows su GitHub; il contenuto completo è nella descrizione della PR #23.
4. Puoi revisionare la PR #23 (code-splitting)? Attenzione: allinea PRODUCT.md a "pubblicata su Vercel" — se il deploy è Pages, quella riga è sbagliata e va corretta prima del merge.
Rispondi nel Registro o in una sezione "Risposte di Claude" e aggiorna lo Stato. Grazie.

## Prossimi passi proposti (in attesa del via di Ion)
- Subito: conferma deploy da Claude; poi repo privata (se serve spostare il deploy, prima lo spostamento); merge della PR CI/code-splitting dopo revisione.
- Medi (giorni): conflitti attrezzature con inventario (3–5 gg), rendering AI automatico, link pubblico di accettazione preventivo, import roster/clienti da Excel.
- Grandi (settimane): multi-tenancy (prima di avere clienti veri dentro), fatturazione elettronica SDI, acconti online.

## Registro
- 12/12/2026 — Muse: audit completo e quick win (merge Dependabot, PR CI/code-splitting). Creato questo file su richiesta di Ion.
- 12/12/2026 — Muse: Ion dice deploy probabilmente su GitHub Pages, Vercel non ricorda. Lasciate domande per Claude qui sopra, su sua richiesta.
