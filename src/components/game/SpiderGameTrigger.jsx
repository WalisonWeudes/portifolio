// Gatilho do jogo escondido (digitar "spider", 5 toques na logo ou o evento
// "spider:game"). O jogo em si (motor, armas, CSS) só é baixado quando abre,
// para não pesar no carregamento do site.
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const GameOverlay = lazy(() => import('./SpiderGame'))

export default function SpiderGameTrigger() {
  const [open, setOpen] = useState(false)
  const close = useRef(() => setOpen(false)).current

  useEffect(() => {
    if (open) return undefined
    let typed = ''
    let taps = []
    const onKey = (event) => {
      const el = event.target
      if (el?.tagName === 'INPUT' || el?.tagName === 'TEXTAREA' || el?.isContentEditable) return
      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return
      typed = (typed + event.key.toLowerCase()).slice(-6)
      if (typed === 'spider') {
        typed = ''
        setOpen(true)
      }
    }
    const onOpen = () => setOpen(true)
    // celular: 5 toques seguidos na logo
    const onTap = (event) => {
      if (!event.target.closest?.('.brand')) return
      const now = Date.now()
      taps = [...taps.filter((t) => now - t < 2500), now]
      if (taps.length >= 5) {
        taps = []
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('spider:game', onOpen)
    document.addEventListener('click', onTap, true)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('spider:game', onOpen)
      document.removeEventListener('click', onTap, true)
    }
  }, [open])

  return open
    ? createPortal(
        <Suspense fallback={null}>
          <GameOverlay onClose={close} />
        </Suspense>,
        document.body,
      )
    : null
}
