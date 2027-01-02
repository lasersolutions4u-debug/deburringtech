import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { euchioDeburringCategoryUrl, wetDustCollector } from '../data/wetDustCollector'
import { wetDustCollectorSchema } from '../data/schema'

const quoteTo = wetDustCollector.quoteHref

export function WetDustCollector() {
  return (
    <>
      <PageMeta
        title={wetDustCollector.metaTitle}
        description={wetDustCollector.metaDescription}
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
          <div className="eyebrow">Auxiliary Equipment · Wet Dust Collection</div>
          <h1>MB-075C Wet Dust Collector for Sheet Metal Deburring</h1>
          <p>{wetDustCollector.heroIntro}</p>
          <div className="btn-group page-hero-actions">
            <Link to={quoteTo} className="btn btn-primary">
              Request a quote for MB-075C
            </Link>
            <Link to="/guides/wet-vs-dry-dust" className="btn btn-ghost">
              Compare wet vs. dry dust collection for metal deburring
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <OptimizedImage
            src={wetDustCollector.image}
            alt="MB-075C wet dust collector, three studio views"
            sizes={imageSizes.split}
            priority
            className="studio-photo"
          />
          <div>
            <div className="eyebrow">Auxiliary Equipment</div>
            <h2 className="section-title">Why Use a Wet Dust Collector for Metal Deburring?</h2>
            <p className="section-copy">{wetDustCollector.whyWet}</p>
            <ul className="feature-list">
              {wetDustCollector.keySpecs.map((spec) => (
                <li key={spec.label}>
                  {spec.label}: {spec.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Process</div>
            <h2>How the Water Cyclone Wet Dust Collector Works</h2>
            <p>{wetDustCollector.workingPrincipleIntro}</p>
          </div>
          <ol className="principle-steps">
            {wetDustCollector.workingPrinciple.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <div className="eyebrow">Aluminum and mixed metals</div>
          <h2 className="section-title">Wet Dust Collection for Aluminum and Mixed-Metal Deburring</h2>
          <p className="section-copy">{wetDustCollector.aluminumCopy}</p>
          <p className="section-copy">
            For non-magnetic parts such as aluminum, workpiece hold-down is a separate choice. See the{' '}
            <Link to="/products/#vacuum-table">vacuum table hold-down options</Link> on the products
            page.
          </p>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Specs</div>
            <h2>Specifications</h2>
          </div>
          <div className="table-wrap spec-table">
            <table>
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>Specification</th>
                </tr>
              </thead>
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
        <div className="container two-col">
          <div className="panel">
            <h3>Installation and Maintenance</h3>
            <ul className="feature-list">
              {wetDustCollector.installHighlights.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>: {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h3>Related Resources</h3>
            <ul className="feature-list">
              <li>
                <Link to="/guides/wet-vs-dry-dust">
                  Compare wet vs. dry dust collection for metal deburring
                </Link>
              </li>
              <li>
                <Link to="/products/#vacuum-table">
                  Vacuum table and magnetic table hold-down options
                </Link>
              </li>
              <li>
                For the deburring lines this collector is meant to serve, see the{' '}
                <a
                  href={euchioDeburringCategoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  sheet metal deburring and surface treatment machines
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-band-inner">
          <div className="eyebrow">Quote</div>
          <h2 className="section-title">Request a quote for MB-075C</h2>
          <div className="btn-group">
            <Link to={quoteTo} className="btn btn-primary">
              Request a quote for MB-075C
            </Link>
            <Link to="/guides/wet-vs-dry-dust" className="btn btn-ghost">
              Compare wet vs. dry dust collection for metal deburring
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
