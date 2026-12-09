import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const BAR_SCROLLED_AFTER = 8

/** Marks the fixed top bar once the page is scrolled, so it gets its background. */
function syncTopBar(y) {
  document.querySelector('.top-bar')?.toggleAttribute('data-scrolled', y > BAR_SCROLLED_AFTER)
}

/**
 * Single scroll authority: GSAP ticker drives Lenis; ScrollTrigger updates on Lenis scroll.
 */
export function createMotion() {
  const reduced = prefersReducedMotion()

  const onWindowScroll = () => syncTopBar(window.scrollY)
  window.addEventListener('scroll', onWindowScroll, { passive: true })
  syncTopBar(window.scrollY)

  if (reduced) {
    document.documentElement.classList.add('motion-reduced')
    return {
      lenis: null,
      reduced: true,
      destroy() {
        window.removeEventListener('scroll', onWindowScroll)
      },
      scrollTo(target) {
        const el =
          typeof target === 'string' ? document.querySelector(target) : target
        el?.scrollIntoView({ behavior: 'auto', block: 'start' })
      },
    }
  }

  const lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.1,
  })

  document.documentElement.classList.add('lenis')

  lenis.on('scroll', ScrollTrigger.update)
  lenis.on('scroll', ({ scroll }) => syncTopBar(scroll))

  const tickerFn = (time) => {
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(tickerFn)
  gsap.ticker.lagSmoothing(0)

  window.__lenis = lenis

  const onLoad = () => {
    ScrollTrigger.refresh()
    lenis.resize()
    syncTopBar(window.scrollY)
  }
  window.addEventListener('load', onLoad)

  return {
    lenis,
    reduced: false,
    destroy() {
      window.removeEventListener('scroll', onWindowScroll)
      window.removeEventListener('load', onLoad)
      gsap.ticker.remove(tickerFn)
      lenis.destroy()
      window.__lenis = null
      ScrollTrigger.getAll().forEach((t) => t.kill())
    },
    scrollTo(target, opts = {}) {
      lenis.scrollTo(target, { offset: 0, duration: 1.2, ...opts })
    },
  }
}

export function wipeBg(color) {
  document.documentElement.style.setProperty('--chapter-bg', color)
}

export const COLORS = {
  void: '#0A1020',
  charcoal: '#101A2E',
  blueField: '#0E2348',
  surface: '#16223A',
}
