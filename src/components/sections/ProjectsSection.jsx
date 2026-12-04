import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import KineticText from '../KineticText'
import GlareHover from '../reactbits/GlareHover/GlareHover'
import { projects } from '../../data/content'
import { useI18n } from '../../i18n'
import './ProjectsSection.css'

const FOCUSABLE = 'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'

// Cada prévia tem uma versão de 800 px (celular) ao lado da de 1440 px.
const PREVIEW_SIZES = '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw'
const previewSrcSet = (src) => `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} 1440w`

// Prévia em vídeo que só baixa e toca enquanto está na tela
// (antes os vídeos começavam a baixar e decodificar no carregamento do site).
function LoopVideo({ src, poster, label }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!('IntersectionObserver' in window)) {
      setNear(true)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          if (!reduce && video.src) video.play?.().catch(() => {})
        } else {
          video.pause?.()
        }
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      width="1440"
      height="900"
      autoPlay={near && !window.matchMedia('(prefers-reduced-motion: reduce)').matches}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      controlsList="nodownload"
      onContextMenu={(e) => e.preventDefault()}
      aria-label={label}
    />
  )
}

export default function ProjectsSection() {
  const { t, tr } = useI18n()
  const grid = useRef(null)
  const playerDialog = useRef(null)
  const playerClose = useRef(null)
  const opener = useRef(null)
  // Vídeo aberto no player do site (projetos de motion), sem link direto para o arquivo.
  const [playing, setPlaying] = useState(null)

  const openPlayer = (project) => {
    opener.current = document.activeElement
    setPlaying(project)
  }
  const closePlayer = useCallback(() => {
    setPlaying(null)
    opener.current?.focus?.()
  }, [])

  useEffect(() => {
    if (!playing) return
    playerClose.current?.focus()
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closePlayer()
        return
      }
      if (e.key === 'Tab' && playerDialog.current) {
        const list = [...playerDialog.current.querySelectorAll(FOCUSABLE)]
        if (!list.length) return
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [playing, closePlayer])

  // Cada cartão aparece (imagem + texto) quando entra na tela.
  useEffect(() => {
    const cards = grid.current.querySelectorAll('.pcard')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      cards.forEach((c) => c.classList.add('is-in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.15 },
    )
    cards.forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projetos" className="section work" aria-labelledby="projects-title">
      <header className="section-heading reveal">
        <div>
          <span>01</span>
          <p>{t('projects.label')}</p>
        </div>
        <h2 id="projects-title">
          <KineticText text={t('projects.title1')} />
          <br />
          <em>
            <KineticText text={t('projects.title2')} />
          </em>
        </h2>
        <p>{t('projects.desc')}</p>
      </header>

      {/* Grade de 3 colunas: prévia inteira (16:10, proporção de monitor) + resumo de cada projeto. */}
      <div ref={grid} className="pgrid">
        {projects.map((project, index) => (
          <article key={project.url} className="pcard" style={{ '--k': index % 3 }}>
            <div className="pcard__head">
              <span className="pcard__count">
                {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <span className="pcard__line" aria-hidden="true"></span>
              <span>{tr(project.category)}</span>
            </div>

            <div className="pcard__media">
              {project.player ? (
                <button
                  type="button"
                  className="case__preview"
                  aria-haspopup="dialog"
                  aria-label={`${t('projects.openAria')} ${tr(project.title)}`}
                  onClick={() => openPlayer(project)}
                >
                  <GlareHover
                    className="case__glare"
                    width="100%"
                    height="100%"
                    borderRadius="0"
                    glareColor="#ffffff"
                    glareOpacity={0.28}
                    glareSize={60}
                    transitionDuration={900}
                  >
                    {project.video ? (
                      // Projetos de motion: prévia em vídeo curto, mudo e em loop.
                      <LoopVideo
                        src={project.video}
                        poster={project.preview}
                        label={`${t('projects.previewAlt')} ${tr(project.title)}`}
                      />
                    ) : (
                      <img
                        src={project.preview}
                        srcSet={previewSrcSet(project.preview)}
                        sizes={PREVIEW_SIZES}
                        width="1440"
                        height="900"
                        alt={`${t('projects.previewAlt')} ${tr(project.title)}`}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </GlareHover>
                  <span className="case__open">
                    {t('projects.open')} <i aria-hidden="true">↗</i>
                  </span>
                </button>
              ) : (
                <a
                  className="case__preview"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('projects.openAria')} ${tr(project.title)} (${t('products.newTab')})`}
                >
                  <GlareHover
                    className="case__glare"
                    width="100%"
                    height="100%"
                    borderRadius="0"
                    glareColor="#ffffff"
                    glareOpacity={0.28}
                    glareSize={60}
                    transitionDuration={900}
                  >
                    {project.video ? (
                      // Projetos de motion: prévia em vídeo curto, mudo e em loop.
                      <LoopVideo
                        src={project.video}
                        poster={project.preview}
                        label={`${t('projects.previewAlt')} ${tr(project.title)}`}
                      />
                    ) : (
                      <img
                        src={project.preview}
                        srcSet={previewSrcSet(project.preview)}
                        sizes={PREVIEW_SIZES}
                        width="1440"
                        height="900"
                        alt={`${t('projects.previewAlt')} ${tr(project.title)}`}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </GlareHover>
                  <span className="case__open">
                    {t('projects.open')} <i aria-hidden="true">↗</i>
                  </span>
                </a>
              )}
            </div>

            <div className="pcard__info">
              <div className="pcard__meta">
                <span>{tr(project.status)}</span>
                <span>{project.year}</span>
              </div>
              <h3>{tr(project.title)}</h3>
              <p>{tr(project.description)}</p>
              <ul>
                {project.tags.map((tag, i) => (
                  <li key={i}>{tr(tag)}</li>
                ))}
              </ul>
              {project.player ? (
                <button
                  type="button"
                  className="text-link"
                  aria-haspopup="dialog"
                  aria-label={`${t('projects.openAria')} ${tr(project.title)}`}
                  onClick={() => openPlayer(project)}
                >
                  {t('projects.open')} <span aria-hidden="true">↗</span>
                </button>
              ) : (
                <a
                  className="text-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('projects.openAria')} ${tr(project.title)} (${t('products.newTab')})`}
                >
                  {t('projects.open')} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {playing && createPortal(
        <div
          ref={playerDialog}
          className="vplayer"
          role="dialog"
          aria-modal="true"
          aria-label={tr(playing.title)}
          data-lenis-prevent
          onClick={closePlayer}
        >
          <button
            ref={playerClose}
            className="vplayer__close"
            type="button"
            aria-label={t('vplayer.closeAria')}
            onClick={closePlayer}
          >
            <span aria-hidden="true">×</span>
          </button>
          <video
            src={playing.player}
            poster={playing.preview}
            controls
            autoPlay
            playsInline
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => e.stopPropagation()}
          />
        </div>,
        document.body,
      )}
    </section>
  )
}
