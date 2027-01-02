import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { wetDustCollector } from '../data/wetDustCollector'
import { wetDustCollectorSchema } from '../data/schema'
import { productsQuoteHref } from '../lib/quote'

const quoteTo = productsQuoteHref(wetDustCollector.quoteValue)

export function WetDustCollector() {
  return (
    <>
      <PageMeta
        title="MB-075C Water Cyclone Wet Dust Collector"
        description={wetDustCollector.summary}
        path={wetDustCollector.path}
        image={wetDustCollector.image}
        type="product"
      />
      <JsonLd id="product" data={wetDustCollectorSchema()} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Products', path: '/products' },
              { label: wetDustCollector.code },
            ]}
          />
          <div className="eyebrow">{wetDustCollector.code}</div>
          <h1>{wetDustCollector.name}</h1>
          <p>{wetDustCollector.summary}</p>
          <div className="btn-group page-hero-actions">
            <Link to={quoteTo} className="btn btn-primary">
              Get a quote for {wetDustCollector.code}
            </Link>
            <Link to="/products" className="btn btn-ghost">
              All products
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <OptimizedImage
            src={wetDustCollector.image}
            alt="MB-075C water cyclone wet dust collector, three studio views"
            sizes={imageSizes.split}
            priority
            className="studio-photo"
          />
          <div>
            <div className="eyebrow">Auxiliary equipment</div>
            <h2 className="section-title">Wet collection for deburring dust</h2>
            <p className="section-copy">
              Jinan Euchio Machinery Co., Ltd. supplies the {wetDustCollector.code} water
              cyclone wet dust collector as auxiliary equipment for EUCHIO sheet-metal
              deburring lines. Coarse abrasive dust is captured in water rather than on dry
              cartridge filters.
            </p>
            <ul className="feature-list">
              {wetDustCollector.keySpecs.map((spec) => (
                <li key={spec.label}>
                  {spec.label}: {spec.value}
                </li>
              ))}
            </ul>
            <div className="btn-group" style={{ marginTop: '1.5rem' }}>
              <Link to={quoteTo} className="btn btn-primary">
                Request a quote
              </Link>
              <Link to="/guides/wet-vs-dry-dust" className="btn btn-ghost">
                Wet vs dry dust
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Specs</div>
            <h2>Technical parameters</h2>
            <p>Verified {wetDustCollector.code} values. Final configuration is confirmed on the quotation.</p>
          </div>
          <div className="table-wrap spec-table">
            <table>
              <tbody>
                {wetDustCollector.specs.map((row) => (
                  <tr key={row.label}>
                    <th>{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Process</div>
            <h2>How the water cyclone captures dust</h2>
            <p>Three stages: impact on the water surface, wet spray in the impeller channel, then droplet separation.</p>
          </div>
          <ol className="principle-steps">
            {wetDustCollector.workingPrinciple.map((step, i) => (
              <li key={step.slice(0, 40)}>
                <strong>Step {i + 1}</strong>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section band">
        <div className="container two-col">
          <div className="panel">
            <h3>Installation</h3>
            <ul className="feature-list">
              {wetDustCollector.installHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>Related pages</h3>
            <ul className="feature-list">
              <li>
                <Link to="/guides/wet-vs-dry-dust">Wet vs dry dust collection for deburring</Link>
              </li>
              <li>
                <Link to="/products/#auxiliary-equipment">Auxiliary equipment on the products page</Link>
              </li>
              <li>
                <Link to={quoteTo}>Quote form with {wetDustCollector.quoteValue} selected</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-band-inner">
          <div className="eyebrow">Quote</div>
          <h2 className="section-title">Ask for the {wetDustCollector.code} with your machine.</h2>
          <p className="section-copy">
            Name and email are enough. We reply within 24 hours with a quotation from Jinan
            Euchio Machinery Co., Ltd.
          </p>
          <div className="btn-group">
            <Link to={quoteTo} className="btn btn-primary">
              Get a quote
            </Link>
            <Link to="/guides/wet-vs-dry-dust" className="btn btn-ghost">
              Wet vs dry dust
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
