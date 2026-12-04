import { useEffect } from 'react'

const KT_SELECTOR = '.kt'

/**
 * Publica a velocidade do scroll como a variável CSS --kv (-1 a 1, suavizada,
 * volta a 0 quando o scroll para). Usada pela tipografia cinética.
 *
 * A variável vai só nos textos cinéticos que estão na tela, não no <html>:
 * mudar uma variável herdada no <html> recalculava o estilo da página inteira
 * (~11 ms) a cada quadro de rolagem.
 */
export function useScrollVelocity() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = null
    let lastY = window.scrollY
    let lastT = 0
    let kv = 0
    let target = 0
    let written = ''
    const visible = new Set()

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target)
            if (written) entry.target.style.setProperty('--kv', written)
          } else {
            visible.delete(entry.target)
            entry.target.style.removeProperty('--kv')
          }
        }
      },
      { rootMargin: '10% 0px' },
    )
    document.querySelectorAll(KT_SELECTOR).forEach((el) => io.observe(el))

    const publish = (value) => {
      if (value === written) return
      written = value
      for (const el of visible) el.style.setProperty('--kv', value)
    }

    const tick = (now) => {
      const dt = Math.max(1, now - lastT)
      const y = window.scrollY
      const v = (y - lastY) / dt // px/ms
      lastY = y
      lastT = now
      target = Math.max(-1, Math.min(1, v / 2.6))
      // mola: segue o alvo e relaxa até zero
      kv += (target - kv) * 0.18
      if (Math.abs(kv) < 0.002 && Math.abs(target) < 0.002) {
        kv = 0
        publish('0')
        frame = null
        return
      }
      publish(kv.toFixed(2))
      frame = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (frame) return
      lastT = performance.now()
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      io.disconnect()
      for (const el of visible) el.style.removeProperty('--kv')
    }
  }, [])
}
