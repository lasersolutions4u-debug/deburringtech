import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { OptimizedImage, imageSizes } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { QuoteClose } from '../components/QuoteClose'
import { QuoteForm } from '../components/QuoteForm'
import { Reveal } from '../components/Reveal'
import {
  finishShots,
  gritGuide,
  platforms,
  productsPageExtraCards,
  seriesCards,
  vacuumPlatformHighlights,
  vacuumPlatformShots,
  vacuumTableQuote,
} from '../data/productList'
import { mailtoLink, site, whatsappLink } from '../data/site'
import { euchioDeburringCategoryUrl, wetDustCollector } from '../data/wetDustCollector'
import { resolveSeriesCode, scrollToQuoteForm } from '../lib/quote'

const quoteFacts = [
  'Quote reply within 24 hours',
  'Typical lead time 30–40 days',
  '12-month machine warranty, wear parts excluded',
  'US voltage available',
  'Factory-direct pricing',
  'FOB, CIF, or DDP door to door',
]

export function Products() {
  const [params] = useSearchParams()
  const urlSeries = resolveSeriesCode(params.get('series'))
  const [pickedSeries, setPickedSeries] = useState<string | null>(null)
  const series = pickedSeries ?? urlSeries

  function quoteSeries(code?: string) {
    const nextSeries = resolveSeriesCode(code)
    setPickedSeries(nextSeries)
    const search = nextSeries ? `?series=${encodeURIComponent(nextSeries)}` : ''
    window.history.replaceState(null, '', `/products/${search}#quote`)
    scrollToQuoteForm()
  }

  function scrollToVacuumTable(event: { preventDefault: () => void }) {
    event.preventDefault()
    const target = document.getElementById('vacuum-table')
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    const search = series ? `?series=${encodeURIComponent(series)}` : ''
    window.history.replaceState(null, '', `/products/${search}#vacuum-table`)
  }

  return (
    <>
      <PageMeta
        title="Sheet Metal Deburring Machine Products"
        description="EUCHIO sheet metal deburring machines and metal deburring equipment: belt, brush, and hammer-disk lines, widths 800–1600 mm."
        path="/products"
      />
      <section className="contact-hero products-quote-hero">
        <div className="container products-hero-grid">
          <div className="contact-hero-lead">
            <div className="eyebrow">Products</div>
            <h1>Sheet metal deburring machines</h1>
            <p>
              EUCHIO metal deburring equipment for laser-cut and flame-cut sheet. Working
              widths are 800, 1000, 1300, and 1600 mm. Station letters tell the story: B =
              abrasive belt, R = rotary edge brushes, P / W = drawing or polishing brush, H =
              hammer disk for slag knock-off.
            </p>
            <div className="btn-group page-hero-actions">
              <a
                className="btn btn-primary"
                href="#quote"
                onClick={(event) => {
                  event.preventDefault()
                  quoteSeries(series)
                }}
              >
                Get a quote
              </a>
              <a className="btn btn-ghost" href={whatsappLink} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a className="btn btn-ghost" href={mailtoLink}>
                Email
              </a>
            </div>
          </div>

          <div id="quote" className="products-quote-form">
            <QuoteForm series={series} onSeriesChange={setPickedSeries} showSeriesSelect />
          </div>

          <aside className="quote-facts products-quote-facts">
            <div className="eyebrow">What you get</div>
            <h2>Clear terms before you buy</h2>
            <ul className="feature-list">
              {quoteFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <p>
              Send the material and thickness. We reply within 24 hours with a machine
              recommendation and a quotation.
            </p>
            <p className="products-quote-contact">
              Prefer chat or email?{' '}
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                WhatsApp {site.whatsappDisplay}
              </a>
              {' · '}
              <a href={mailtoLink}>{site.email}</a>
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid product-listing-grid">
            {seriesCards.map((s, i) => (
              <Reveal key={s.id} delay={i * 50}>
                <ProductCard
                  series={s}
                  priority={i === 0}
                  quoteHref={`#quote`}
                  onQuote={() => quoteSeries(s.code)}
                />
              </Reveal>
            ))}
            {productsPageExtraCards.map((card, i) => (
              <Reveal key={card.id} delay={(seriesCards.length + i) * 50}>
                <ProductCard
                  series={card}
                  href={card.href}
                  imageAlt={card.imageAlt}
                  imageClassName={'imageClassName' in card ? card.imageClassName : undefined}
                  quoteHref="#quote"
                  quoteLabel={card.quoteLabel}
                  onCardClick={card.id === 'vacuum-table' ? scrollToVacuumTable : undefined}
                  onQuote={() =>
                    quoteSeries(
                      card.id === 'wet-dust-collector'
                        ? wetDustCollector.quoteValue
                        : vacuumTableQuote.quoteValue,
                    )
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" id="vacuum-table">
        <span id="hold-down" className="anchor-alias" />
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Workpiece Hold-Down</div>
            <h2>Vacuum Table and Magnetic Table Hold-Down Options</h2>
            <p>
              The hold-down platform keeps sheet metal parts flat and stable under abrasive belts
              and rotary brushes. Deburring machines can be configured with a marble magnetic table
              (-M), a vacuum table (-A), or a combined vacuum and magnetic table, depending on your
              material mix and part size.
            </p>
          </div>
          <div className="card-grid hold-down-options">
            {platforms.map((p) => (
              <div className="panel" key={p.id}>
                <div className="code">{p.suffix}</div>
                <h3>{p.title}</h3>
                <ul className="feature-list">
                  {p.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <ul className="feature-list hold-down-specs">
            {vacuumPlatformHighlights.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>: {item.text}
              </li>
            ))}
          </ul>
          <div className="gallery hold-down-gallery">
            {vacuumPlatformShots.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage
                  src={shot.src}
                  alt={shot.alt}
                  sizes={imageSizes.gallery}
                  className={shot.src.includes('150x-vacuum-suction-motor') ? 'studio-photo' : undefined}
                />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <a
              className="btn btn-primary"
              href="#quote"
              onClick={(event) => {
                event.preventDefault()
                quoteSeries(series)
              }}
            >
              Request a platform recommendation
            </a>
            <Link to="/guides/magnetic-vs-vacuum" className="btn btn-ghost">
              Compare magnetic vs. vacuum tables for deburring machines
            </Link>
          </div>
          <p className="hold-down-links">
            These hold-down platforms are used on{' '}
            <a href={euchioDeburringCategoryUrl} target="_blank" rel="noopener noreferrer">
              deburring and surface treatment machines from Jinan Euchio Machinery Co., Ltd.
            </a>
          </p>
          <p className="hold-down-links">
            For dust collection on the same line, see the{' '}
            <Link to="/products/wet-dust-collector/">075C wet dust collector</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="auxiliary-equipment">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Auxiliary Equipment</div>
            <h2>Wet Dust Collector for Metal Deburring</h2>
            <p>{wetDustCollector.cardSummary}</p>
          </div>
          <ul className="feature-list">
            {wetDustCollector.keySpecs.map((spec) => (
              <li key={spec.label}>
                {spec.label}: {spec.value}
              </li>
            ))}
          </ul>
          <p className="hold-down-links">
            <Link to="/products/wet-dust-collector/">View 075C wet dust collector details</Link>
          </p>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Finish</div>
            <h2>Before and after the machine</h2>
            <p>Laser-cut and fabricated parts after burr removal, edge cleaning, and rounding.</p>
          </div>
          <div className="gallery">
            {finishShots.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.caption} sizes={imageSizes.gallery} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Compare</div>
            <h2>BRB vs BBR — which station order?</h2>
            <p>
              B = abrasive belt, R = edge-rounding brushes. Order changes who wins on burr size
              versus surface demand.
            </p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Criteria</th>
                  <th>BRB (Belt → Round → Belt)</th>
                  <th>BBR (Belt → Belt → Round)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Best for</td>
                  <td>Smaller burrs, high surface demand</td>
                  <td>Larger burrs on carbon steel laser blanking</td>
                </tr>
                <tr>
                  <td>Typical materials</td>
                  <td>Stainless, aluminum, copper; precision / semiconductor</td>
                  <td>Carbon steel laser blanks</td>
                </tr>
                <tr>
                  <td>Face finish</td>
                  <td>Second belt cleans after rounding</td>
                  <td>Light brush marks may remain on the face</td>
                </tr>
                <tr>
                  <td>Edge radius</td>
                  <td>Strong — brush mid-process</td>
                  <td>Strong — brush last</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Abrasives</div>
            <h2>Grit pairing guide</h2>
            <p>Coarser first for stock removal; finer second for finish. We ship silicon carbide as standard.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Job</th>
                  <th>Typical grit pair</th>
                </tr>
              </thead>
              <tbody>
                {gritGuide.map((row) => (
                  <tr key={row.case}>
                    <td>{row.case}</td>
                    <td>{row.grit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <QuoteClose onQuote={() => quoteSeries(series)} />
    </>
  )
}
