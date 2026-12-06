import GlitchHeroTitle from '../GlitchHeroTitle'
import HeroPortrait from '../HeroPortrait'
import ShinyText from '../reactbits/ShinyText/ShinyText'
import { PHONE, RESUME_URL } from '../../data/content'
import { useI18n } from '../../i18n'
import { goToSection } from '../../utils/goToSection'

const currentYear = new Date().getFullYear()

export default function HeroSection() {
  const { t } = useI18n()

  return (
    <>
      <section id="inicio" className="hero" aria-labelledby="hero-title">
        <div className="hero__halftone" aria-hidden="true"></div>
        <p className="hero__background" aria-hidden="true">
          WALISON
        </p>
        <div className="hero__meta hero__meta--left">
          <span>00 / HOME</span>
          <span>{t('hero.location')}</span>
        </div>
        <div className="hero__meta hero__meta--right">
          <span>{currentYear}</span>
          <span className="availability">
            <i aria-hidden="true"></i>{' '}
            <ShinyText text={t('hero.available')} color="#f5f5f2" shineColor="#e62429" speed={3} delay={1.5} shineWidth={30} />
          </span>
        </div>
        {/* celular: chamada para o WhatsApp logo no topo, visível sem rolar */}
        <a className="hero__whats" href={PHONE.href} target="_blank" rel="noopener noreferrer">
          <span className="hero__whats-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M20.5 3.5A11 11 0 0 0 3.3 17.1L2 22l5-1.3A11 11 0 0 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3 .8.8-2.9-.2-.3A9 9 0 1 1 12 20.5Zm5-6.7c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1l-.9 1.1c-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-3.6-3.2c-.3-.5.3-.4.8-1.4.1-.2 0-.3 0-.5l-.9-2c-.2-.6-.5-.5-.6-.5h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
            </svg>
          </span>
          <span className="hero__whats-text">
            <b>{t('hero.whats')}</b>
            <small>{t('hero.whatsSub')}</small>
          </span>
          <span className="hero__whats-arrow" aria-hidden="true">↗</span>
        </a>
        {/* no desktop o botão fica no alto para aparecer sem rolar; no celular, o de dentro das ações */}
        <a className="hero__products hero__products--top" href="#produtos" onClick={goToSection}>
          {t('hero.products')} <span aria-hidden="true">→</span>
        </a>
        <div className="hero__content">
          <div className="hero__headline reveal">
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <GlitchHeroTitle />
            <div className="hero__intro">
              <p>{t('hero.intro')}</p>
              <div className="hero__actions">
                <a className="hero__products hero__products--inline" href="#produtos" onClick={goToSection}>
                  {t('hero.products')} <span aria-hidden="true">→</span>
                </a>
                <a className="text-link" href="#projetos" onClick={goToSection}>
                  {t('hero.cta')} <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link text-link--ghost" href={RESUME_URL} download="Curriculo Walison Weudes.pdf">
                  {t('resume.download')} <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
          <div className="hero__portrait">
            <div className="hero__portrait-frame">
              {/* Retrato de camisa; no hover, a versão com a camiseta de aranha aparece por baixo */}
              <HeroPortrait
                base="/imagens/retrato-social.webp"
                reveal="/imagens/retrato.webp"
                alt={t('hero.portraitAlt')}
              />
            </div>
            <span className="portrait-mark" aria-hidden="true">+</span>
            <span className="portrait-caption">FULL STACK / UI DESIGN</span>
          </div>
        </div>
        <a className="scroll-cue" href="#produtos" onClick={goToSection}>
          {t('hero.scroll')} <span aria-hidden="true">↓</span>
        </a>
      </section>
    </>
  )
}
