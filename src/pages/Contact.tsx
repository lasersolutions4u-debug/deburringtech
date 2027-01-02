import { Link, useSearchParams } from 'react-router-dom'
import { JsonLd } from '../components/JsonLd'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { QuoteForm } from '../components/QuoteForm'
import { beforeAfter, brandComponents } from '../data/advantages'
import { faqs } from '../data/faq'
import { seriesCards } from '../data/productList'
import { faqPageSchema } from '../data/schema'

const proofShots = [
  {
    src: '/factory/inspect-20261209-front.jpg',
    caption: 'Factory inspection, 9 Dec 2026',
    alt: 'EUCHIO deburring machine on the factory floor during inspection',
  },
  {
    src: '/factory/inspect-20261209-side.jpg',
    caption: 'Outfeed conveyor',
    alt: 'Outfeed conveyor of an EUCHIO deburring machine',
  },
  {
    src: '/factory/inspect-20261209-brushes.jpg',
    caption: 'Edge-rounding brushes',
    alt: 'Abrasive brush rollers inside an EUCHIO deburring machine',
  },
]

const quoteFacts = [
  'Quote reply within 24 hours',
  'Typical lead time 30–40 days',
  '12-month machine warranty, wear parts excluded',
  'US voltage available',
  'Factory-direct pricing',
  'FOB, CIF, or DDP door to door',
]

const faqSchema = faqPageSchema()

export function Contact() {
  const [params] = useSearchParams()
  const series = (params.get('series') || '').trim().slice(0, 40)

  return (
    <>
      <PageMeta
        title="Get a Deburring Machine Quote"
        description="Request a quote for a sheet metal deburring machine. Reply within 24 hours. Lead time 30–40 days. US voltage, FOB, CIF, or DDP."
        path="/contact"
      />
      <JsonLd id="faq" data={faqSchema} />

      <section className="contact-hero" id="quote">
        <div className="container">
          <div className="contact-hero-lead">
            <div className="eyebrow">EUCHIO · Factory-direct quote</div>
            <h1>Get a quote for laser-cut sheet deburring</h1>
            <p>
              Send the material and thickness. We reply within 24 hours with a machine
              recommendation and a factory-direct price.
            </p>
          </div>

          <div className="contact-hero-grid">
            <QuoteForm series={series} />

            <aside className="quote-facts">
              <div className="eyebrow">What you get</div>
              <h2>Clear terms before you buy</h2>
              <ul className="feature-list">
                {quoteFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p>
                Machines are built to plug into power and air, then run. A detailed installation
                guide ships with the machine.
              </p>
              <figure className="contact-hero-photo">
                <OptimizedImage
                  src="/products/1000BB.jpg"
                  alt="EUCHIO metal deburring machine EU-1000BB, dual abrasive belt, 1000 mm working width"
                  priority
                  sizes={imageSizes.split}
                />
                <figcaption>EU-1000BB · widths 800–1600 mm</figcaption>
              </figure>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Finish</div>
            <h2>Before and after the machine</h2>
            <p>Laser-cut and fabricated parts after burr removal, edge cleaning, and rounding.</p>
          </div>
          <div className="gallery">
            {beforeAfter.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.caption} sizes={imageSizes.gallery} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">How quoting works</div>
            <h2>Three steps to a machine quote</h2>
          </div>
          <ol className="quote-steps">
            <li>
              <strong>Send the part details</strong>
              <span>Name and email are enough. Material, thickness, and the finish you need help us quote faster.</span>
            </li>
            <li>
              <strong>We reply within 24 hours</strong>
              <span>You get a series recommendation, table type, and a factory-direct quotation.</span>
            </li>
            <li>
              <strong>Build, inspect, and ship</strong>
              <span>Typical lead time is 30–40 days. We can ship FOB, CIF, or DDP door to door.</span>
            </li>
          </ol>
          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <a className="btn btn-primary" href="#quote">
              Get my quote
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Machines</div>
            <h2>Widths 800–1600 mm</h2>
            <p>
              If you already know the process, open a series. If you do not, leave that choice to
              us on the quote form.
            </p>
          </div>
          <div className="guide-link-grid">
            {seriesCards.map((item) => (
              <Link key={item.id} to={`/products/${item.id}`} className="guide-link">
                <span className="eyebrow">{item.code}</span>
                <strong>{item.name}</strong>
                <span>
                  {item.process} · {item.widths.join(' / ')} mm
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Factory</div>
            <h2>Built in Jinan</h2>
            <p>
              Order-specific builds, inspection records, and export packaging. Photos from the
              Jinan workshop.
            </p>
          </div>
          <div className="gallery">
            {proofShots.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.alt} sizes={imageSizes.gallery} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="two-col" style={{ marginTop: '1.5rem' }}>
            <div className="panel">
              <h3>Ships with the machine</h3>
              <ul className="feature-list">
                <li>Factory inspection record</li>
                <li>Order drawings and installation drawings</li>
                <li>Operator manual and electrical schematics</li>
                <li>Detailed installation guide</li>
              </ul>
            </div>
            <div className="panel">
              <h3>Brand-backed components</h3>
              <ul className="feature-list">
                {brandComponents.map((row) => (
                  <li key={row.part}>
                    {row.part}: {row.brand}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <Link to="/about" className="btn btn-ghost">
              See the factory
            </Link>
            <a className="btn btn-primary" href="#quote">
              Get my quote
            </a>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">FAQ</div>
            <h2>Quick answers</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
