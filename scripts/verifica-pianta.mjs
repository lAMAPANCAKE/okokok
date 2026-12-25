// Prova la disposizione automatica dei tavoli e i controlli della sala. Uso: npm run test:pianta
import { build } from 'esbuild'
import { writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
const { outputFiles } = await build({ stdin: { contents: "export * from './src/lib/pianta'; export * from './src/lib/allestimento'; export { MODELLI } from './src/lib/modelli'", resolveDir: process.cwd(), loader: 'ts' }, bundle: true, format: 'esm', write: false, platform: 'neutral', mainFields: ['module', 'main'] })
const f = join(mkdtempSync(join(tmpdir(), 'pianta-')), 'p.mjs'); writeFileSync(f, outputFiles[0].text)
const P = await import(pathToFileURL(f))
let ok = 0, ko = 0, k = 0
const prova = (c, m) => { c ? ok++ : ko++; console.log(`  ${c ? '✓' : '✗'} ${m}`) }
const id = () => 'n' + ++k
const sala = (punti, oggetti = []) => ({ versione: 1, pareti: { punti, chiusa: true, altezza: 4 }, pavimento: 'parquet', planimetria: null, foto_pareti: {}, oggetti })
const opz = { ospiti: 120, tipo: 'tondo_180', posti: 10, passaggio: 0.6 }
const errori = (a, n) => P.controllaSala(a, n).filter((c) => c.livello !== 'ok')

let a = sala(P.stanzaRettangolare(26, 18))
let r = P.disponiTavoli(a, opz, id)
prova(r.tavoli === 12 && r.mancano === 0 && r.seduti === 120, `sala 26×18 vuota: 12 tavoli, 120 seduti (passaggio ${r.passaggio} m)`)
prova(errori({ ...a, oggetti: r.oggetti }, 120).length === 0, 'nessun problema dopo la disposizione')
r = P.disponiTavoli(a, { ...opz, ospiti: 125 }, id)
prova(r.tavoli === 13 && Math.min(...r.oggetti.map((o) => o.sedie)) >= 9, 'posti distribuiti: nessun tavolo da 5')
a = sala(P.stanzaRettangolare(26, 18), [{ id: 'p', tipo: 'pista', x: 0, z: 0, rot: 0, lunghezza: 5 }, { id: 's', tipo: 'sposi', x: 0, z: -7, rot: 0, sedie: 2, lunghezza: 3 }, { id: 'b', tipo: 'bar', x: 11.5, z: 0, rot: 270, lunghezza: 4 }, { id: 'x', tipo: 'tondo_180', x: -9, z: 6, rot: 0, sedie: 8, numero: 1, bloccato: true }])
r = P.disponiTavoli(a, { ...opz, ospiti: 100 }, id)
prova(r.seduti === 100 && r.oggetti.some((o) => o.id === 'x') && r.oggetti.some((o) => o.id === 's'), 'sposi e tavolo bloccato restano e contano')
prova(errori({ ...a, oggetti: r.oggetti }, 100).length === 0, 'pista, bar e sposi evitati, numeri senza doppioni')
prova(new Set(P.nomiTavoli(r.oggetti).values()).size === P.nomiTavoli(r.oggetti).size, 'nomi dei tavoli unici')
r = P.disponiTavoli(sala(P.stanzaRettangolare(8, 6)), opz, id)
prova(r.mancano > 0 && r.seduti + r.mancano === 120, `sala piccola 8×6: ne siedono ${r.seduti}, dice che ne mancano ${r.mancano}`)
const L = [[-10, -8], [10, -8], [10, 0], [0, 0], [0, 8], [-10, 8]]
r = P.disponiTavoli(sala(L), { ...opz, ospiti: 80 }, id)
prova(r.mancano === 0 && errori({ ...sala(L), oggetti: r.oggetti }, 80).length === 0, 'sala a L: tutti dentro')
for (const [tipo, posti] of [['tondo_150', 8], ['rettangolare', 6], ['quadrato', 4], ['imperiale', 20]]) {
  r = P.disponiTavoli(sala(P.stanzaRettangolare(24, 16)), { ...opz, tipo, posti, ospiti: 80 }, id)
  prova(r.mancano === 0 && errori({ ...sala(P.stanzaRettangolare(24, 16)), oggetti: r.oggetti }, 80).length === 0, `${tipo}: 80 ospiti in ${r.tavoli} tavoli`)
}
r = P.disponiTavoli(sala(P.stanzaRettangolare(26, 18)), { ...opz, ospiti: 0 }, id)
prova(r.tavoli === 0, 'zero ospiti: zero tavoli')
try { P.disponiTavoli({ ...sala([[0, 0], [5, 0]]), pareti: { punti: [[0, 0], [5, 0]], chiusa: false, altezza: 3 } }, opz, id); prova(false, 'sala aperta rifiutata') } catch (e) { prova(/pareti/.test(e.message), 'sala aperta: messaggio chiaro') }
const due = (d) => sala(P.stanzaRettangolare(20, 20), [{ id: 'a', tipo: 'tondo_180', x: 0, z: 0, rot: 0, sedie: 10 }, { id: 'b', tipo: 'tondo_180', x: 2.94 + d, z: 0, rot: 0, sedie: 10 }])
prova(Math.abs(P.distanzaArredi(...due(0.3).oggetti) - 0.3) < 0.01, 'distanza tra tavoli tondi esatta')
prova(errori(due(0.3), null)[0]?.testo === 'Tra T1 e T2 restano 30 cm', 'passaggio stretto segnalato')
prova(errori(due(-0.2), null)[0]?.testo === 'T1 e T2 si toccano', 'tavoli sovrapposti segnalati')
prova(errori(sala(P.stanzaRettangolare(6, 6), [{ id: 'a', tipo: 'rettangolare', x: 2.5, z: 0, rot: 45, sedie: 6 }]), null)[0]?.testo === 'T1 esce dalla parete', 'tavolo ruotato fuori dalla parete')
prova(P.controllaSala(due(1), 25)[0].testo === 'Mancano 5 coperti: 20 su 25 ospiti', 'coperti mancanti')
const t0 = performance.now(); P.disponiTavoli(sala(P.stanzaRettangolare(60, 40)), { ...opz, ospiti: 800 }, id); const t = performance.now() - t0
prova(t < 1500, `800 ospiti in 60×40 m calcolati in ${Math.round(t)} ms`)
for (const m of P.MODELLI) { const e = P.controllaSala(m.crea(), null); console.log('   ', m.nome, '→', e.slice(0, 4).map((c) => c.testo).join('; ') || 'ok', e.length) }
console.log(`\nRisultato: ${ok} ok, ${ko} falliti`); process.exit(ko ? 1 : 0)
