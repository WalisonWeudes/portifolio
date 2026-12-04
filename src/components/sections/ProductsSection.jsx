import KineticText from '../KineticText'
import SpotlightCard from '../reactbits/SpotlightCard/SpotlightCard'
import { ProductThumb } from '../ProductPreview'
import { products } from '../../data/content'
import { useI18n } from '../../i18n'
import { goToSection } from '../../utils/goToSection'
import './ProductsSection.css'

export default function ProductsSection() {
  const { t, tr } = useI18n()
  const liveCount = products.filter((product) => product.href).length

  return (
    <section id="produtos" className="section products" aria-labelledby="products-title">
      <header className="compact-heading reveal">
        <span>{t('products.label')}</span>
        <h2 id="products-title">
          <KineticText text={t('products.title1')} />
          <br />
          <KineticText text={t('products.title2')} />
        </h2>
      </header>
      <div className="products__intro reveal">
        <p className="products__live">
          <i aria-hidden="true"></i>
          <b>{liveCount}</b> {t('products.live')}
        </p>
        <p className="products__desc">{t('products.desc')}</p>
      </div>

      <div className="products__grid">
        {products.map((product, index) => (
          <SpotlightCard
            key={product.title.pt}
            className="product-card reveal"
            spotlightColor="#e62429"
            intensity={0.2}
            spotlightSize={300}
            borderGlow={0.8}
            proximity={60}
          >
            <span className="product-card__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <small className="product-card__tag">{tr(product.tag)}</small>
            <h3>{tr(product.title)}</h3>
            <p>{tr(product.description)}</p>
            <ul aria-label={t('products.includes')}>
              {product.items.map((item) => (
                <li key={item.pt}>{tr(item)}</li>
              ))}
            </ul>
            {product.href ? (
              <ProductThumb src={product.href} title={tr(product.title)} />
            ) : (
              product.preview && <img className="product-card__img" src={product.preview} alt="" loading="lazy" />
            )}
            <footer className="product-card__foot">
              {product.href ? (
                <a
                  className="product-card__view"
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('products.view')}: ${tr(product.title)} (${t('products.newTab')})`}
                >
                  {t('products.view')} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="product-card__soon">
                  <i aria-hidden="true"></i>
                  {t('products.soon')}
                </span>
              )}
              <a
                href="#contato"
                className="product-card__cta"
                aria-label={`${t('products.cta')}: ${tr(product.title)}`}
                onClick={goToSection}
              >
                {t('products.cta')} <span aria-hidden="true">→</span>
              </a>
            </footer>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}
