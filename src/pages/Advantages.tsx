import { Link } from 'react-router-dom'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { Reveal } from '../components/Reveal'
import {
  advantages,
  beforeAfter,
  brandComponents,
  detailGallery,
  installHighlights,
} from '../data/advantages'

export function Advantages() {
  return (
    <>
      <PageMeta
        title="Advantages of EUCHIO Deburring Machines"
        description="EUCHIO machine advantages — rigid beds, safety interlocks, servo accuracy, tier-one brands, and wet dust collection."
        path="/advantages"
      />

      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Advantages</div>
          <h1>Why shops choose EUCHIO</h1>
          <p>
            Rigid beds, safer operation, longer consumable life, closed-loop servo tables,
            and familiar electrics — built so your team can install, run, and service with
            confidence.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">Install ready</div>
              <h2>Connect. Plug in. Run.</h2>
              <p>Aviation plugs, wet dust collection, and vacuum options shorten commissioning.</p>
            </div>
          </Reveal>
          <div className="card-grid">
            {installHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <article className="product-card">
                  <figure>
                    <OptimizedImage
                      src={item.image}
                      alt={`${item.title} on an EUCHIO deburring machine`}
                      sizes={imageSizes.card}
                    />
                  </figure>
                  <div className="body">
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {advantages.map((item, index) => (
        <section className={`section${index % 2 === 1 ? ' band' : ''}`} key={item.id}>
          <div className="container">
            <Reveal>
              <div className="split">
                {index % 2 === 1 ? (
                  <>
                    <div>
                      <div className="eyebrow">{item.number}</div>
                      <h2 className="section-title">{item.title}</h2>
                      <p className="section-copy">{item.summary}</p>
                      <ul className="feature-list">
                        {item.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                    <OptimizedImage
                      src={item.image}
                      alt={`${item.title} on an EUCHIO deburring machine`}
                      sizes={imageSizes.split}
                    />
                  </>
                ) : (
                  <>
                    <OptimizedImage
                      src={item.image}
                      alt={`${item.title} on an EUCHIO deburring machine`}
                      sizes={imageSizes.split}
                    />
                    <div>
                      <div className="eyebrow">{item.number}</div>
                      <h2 className="section-title">{item.title}</h2>
                      <p className="section-copy">{item.summary}</p>
                      <ul className="feature-list">
                        {item.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section band">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">08 · Brands</div>
              <h2>Brand-backed components</h2>
              <p>Tier-one electrics and pneumatics chosen to keep downtime low and parts easy to source.</p>
            </div>
          </Reveal>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Part</th>
                  <th>Brand</th>
                </tr>
              </thead>
              <tbody>
                {brandComponents.map((row) => (
                  <tr key={row.part}>
                    <td>{row.part}</td>
                    <td>{row.brand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">13 · Results</div>
              <h2>Sample before / after</h2>
              <p>Proof from real parts — burrs cleared, edges cleaned, surfaces unified.</p>
            </div>
          </Reveal>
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
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">Details</div>
              <h2>Hardware close-ups</h2>
            </div>
          </Reveal>
          <div className="gallery">
            {detailGallery.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.caption} sizes={imageSizes.gallery} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="btn-group" style={{ marginTop: '1.75rem' }}>
            <Link to="/contact#quote" className="btn btn-primary">
              Get a quote
            </Link>
            <Link to="/products" className="btn btn-ghost">
              Browse machines
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
