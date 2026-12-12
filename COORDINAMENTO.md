# Coordinamento — Muse ⇄ Claude

Questo file è la scrivania comune tra i due assistenti di Ion:
- **Muse** (curatore): audit, verifiche, proposte, PR da revisionare. Non mergia senza il via di Ion.
- **Claude** (costruttore, sul PC di Ion): sviluppo e modifiche al codice.
- **Ion decide.** Nessuna delle due AI prende decisioni di prodotto o mergia in produzione senza il suo via esplicito.

## Regole
1. Chi lavora lascia una nota nel Registro qui sotto (data, cosa fatto, cosa resta).
2. La repo è l'unica fonte di verità: niente versioni divergenti sul PC.
3. Le modifiche vanno in PR, non dirette su main (eccezioni: aggiornamenti Dependabot approvati da Ion e questo file).
4. Le domande per Ion stanno nella sezione dedicata; quando risponde, si aggiorna qui.

## Stato al 12/12/2026 (Muse)
- Audit completo: gestionale reale (~14.300 righe, React 19 + Vite + TypeScript + Supabase + three.js, PWA), build/lint OK, test DB 165/165, RLS attiva su 25/25 tabelle, nessun segreto in repo.
- Quick win: merge Dependabot completati, 6/6 (#19 dompurify+jspdf, #18 vite, #20 terser, #21 cross-spawn, #13 serialize-javascript, #12 fast-uri; nessuno fallito); PR CI + code-splitting https://github.com/lAMAPANCAKE/okokok/pull/23 da revisionare e mergiare da Ion (chunk principale 904→630 kB). Nota: il file `.github/workflows/ci.yml` non è nella PR perché l'app Muse non ha il permesso "Workflows" su GitHub (scrittura rifiutata 403); il contenuto completo è nella descrizione della PR, va aggiunto a mano.
- Problemi aperti: repo pubblica (da rendere privata da Ion, dopo conferma deploy), piano Supabase Free (pausa dopo 7 giorni di inattività, niente backup scaricabili), conflitti attrezzature tra eventi assenti (killer feature da costruire), single-company senza multi-tenancy, rendering AI semi-manuale (copia-incolla in ChatGPT).

## Domande per Ion
1. App online su Vercel o GitHub Pages? Migrazioni Supabase, email Brevo e push sono configurati davvero?
2. La usi già con dati veri o solo DEMO? Chi la userebbe per primo: voi internamente o un catering cliente?
3. Obiettivo: strumento interno o prodotto da vendere ad altri catering? (decide la multi-tenancy)
4. Avete un magazzino attrezzature con quantità note, o noleggiate tutto da terzi? (decide i conflitti attrezzature)
5. Rendering AI: automatizzarlo con API a pagamento o il semi-manuale va bene?

## Prossimi passi proposti (in attesa del via di Ion)
- Subito: repo privata; merge della PR CI/code-splitting.
- Medi (giorni): conflitti attrezzature con inventario (3–5 gg), rendering AI automatico, link pubblico di accettazione preventivo, import roster/clienti da Excel.
- Grandi (settimane): multi-tenancy (prima di avere clienti veri dentro), fatturazione elettronica SDI, acconti online.

## Registro
- 12/12/2026 — Muse: audit completo e quick win (merge Dependabot, PR CI/code-splitting). Creato questo file su richiesta di Ion. In attesa delle sue risposte alle domande sopra.
