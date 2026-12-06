import { useEffect, useRef, useState } from 'react'
import { PHONE, RESUME_URL, dockItems, topbarLinks } from '../data/content'
import { LOCALES, setLocale, useI18n } from '../i18n'
import { goToSection, scrollToSection } from '../utils/goToSection'
import { startSmoothScroll } from '../utils/smoothScroll'
import { sceneTops } from '../hooks/useScrollScenes'

const formatClock = () =>
  new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Fortaleza',
  }).format(new Date())

const toTop = (event) => {
  event.preventDefault()
  history.pushState(null, '', '#inicio')
  scrollToSection(document.getElementById('inicio'))
}

const linkClass = (item, active) =>
  [item.featured && 'is-featured', item.cta && 'is-cta', active === item.href && 'is-active'].filter(Boolean).join(' ') ||
  undefined

export default function SiteHeader() {
  const { t, locale } = useI18n()
  const [isScrolled, setIsScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [clock, setClock] = useState('')
  const [showTop, setShowTop] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    startSmoothScroll()
  }, [])

  useEffect(() => {
    let ticking = false
    let raf = null

    const update = () => {
      ticking = false
      const y = window.scrollY
      setIsScrolled(y > 32)
      setShowTop(y > window.innerHeight * 1.2)
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
      // com a rolagem em cenas as seções ficam presas (sticky) e o observador
      // não percebe a volta: decide pela posição natural de cada uma
      if (document.documentElement.classList.contains('has-scenes')) {
        const line = y + window.innerHeight * 0.5
        let current = ''
        const tops = sceneTops()
        for (const section of sections) {
          const top = tops.get(section)
          if (top !== undefined && top <= line) current = `#${section.id}`
        }
        if (current) setActive(current)
      }
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      raf = requestAnimationFrame(update)
    }

    const updateClock = () => setClock(formatClock())

    // Seção ativa: a que cruza a faixa central da viewport.
    const ids = ['#inicio', ...dockItems.map((d) => d.href), ...topbarLinks.map((l) => l.href)]
    const sections = [...new Set(ids)].map((id) => document.querySelector(id)).filter(Boolean)
    sections.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))

    update()
    updateClock()
    const clockTimer = setInterval(updateClock, 20000)
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        if (document.documentElement.classList.contains('has-scenes')) return
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      observer.disconnect()
      clearInterval(clockTimer)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#conteudo">
        {t('skip.content')}
      </a>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true"></div>

      <header className={`topbar${isScrolled ? ' is-scrolled' : ''}`}>
        <a className="brand" href="#inicio" aria-label={t('brand.aria')}>W<span>W</span></a>
        <p className="topbar__role topbar__hud">
          <span>PICOS, PI — BR</span><span>{clock}</span>
        </p>
        <div className="topbar__right">
          <nav className="topbar__links" aria-label={t('nav.main')}>
            {topbarLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={linkClass(link, active)}
                aria-current={active === link.href ? 'location' : undefined}
                onClick={goToSection}
              >
                {t(link.key)}
              </a>
            ))}
          </nav>
          <a className="topbar__cv" href={RESUME_URL} download="Curriculo Walison Weudes.pdf">
            <span className="topbar__cv-long">{t('resume.download')}</span><span className="topbar__cv-short">{t('resume.short')}</span> <span aria-hidden="true">↓</span>
          </a>
          <div className="lang-switch" role="group" aria-label={t('lang.switch')}>
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                className={locale === code ? 'is-active' : undefined}
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <a
        className={`to-top${showTop ? ' is-visible' : ''}`}
        href="#inicio"
        aria-label={t('nav.top')}
        aria-hidden={!showTop || undefined}
        tabIndex={showTop ? 0 : -1}
        onClick={toTop}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </a>

      {/* celular: atalho fixo para falar comigo (some quando o contato já está na tela) */}
      <a
        className={`quick-contact${showTop && active !== '#contato' ? ' is-visible' : ''}`}
        href={PHONE.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-hidden={!(showTop && active !== '#contato') || undefined}
        tabIndex={showTop && active !== '#contato' ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 3.5A11 11 0 0 0 3.3 17.1L2 22l5-1.3A11 11 0 0 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3 .8.8-2.9-.2-.3A9 9 0 1 1 12 20.5Zm5-6.7c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1l-.9 1.1c-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-3.6-3.2c-.3-.5.3-.4.8-1.4.1-.2 0-.3 0-.5l-.9-2c-.2-.6-.5-.5-.6-.5h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
        </svg>
        <span>{t('contact.quick')}</span>
      </a>

      <nav className="dock" aria-label={t('nav.quick')}>
        {dockItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={linkClass(item, active)}
            aria-current={active === item.href ? 'location' : undefined}
            onClick={goToSection}
          >
            <b aria-hidden="true">{item.number}</b>{t(item.key)}
          </a>
        ))}
      </nav>
    </>
  )
}
