// Animazioni dell'interfaccia (GSAP): brevi, e spente per chi ha chiesto meno movimento.
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const menoMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * I figli diretti dell'elemento (o quelli indicati da `selettore`) entrano uno dopo l'altro,
 * con dissolvenza e piccolo scorrimento, quando `pronto` diventa vero.
 * Alla fine gli stili vengono tolti: sticky e focus restano intatti.
 */
export function useEntrata<T extends HTMLElement>(pronto = true, selettore?: string) {
  const ref = useRef<T>(null)
  useGSAP(() => {
    if (!pronto || !ref.current || menoMovimento()) return
    // Entrata "blur-rise": ogni elemento sale e passa da sfocato a nitido
    gsap.from(selettore ? ref.current.querySelectorAll(selettore) : ref.current.children, { opacity: 0, y: 16, filter: 'blur(6px)', duration: 0.5, ease: 'power3.out', stagger: { amount: 0.35 }, clearProps: 'opacity,transform,filter' })
  }, { dependencies: [pronto], scope: ref })
  return ref
}

/** Da usare come `ref`: l'elemento compare con una leggera crescita appena viene montato. */
export function compare(el: HTMLElement | null) {
  if (!el || menoMovimento()) return
  gsap.from(el, { opacity: 0, scale: 0.96, y: 10, duration: 0.45, ease: 'power2.out', clearProps: 'opacity,transform' })
}

/** Da usare come `ref`: una sezione arrivata dopo (dati caricati più tardi) sale al suo posto. */
export function sale(el: HTMLElement | null) {
  if (!el || menoMovimento()) return
  gsap.from(el, { opacity: 0, y: 14, duration: 0.4, ease: 'power2.out', clearProps: 'opacity,transform' })
}

/** Da usare come `ref` su finestre a tutto schermo e sfondi scuri: semplice dissolvenza. */
export function sfuma(el: HTMLElement | null) {
  if (!el || menoMovimento()) return
  gsap.from(el, { opacity: 0, duration: 0.2, ease: 'power1.out', clearProps: 'opacity' })
}

/** Da usare come `ref` su un foglio: sale dal basso sul telefono, cresce dal centro su schermi larghi. */
export function apreFoglio(el: HTMLElement | null) {
  if (!el || menoMovimento()) return
  if (window.matchMedia('(min-width: 768px)').matches) gsap.from(el, { opacity: 0, scale: 0.95, duration: 0.22, ease: 'power2.out', clearProps: 'opacity,transform' })
  else gsap.from(el, { yPercent: 100, duration: 0.3, ease: 'power3.out', clearProps: 'transform' })
}

/** Chiude un foglio aperto con `apreFoglio` (e sfuma lo sfondo), poi chiama `fatto`. */
export function chiudeFoglio(foglio: HTMLElement | null, sfondo: HTMLElement | null, fatto: () => void) {
  if (!foglio || menoMovimento()) return fatto()
  const largo = window.matchMedia('(min-width: 768px)').matches
  gsap.to(foglio, { ...(largo ? { opacity: 0, scale: 0.95 } : { yPercent: 100 }), duration: 0.2, ease: 'power2.in', onComplete: fatto })
  if (sfondo) gsap.to(sfondo, { backgroundColor: 'rgba(0,0,0,0)', duration: 0.2 })
}

/**
 * Cambio di schermata: a ogni nuova `chiave` (il percorso) il contenuto entra con una dissolvenza
 * e un piccolo scorrimento. Non alla prima apertura: lì ogni pagina ha già la sua entrata.
 */
export function useCambioPagina<T extends HTMLElement>(chiave: string) {
  const ref = useRef<T>(null)
  const prima = useRef(chiave)
  useGSAP(() => {
    if (prima.current === chiave || !ref.current || menoMovimento()) return
    prima.current = chiave
    // La nuova schermata arriva leggermente inclinata, come una scheda che si appoggia sul tavolo
    gsap.fromTo(ref.current, { opacity: 0, y: 12, rotateX: -5, transformPerspective: 1200, transformOrigin: '50% 0%' }, { opacity: 1, y: 0, rotateX: 0, duration: 0.32, ease: 'power3.out', clearProps: 'opacity,transform' })
  }, { dependencies: [chiave] })
  return ref
}

/** Da usare come `ref` su un numero in evidenza: piccolo rimbalzo quando compare o cambia. */
export function rimbalza(el: HTMLElement | null) {
  if (!el || menoMovimento()) return
  gsap.from(el, { scale: 0.5, opacity: 0, duration: 0.4, delay: 0.25, ease: 'back.out(2.5)', clearProps: 'opacity,transform' })
}

/** Da usare come `ref` su un'immagine a tutto schermo: dissolvenza con zoom in apertura e a ogni cambio. */
export function ingrandisce(el: HTMLElement | null) {
  if (!el || menoMovimento()) return
  gsap.from(el, { opacity: 0, scale: 0.94, duration: 0.3, ease: 'power2.out', clearProps: 'opacity,transform' })
}

/**
 * Porta il numero mostrato da quello precedente al nuovo; `scrivi` riceve ogni valore intermedio.
 * Il testo iniziale va messo nell'elemento una volta sola: dopo lo aggiorna l'animazione.
 */
export function useConteggio(valore: number, scrivi: (n: number) => string, daZero = false) {
  const ref = useRef<HTMLSpanElement>(null)
  const parteDaZero = daZero && !menoMovimento()
  const [iniziale] = useState(() => scrivi(parteDaZero ? 0 : valore))
  const corrente = useRef({ n: parteDaZero ? 0 : valore })
  useGSAP(() => {
    const el = ref.current
    if (!el || corrente.current.n === valore) return
    if (menoMovimento()) {
      corrente.current.n = valore
      el.textContent = scrivi(valore)
      return
    }
    gsap.to(corrente.current, { n: valore, duration: 0.6, ease: 'power2.out', overwrite: true, onUpdate: () => (el.textContent = scrivi(corrente.current.n)) })
  }, { dependencies: [valore] })
  return { ref, iniziale }
}

/**
 * Profondità 3D sulle schede con `data-inclina`: col mouse (o la penna) la scheda si inclina
 * verso il puntatore e un riflesso la segue. Un solo ascoltatore per tutta l'app.
 * Sui touch e con "meno movimento" resta spento: lì basta la pressione (vedi index.css).
 */
export function useInclinazione() {
  useEffect(() => {
    if (menoMovimento() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let attiva: HTMLElement | null = null
    const lascia = () => {
      if (!attiva) return
      attiva.style.removeProperty('--rx')
      attiva.style.removeProperty('--ry')
      attiva.removeAttribute('data-inclinata')
      attiva = null
    }
    const muovi = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('[data-inclina]') as HTMLElement | null
      if (el !== attiva) lascia()
      if (!el) return
      attiva = el
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      // Massimo 6 gradi: si sente la profondità senza che il testo diventi difficile da leggere
      el.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${((x - 0.5) * 6).toFixed(2)}deg`)
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
      el.setAttribute('data-inclinata', '')
    }
    document.addEventListener('pointermove', muovi, { passive: true })
    document.addEventListener('pointerleave', lascia)
    window.addEventListener('blur', lascia)
    return () => {
      document.removeEventListener('pointermove', muovi)
      document.removeEventListener('pointerleave', lascia)
      window.removeEventListener('blur', lascia)
    }
  }, [])
}
