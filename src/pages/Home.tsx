import { Link } from 'react-router-dom'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'
import { applications } from '../data/applications'
import { seriesCards } from '../data/productList'
import { whatsappLink } from '../data/site'

export function Home() {
  return (
    <>
      <PageMeta
        title="Metal Deburring Machines for Laser-Cut Sheet"
        description="EUCHIO metal deburring machines for laser-cut sheet metal — belt, brush, and hammer-disk systems with magnetic or vacuum tables. Widths 800–1600 mm."
        path="/"
        image="/products/hero-application.jpg"
      />

      <section className="hero">
        <div className="hero-media" aria-hidden>
          <OptimizedImage
            src="/products/hero-application.jpg"
            alt="Laser cutting sheet metal — typical upstream process for EUCHIO deburring"
            priority
            sizes={imageSizes.hero}
          />
        </div>
        <div className="hero-shell">
          <div className="hero-content">
            <div className="eyebrow">DeburringTech · Metal finishing</div>
            <h1>
              Metal deburring machines that <em>deburr, round, and finish</em>
            </h1>
            <p className="hero-lead">
              After laser cutting: clear burrs, round edges, and unify the surface — with
              abrasive belts, rotary brushes, and hammer-disk slag knock-off.
            </p>
            <div className="btn-group">
              <Link to="/contact#quote" className="btn btn-primary">
                Get a quote
              </Link>
              <Link to="/products" className="btn btn-ghost">
                View machines
              </Link>
            </div>
          </div>
          <div className="hero-foot" aria-label="Key specs">
            <span>800–1600 mm widths</span>
            <span>0.8–80 mm thickness</span>
            <span>Magnetic or vacuum</span>
            <span>0.01 mm table repeatability</span>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">Definition</div>
              <h2>What is a metal deburring machine?</h2>
              <p>
                A metal deburring machine removes sharp burrs and oxide left by laser, plasma, or
                punching, then can round edges and unify the surface with abrasive belts, rotary
                brushes, or hammer disks. EUCHIO systems target flat plate roughly 0.8–80 mm thick
                at working widths from 800 to 1600 mm, with magnetic or vacuum hold-down.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">Series</div>
              <h2>Match the process to the part</h2>
              <p>
                Different station orders exist for a reason — burr size, material, and final
                surface decide the machine, not a one-size configuration chart.
              </p>
            </div>
          </Reveal>
          <div className="card-grid">
            {seriesCards.slice(0, 6).map((s, i) => (
              <Reveal key={s.id} delay={i * 60}>
                <ProductCard series={s} />
              </Reveal>
            ))}
          </div>
          <div className="btn-group" style={{ marginTop: '1.75rem' }}>
            <Link to="/products" className="btn btn-ghost">
              All series & specs
            </Link>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <Reveal>
            <div className="split">
              <div>
                <div className="eyebrow">Why EUCHIO</div>
                <h2 className="section-title">Built for your shop floor</h2>
                <p className="section-copy">
                  A rigid mortise-and-tenon bed, aviation-plug utilities, E-stops and
                  thickness detection, plus Siemens / Inovance electrics — so your team can
                  install with clear drawings and keep the line running with familiar parts.
                </p>
                <ul className="feature-list">
                  <li>Connect power, air, and dust — then run first parts</li>
                  <li>Servo table repeatability down to 0.01 mm</li>
                  <li>10" PLC HMI with coded fault prompts</li>
                  <li>Wet dust collection and vacuum / magnetic tables</li>
                </ul>
                <div className="btn-group" style={{ marginTop: '1.5rem' }}>
                  <Link to="/advantages" className="btn btn-primary">
                    See advantages
                  </Link>
                </div>
                <p className="section-copy" style={{ marginTop: '1rem' }}>
                  <Link to="/about" style={{ color: 'var(--text)', textDecoration: 'underline', textUnderlineOffset: '0.18em' }}>
                    See the factory
                  </Link>
                </p>
              </div>
              <OptimizedImage
                src="/factory/inspect-20261209-front.jpg"
                alt="EUCHIO deburring machine on the Jinan workshop floor"
                sizes={imageSizes.split}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">Applications</div>
              <h2>From laser blanking to flame slag</h2>
              <p>Six industry briefs — we map each to the station order and grit pair.</p>
            </div>
          </Reveal>
          <div className="card-grid">
            {applications.map((app, i) => (
              <Reveal key={app.id} delay={i * 70}>
                <Link to={`/applications#${app.id}`} className="product-card">
                  <figure>
                    <OptimizedImage src={app.image} alt={app.alt} sizes={imageSizes.card} />
                  </figure>
                  <div className="body">
                    <div className="code">Recommend {app.recommend}</div>
                    <h3>{app.title}</h3>
                    <p>{app.copy}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="eyebrow">Guides</div>
              <h2>Buyer guides for faster quotes</h2>
              <p>Structured answers AI search and engineers both can extract — tables included.</p>
            </div>
          </Reveal>
          <div className="guide-link-grid">
            <Link to="/guides/laser-plasma-cut-parts" className="guide-link">
              <span className="eyebrow">01</span>
              <strong>Laser and plasma cut parts</strong>
              <span>Burrs and oxide versus bottom slag</span>
            </Link>
            <Link to="/guides/choose-series" className="guide-link">
              <span className="eyebrow">02</span>
              <strong>How to choose a series</strong>
              <span>BB, BBR, BRB, HBB — match stations to the part</span>
            </Link>
            <Link to="/guides/magnetic-vs-vacuum" className="guide-link">
              <span className="eyebrow">03</span>
              <strong>Magnetic vs vacuum table</strong>
              <span>Ferrous-only magnets or universal vacuum</span>
            </Link>
            <Link to="/guides/wet-vs-dry-dust" className="guide-link">
              <span className="eyebrow">04</span>
              <strong>Wet vs dry dust collection</strong>
              <span>Why wet wins for deburr dust and aluminum</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-band-inner">
          <Reveal>
            <div className="eyebrow">Next step</div>
            <h2 className="section-title">Send the part. Get the process.</h2>
            <p className="section-copy">
              Name and email are enough. We reply within 24 hours with a series recommendation
              and a factory-direct price. Typical lead time is 30–40 days.
            </p>
            <div className="btn-group">
              <Link to="/contact#quote" className="btn btn-primary">
                Get a quote
              </Link>
              <a className="btn btn-ghost" href={whatsappLink} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
