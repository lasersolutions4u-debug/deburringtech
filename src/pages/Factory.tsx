import { Link } from 'react-router-dom'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'

const workshopShots = [
  {
    src: '/factory/inspect-20261209-exterior.jpg',
    caption: 'Workshop entrance',
    alt: 'EUCHIO deburring workshop exterior in Jinan',
  },
  {
    src: '/factory/inspect-20261209-hall.jpg',
    caption: 'Production hall, crane, and dust collection',
    alt: 'EUCHIO workshop interior with overhead crane and dust-collection ducting',
  },
  {
    src: '/factory/inspect-20261209-front.jpg',
    caption: 'Deburring line on the floor',
    alt: 'EUCHIO deburring machine on the workshop floor',
  },
]

const inspectionShots = [
  {
    src: '/factory/inspect-20261209-side.jpg',
    caption: 'Outfeed conveyor',
    alt: 'Outfeed conveyor of an EUCHIO deburring machine',
  },
  {
    src: '/factory/inspect-20261209-infeed.jpg',
    caption: 'Infeed and conveyor drive',
    alt: 'Infeed side and conveyor drive of an EUCHIO deburring machine',
  },
  {
    src: '/factory/inspect-20261209-brushes.jpg',
    caption: 'Edge-rounding brushes',
    alt: 'Abrasive brush rollers inside an EUCHIO deburring machine',
  },
  {
    src: '/factory/inspect-20261209-belts.jpg',
    caption: 'Abrasive belt stations',
    alt: 'Abrasive belt heads with thickness dials inside an EUCHIO deburring machine',
  },
]

export function Factory() {
  return (
    <>
      <PageMeta
        title="Deburring Machine Manufacturer — Factory"
        description="EUCHIO manufactures deburring machines in Jinan: belt, brush, and hammer-disk lines, widths 800–1600 mm, built to order and inspected before export."
        path="/factory"
      />
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Factory · Jinan</div>
          <h1>Deburring machine manufacturer</h1>
          <p>
            EUCHIO builds the machines in Jinan, Shandong. Belt, brush, and hammer-disk
            lines are assembled here, inspected on the floor, and packed for export.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <h2>Built to the part, not a stock configuration</h2>
          <p>
            Each machine is an order: working width, station order, and hold-down are set
            from the parts you run. Standard widths are 800, 1000, 1300, and 1600 mm.
            Plate thickness on these platforms is about 0.8–80 mm. Tables are magnetic
            for ferrous plate, or vacuum when the mix includes stainless, aluminum, or copper.
          </p>
          <p>
            Station letters are the product line. B is an abrasive belt, R is a rotary
            brush for edge rounding, P or W is a drawing or polishing brush, and H is a
            hammer disk that knocks flame-cut or plasma slag off the bottom face before
            the belts. A laser shop with light burrs does not get the same machine as a
            flame-cut plate line.
          </p>
          <p>
            The workshop photos on this page are the building and a machine on the floor:
            the hall, the crane, dust-collection ducting, the outfeed, the infeed, the
            belt heads, and the edge-rounding brushes. Inspection happens here before
            the crate is closed.
          </p>
          <h2>What ships with the machine</h2>
          <p>
            Export packing is for sea freight. The shipment includes order drawings, an
            operator manual, electrical schematics, installation drawings, and the factory
            inspection record. Spare kits can go in the same shipment. After install,
            parameter questions can be handled against the HMI from Jinan.
          </p>
          <p>
            To specify a machine, send the cutting process, material, thickness, and a
            photo of the burr or slag. Sales replies with a series and a width. Start
            from the <Link to="/products">series list</Link> or the{' '}
            <Link to="/guides/laser-plasma-cut-parts">laser and plasma cutting guide</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Workshop</div>
            <h2>The building</h2>
            <p>
              The entrance, the hall with its crane and dust collection, and a
              deburring line on the floor.
            </p>
          </div>
          <div className="gallery">
            {workshopShots.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage
                  src={shot.src}
                  alt={shot.alt}
                  sizes={imageSizes.gallery}
                  style={shot.src.endsWith('exterior.jpg') ? { objectPosition: 'center 72%' } : undefined}
                />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">The line</div>
            <h2>On the machine</h2>
            <p>
              Outfeed, then infeed. Inside the cabinet: edge-rounding brushes, then
              the abrasive belt heads.
            </p>
          </div>
          <div className="gallery">
            {inspectionShots.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.alt} sizes={imageSizes.gallery} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <Link to="/products" className="btn btn-ghost">
              All series
            </Link>
            <Link to="/contact#quote" className="btn btn-primary">
              Get a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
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
