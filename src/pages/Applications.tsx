import { Link } from 'react-router-dom'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { applications } from '../data/applications'

export function Applications() {
  return (
    <>
      <PageMeta
        title="Deburring Applications by Industry"
        description="Laser blanking, electrical cabinets, elevator cladding, construction machinery, mechanical components, and flame-cut slag applications."
        path="/applications"
      />
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Applications</div>
          <h1>Industry → machine</h1>
          <p>
            Start with the workpiece and the finish photo — then choose series, grit, and
            table type. Selling the “highest” machine is not the goal; matching is.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '2.5rem' }}>
          {applications.map((app, index) => (
            <article className="split" key={app.id} id={app.id}>
              {index % 2 === 0 ? (
                <>
                  <OptimizedImage src={app.image} alt={app.alt} sizes={imageSizes.split} />
                  <div>
                    <div className="eyebrow">Recommend {app.recommend}</div>
                    <h2 style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', textTransform: 'uppercase', marginTop: '0.7rem' }}>
                      {app.title}
                    </h2>
                    <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>{app.copy}</p>
                    <div className="btn-group" style={{ marginTop: '1.25rem' }}>
                      <Link to="/products" className="btn btn-ghost">
                        Browse series
                      </Link>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="eyebrow">Recommend {app.recommend}</div>
                    <h2 style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', textTransform: 'uppercase', marginTop: '0.7rem' }}>
                      {app.title}
                    </h2>
                    <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>{app.copy}</p>
                    <div className="btn-group" style={{ marginTop: '1.25rem' }}>
                      <Link to="/products" className="btn btn-ghost">
                        Browse series
                      </Link>
                    </div>
                  </div>
                  <OptimizedImage src={app.image} alt={app.alt} sizes={imageSizes.split} />
                </>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section band">
        <div className="container" style={{ maxWidth: '44rem', display: 'grid', gap: '1rem' }}>
          <div className="eyebrow">Sales checklist</div>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', textTransform: 'uppercase' }}>
            What we ask before quoting
          </h2>
          <ul className="feature-list">
            <li>Industry and part type</li>
            <li>Material: carbon steel, stainless, aluminum, copper…</li>
            <li>Cutting method: laser, flame, punch…</li>
            <li>Before photos of the burr / slag</li>
            <li>Target after photos (radius, grain, polish)</li>
          </ul>
          <div className="btn-group" style={{ marginTop: '0.5rem' }}>
            <Link to="/contact#quote" className="btn btn-primary">
              Get a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
