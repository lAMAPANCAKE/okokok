// Edge Function pubblica: il cliente apre il link del preventivo, lo accetta firmando,
// lo rifiuta o chiede una modifica. Nessun account: l'accesso è dato dal token del link.
// La service role resta qui; il database espone al cliente solo lo snapshot congelato
// (mai costi, margine o note interne). Il token non viene mai registrato nei log.
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function risposta(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
}

// Limite semplice per istanza: bastano a fermare tentativi ripetuti dallo stesso indirizzo
const tentativi = new Map<string, { n: number; fino: number }>()
function troppi(chiave: string, max: number, finestraMs: number) {
  const ora = Date.now()
  const t = tentativi.get(chiave)
  if (!t || t.fino < ora) {
    tentativi.set(chiave, { n: 1, fino: ora + finestraMs })
    if (tentativi.size > 5000) for (const [k, v] of tentativi) if (v.fino < ora) tentativi.delete(k)
    return false
  }
  t.n++
  return t.n > max
}

async function sha256(testo: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(testo))
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_FIRMA = 400_000 // byte del PNG

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return risposta(405, { errore: 'Metodo non consentito' })

  const primoIp = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim()
  const ip = /^[0-9a-fA-F:.]{3,45}$/.test(primoIp) ? primoIp : null
  const userAgent = req.headers.get('user-agent')?.slice(0, 500) ?? null

  let input: Record<string, unknown>
  try {
    input = await req.json()
  } catch {
    return risposta(400, { errore: 'Richiesta non valida' })
  }
  const azione = String(input.azione ?? '')
  const token = String(input.token ?? '')
  if (!/^[0-9a-f]{64}$/.test(token)) return risposta(404, { stato: 'non_trovato' })

  const scrittura = azione !== 'leggi'
  if (troppi(`${ip}:${scrittura ? 'w' : 'r'}`, scrittura ? 10 : 60, 10 * 60_000)) {
    return risposta(429, { errore: 'Troppi tentativi: riprova tra qualche minuto' })
  }

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
  const tokenHash = await sha256(token)

  if (azione === 'leggi') {
    const { data, error } = await db.rpc('preventivo_pubblico', { p_token_hash: tokenHash })
    if (error) return risposta(500, { errore: 'Non riesco a leggere il preventivo, riprova' })
    return risposta(data?.stato === 'non_trovato' ? 404 : 200, data)
  }

  const nome = String(input.nome ?? '').trim().slice(0, 120)

  if (azione === 'modifiche') {
    const testo = String(input.testo ?? '').trim().slice(0, 2000)
    if (testo.length < 3) return risposta(400, { errore: 'Scrivi cosa vorresti cambiare' })
    const { data, error } = await db.rpc('richiedi_modifiche_preventivo', { p_token_hash: tokenHash, p_nome: nome, p_testo: testo })
    if (error) return risposta(500, { errore: 'Invio non riuscito, riprova' })
    return risposta(data?.ok ? 200 : 409, data)
  }

  if (azione !== 'accetta' && azione !== 'rifiuta') return risposta(400, { errore: 'Azione non valida' })
  if (nome.length < 2) return risposta(400, { errore: 'Scrivi nome e cognome' })

  if (azione === 'rifiuta') {
    const { data, error } = await db.rpc('rispondi_preventivo', {
      p_token_hash: tokenHash, p_esito: 'rifiutato', p_nome: nome, p_email: null, p_firma_path: null,
      p_motivo: String(input.motivo ?? '').trim().slice(0, 1000) || null, p_ip: ip, p_user_agent: userAgent,
    })
    if (error) return risposta(500, { errore: 'Invio non riuscito, riprova' })
    return risposta(data?.ok ? 200 : 409, data)
  }

  // Accettazione: email, presa visione delle condizioni e firma disegnata
  const email = String(input.email ?? '').trim().toLowerCase()
  if (!EMAIL.test(email)) return risposta(400, { errore: 'Email non valida' })
  if (input.condizioni !== true) return risposta(400, { errore: 'Conferma di aver letto le condizioni' })
  const firma = String(input.firma ?? '')
  const prefisso = 'data:image/png;base64,'
  if (!firma.startsWith(prefisso)) return risposta(400, { errore: 'Manca la firma' })
  let png: Uint8Array
  try {
    png = Uint8Array.from(atob(firma.slice(prefisso.length)), (c) => c.charCodeAt(0))
  } catch {
    return risposta(400, { errore: 'Firma non valida' })
  }
  const firmaPng = png.length > 8 && png[0] === 0x89 && png[1] === 0x50 && png[2] === 0x4e && png[3] === 0x47
  if (!firmaPng || png.length > MAX_FIRMA) return risposta(400, { errore: 'Firma non valida' })

  // Prima di caricare la firma: il link deve essere ancora aperto
  const { data: vista } = await db.rpc('preventivo_pubblico', { p_token_hash: tokenHash })
  if (vista?.stato !== 'attivo') return risposta(409, { ok: false, stato: vista?.stato ?? 'non_trovato' })

  const percorso = `${tokenHash.slice(0, 16)}/${crypto.randomUUID()}.png`
  const { error: errUpload } = await db.storage.from('firme').upload(percorso, png, { contentType: 'image/png', upsert: false })
  if (errUpload) return risposta(500, { errore: 'Non riesco a salvare la firma, riprova' })

  const { data, error } = await db.rpc('rispondi_preventivo', {
    p_token_hash: tokenHash, p_esito: 'accettato', p_nome: nome, p_email: email, p_firma_path: percorso,
    p_motivo: null, p_ip: ip, p_user_agent: userAgent,
  })
  if (error || !data?.ok) {
    await db.storage.from('firme').remove([percorso])
    if (error) return risposta(500, { errore: 'Invio non riuscito, riprova' })
    return risposta(409, data)
  }
  return risposta(200, data)
})
