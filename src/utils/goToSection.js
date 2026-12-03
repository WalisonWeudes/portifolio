import { scrollToTarget } from './smoothScroll'
import { sceneTop } from '../hooks/useScrollScenes'

// Rola até a seção do link. As seções usam content-visibility: auto, então as
// que ainda não foram desenhadas têm altura estimada; quando aparecem, a
// altura real empurra o destino. Por isso, ao chegar, a posição é conferida
// por alguns quadros e corrigida se a seção tiver saído do lugar.
// Com a rolagem em cenas, as seções ficam presas (sticky) e informam a posição
// presa; por isso o destino usa o topo "natural" delas (sceneTop).
//
// Saltos longos (ex.: do início direto para o contato) NÃO são animados: rolar
// por todas as seções obriga o navegador a desenhar cada uma, com os efeitos de
// cena, e no celular isso travava a página. Nesses casos uma cortina escurece a
// tela, a página pula direto para o destino e a cortina some.

const CURTAIN_MS = 220
let busy = false

const getCurtain = () => {
  let el = document.querySelector('.jump-curtain')
  if (!el) {
    el = document.createElement('div')
    el.className = 'jump-curtain'
    el.setAttribute('aria-hidden', 'true')
    document.body.appendChild(el)
  }
  return el
}

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()))
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function scrollToSection(target) {
  if (!target || busy) return
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  const destination = () => {
    const top = sceneTop(target)
    return top === null ? target.getBoundingClientRect().top + window.scrollY - pad : Math.max(0, top - pad)
  }

  // confere a posição por alguns quadros (alturas reais aparecendo) e corrige
  const settle = (frames = 30) =>
    new Promise((resolve) => {
      let left = frames
      const stop = () => (left = 0)
      const opts = { once: true, passive: true }
      const events = ['wheel', 'touchstart', 'keydown']
      events.forEach((type) => window.addEventListener(type, stop, opts))
      const check = () => {
        if (left > 0) {
          const y = destination()
          if (Math.abs(window.scrollY - y) > 4) scrollToTarget(y, { immediate: true })
        }
        if (--left > 0) requestAnimationFrame(check)
        else {
          events.forEach((type) => window.removeEventListener(type, stop))
          resolve()
        }
      }
      requestAnimationFrame(check)
    })

  const distance = Math.abs(destination() - window.scrollY)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // perto: rolagem suave normal
  if (distance < window.innerHeight * 1.6 && !reduce) {
    scrollToTarget(destination(), { onComplete: () => settle() })
    return
  }

  // longe: cortina + salto direto
  busy = true
  const curtain = getCurtain()
  ;(async () => {
    try {
      if (!reduce) {
        curtain.classList.add('is-on')
        await wait(CURTAIN_MS)
      }
      scrollToTarget(destination(), { immediate: true })
      await nextFrame()
      await settle(12)
    } finally {
      curtain.classList.remove('is-on')
      busy = false
    }
  })()
}

export const goToSection = (event) => {
  const hash = event.currentTarget.getAttribute('href')
  const target = hash && hash.startsWith('#') ? document.querySelector(hash) : null
  if (!target) return
  event.preventDefault()
  history.pushState(null, '', hash)
  scrollToSection(target)
}
