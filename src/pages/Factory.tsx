import { OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'

const factoryShots = [
  {
    src: '/factory/IMG_20261017_102212.jpg',
    caption: 'Assembly floor',
  },
  {
    src: '/factory/IMG_20261017_114825.jpg',
    caption: 'Machine build',
  },
  {
    src: '/factory/IMG_20261017_114839.jpg',
    caption: 'Station integration',
  },
  {
    src: '/factory/IMG_20261017_114943.jpg',
    caption: 'Quality check',
  },
  {
    src: '/factory/IMG_20261017_115040.jpg',
    caption: 'Production bay',
  },
  {
    src: '/factory/IMG_20261017_115127.jpg',
    caption: 'Ready for dispatch',
  },
]

export function Factory() {
  return (
    <>
      <PageMeta
        title="EUCHIO Factory — Jinan, Shandong"
        description="EUCHIO production in Jinan, Shandong — order-specific builds with export documentation."
        path="/factory"
      />
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Factory</div>
          <h1>Jinan production</h1>
          <p>
            Order-specific builds with inspection records, electrical drawings, and
            installation packs — so overseas teams can install without guessing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery">
            {factoryShots.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.caption} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container two-col">
          <div className="panel">
            <h3>With every machine</h3>
            <ul className="feature-list">
              <li>Order-specific drawings</li>
              <li>Operator manual</li>
              <li>Electrical schematics</li>
              <li>Installation drawings</li>
              <li>Factory inspection record</li>
            </ul>
          </div>
          <div className="panel">
            <h3>Location</h3>
            <ul className="feature-list">
              <li>Jinan, Shandong, China</li>
              <li>Export packaging for sea freight</li>
              <li>Spare kits available with shipment</li>
              <li>Remote HMI / parameter support</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
