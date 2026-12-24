import { Link, Navigate, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { QuoteClose, quoteHref } from '../components/QuoteClose'
import {
  bbPowerByWidth,
  getSeries,
  seriesMetaTitle,
  sharedProcessSpecs,
} from '../data/products'
import { productSchema } from '../data/schema'
import { phoneLink, site } from '../data/site'

export function ProductDetail() {
  const { id = '' } = useParams()
  const series = getSeries(id)

  if (!series) {
    return <Navigate to="/products" replace />
  }

  return (
    <>
      <PageMeta
        title={seriesMetaTitle(series)}
        description={series.summary}
        path={`/products/${series.id}`}
        image={series.image}
        type="product"
      />
      <JsonLd id="product" data={productSchema(series)} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Products', path: '/products' },
              { label: series.code },
            ]}
          />
          <div className="eyebrow">{series.code}</div>
          <h1>{series.name}</h1>
          <p>{series.summary}</p>
          <div className="process-steps" aria-label="Process order">
            {series.processSteps.map((step, i) => (
              <span key={`${step}-${i}`}>
                {i > 0 ? <i aria-hidden> → </i> : null}
                {step}
              </span>
            ))}
          </div>
          <div className="btn-group">
            <Link to={quoteHref(series.code)} className="btn btn-primary">
              Get a quote for {series.code}
            </Link>
            <Link to="/products" className="btn btn-ghost">
              All series
            </Link>
          </div>
          <p className="page-hero-phone">
            Phone <a href={phoneLink}>{site.phoneDisplay}</a>
            <span className="page-hero-phone-raw"> ({site.phone})</span>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <OptimizedImage
            src={series.image}
            alt={`EUCHIO ${series.code} metal deburring machine`}
            sizes={imageSizes.split}
            priority
          />
          <div>
            <div className="eyebrow">Fit</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', textTransform: 'uppercase', marginTop: '0.7rem' }}>
              Where this series wins
            </h2>
            <div className="two-col" style={{ marginTop: '1.25rem' }}>
              <div className="panel">
                <h3>Best for</h3>
                <ul className="feature-list">
                  {series.bestFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="panel">
                <h3>Not ideal for</h3>
                <ul className="feature-list">
                  {series.notIdealFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="pill-row">
              {series.industries.map((ind) => (
                <span className="pill" key={ind}>
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {series.detail?.length ? (
        <section className="section band">
          <div className="container" style={{ maxWidth: '48rem' }}>
            <div className="eyebrow">Process notes</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', textTransform: 'uppercase', marginTop: '0.7rem' }}>
              How buyers use {series.code}
            </h2>
            {series.detail.map((para) => (
              <p key={para.slice(0, 48)} className="section-copy" style={{ marginTop: '1rem' }}>
                {para}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      {series.compareWith?.length ? (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">Compare</div>
              <h2>Vs nearby series</h2>
              <p>Use this when the RFQ sits between two codes — station order matters more than the highest model number.</p>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Series</th>
                    <th>When to choose which</th>
                  </tr>
                </thead>
                <tbody>
                  {series.compareWith.map((row) => (
                    <tr key={row.series}>
                      <td>{row.series}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="btn-group" style={{ marginTop: '1.25rem' }}>
              <Link to="/guides/choose-series" className="btn btn-ghost">
                Full series picker
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {series.processImage ? (
        <section className="section band">
          <div className="container split">
            <div>
              <div className="eyebrow">Stations</div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', textTransform: 'uppercase', marginTop: '0.7rem' }}>
                Process layout
              </h2>
              <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>
                Working widths available: {series.widths.join(' / ')} mm. Model codes start
                with the max grinding width (example: 1000BBR = 1000 mm, dual belt + rounding).
              </p>
            </div>
            <OptimizedImage
              src={series.processImage}
              alt={`${series.code} deburring process layout`}
              sizes={imageSizes.split}
            />
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Models</div>
            <h2>Representative machines</h2>
          </div>
          <div className="card-grid">
            {series.models.map((m) => (
              <article className="product-card" key={m.model}>
                <figure>
                  <OptimizedImage
                    src={m.image}
                    alt={`EUCHIO ${m.model} metal deburring machine`}
                    sizes={imageSizes.card}
                  />
                </figure>
                <div className="body">
                  <div className="code">{series.code}</div>
                  <h3>{m.model}</h3>
                  <p>Contact sales for full configuration, platform type, and dust collection.</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Specs</div>
            <h2>Shared process envelope</h2>
            <p>Reference values for the product family. Final power and weight depend on width and options.</p>
          </div>
          <div className="table-wrap">
            <table>
              <tbody>
                <tr>
                  <th>Thickness</th>
                  <td>{sharedProcessSpecs.thickness}</td>
                </tr>
                <tr>
                  <th>Min. part</th>
                  <td>{sharedProcessSpecs.minSize}</td>
                </tr>
                <tr>
                  <th>Feed speed</th>
                  <td>{sharedProcessSpecs.feed}</td>
                </tr>
                <tr>
                  <th>Belt speed</th>
                  <td>{sharedProcessSpecs.beltSpeed}</td>
                </tr>
                <tr>
                  <th>Voltage</th>
                  <td>
                    {sharedProcessSpecs.voltage} standard. US voltage available to order — send
                    your plant voltage and frequency with the quote request.
                  </td>
                </tr>
                <tr>
                  <th>Air</th>
                  <td>{sharedProcessSpecs.air}</td>
                </tr>
                <tr>
                  <th>Edge radius</th>
                  <td>{sharedProcessSpecs.chamferR}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {series.id === 'bb' || series.id === 'bbp' || series.id === 'bbr' || series.id === 'brb' ? (
            <>
              <h3 style={{ margin: '2rem 0 1rem', textTransform: 'uppercase' }}>
                BB-family width reference (magnetic / vacuum kW, weight)
              </h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Width</th>
                      <th>Belt size</th>
                      <th>Magnetic kW*</th>
                      <th>Vacuum kW*</th>
                      <th>Weight kg</th>
                    </tr>
                  </thead>
                  <tbody>
                    {series.widths.map((w) => {
                      const row = bbPowerByWidth[w]
                      if (!row) return null
                      return (
                        <tr key={w}>
                          <td>{w} mm</td>
                          <td>{row.belt}</td>
                          <td>{row.magKw}</td>
                          <td>{row.vacKw}</td>
                          <td>{row.weightKg}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <p style={{ color: 'var(--muted)', marginTop: '0.85rem', fontSize: '0.9rem' }}>
                * Power excludes dust collector. Other series follow the same width ladder with
                different station loads — ask for the model datasheet.
              </p>
            </>
          ) : null}
        </div>
      </section>

      {series.faqs?.length ? (
        <section className="section band">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">FAQ</div>
              <h2>{series.code} questions</h2>
            </div>
            <div className="faq-list">
              {series.faqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <QuoteClose series={series.code} />
    </>
  )
}
