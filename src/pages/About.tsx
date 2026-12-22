import { Link } from 'react-router-dom'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'

const plantShots = [
  {
    src: '/factory/inspect-20261209-exterior.jpg',
    caption: 'New workshop entrance, December 2026',
    alt: 'EUCHIO deburring workshop entrance in Zhangqiu, Jinan, with opening flower baskets',
  },
  {
    src: '/factory/plant-deburring-sign.jpg',
    caption: 'Deburring Machine hall',
    alt: 'EUCHIO workshop facade marked Deburring Machine',
  },
  {
    src: '/factory/plant-move-in.jpg',
    caption: 'Opening flowers after the workshop move',
    alt: 'Deburring machines and opening flowers inside the new EUCHIO workshop',
  },
  {
    src: '/factory/inspect-20261209-hall.jpg',
    caption: 'Production hall, crane, and dust collection',
    alt: 'EUCHIO workshop interior with overhead crane and dust-collection ducting',
  },
  {
    src: '/factory/plant-assembly.jpg',
    caption: 'Assembly floor',
    alt: 'Several EUCHIO deburring machines on the Zhangqiu assembly floor',
  },
  {
    src: '/factory/plant-line.jpg',
    caption: 'Machines in build',
    alt: 'EUCHIO deburring machines lined up during assembly in the Jinan workshop',
  },
]

const inspectionShots = [
  {
    src: '/factory/inspect-20261209-front.jpg',
    caption: 'Deburring line on the floor',
    alt: 'EUCHIO deburring machine on the workshop floor',
  },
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

const officeShots = [
  {
    src: '/factory/office-building.jpg',
    caption: 'EUCHIO office building in Jinan',
    alt: 'EUCHIO office building in Jinan with the company name on the facade',
  },
  {
    src: '/factory/office.jpg',
    caption: 'Sales and engineering office',
    alt: 'EUCHIO office workstations in Jinan',
  },
  {
    src: '/factory/office-desks.jpg',
    caption: 'Design desks',
    alt: 'EUCHIO engineers working at design workstations',
  },
]

const shippingShots = [
  {
    src: '/factory/ship-lift.jpg',
    caption: 'Crane lift on the workshop floor',
    alt: 'Wrapped EUCHIO deburring machine lifted by the workshop crane before export',
  },
  {
    src: '/factory/ship-wrap.jpg',
    caption: 'Wrapped for export, 1600BBR',
    alt: 'EUCHIO 1600BBR deburring machine wrapped and labeled for export',
  },
  {
    src: '/factory/ship-crate.jpg',
    caption: 'Export crate, model 1600BBR',
    alt: 'Wooden export crate labeled METAL DEBURRING MACHINE MODEL 1600BBR',
  },
  {
    src: '/factory/ship-load.jpg',
    caption: 'Loaded for dispatch',
    alt: 'Wrapped EUCHIO deburring machine loaded beside an open shipping container',
  },
  {
    src: '/factory/ship-lash.jpg',
    caption: 'Lashed in the container',
    alt: 'EUCHIO deburring machines and spare rolls lashed inside a shipping container',
  },
]

function Gallery({ shots }: { shots: { src: string; caption: string; alt: string }[] }) {
  return (
    <div className="gallery">
      {shots.map((shot) => (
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
  )
}

export function About() {
  return (
    <>
      <PageMeta
        title="About EUCHIO — Deburring Machine Manufacturer"
        description="Jinan Euchio Machinery Co., Ltd. builds metal deburring machines in Zhangqiu, Jinan. Machines are assembled, inspected, and packed for export on the factory floor."
        path="/about"
        image="/factory/inspect-20261209-exterior.jpg"
      />
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">About · Jinan factory</div>
          <h1>The factory that builds the machines</h1>
          <p>
            EUCHIO is the sheet-metal equipment brand of Jinan Euchio Machinery Co., Ltd.
            DeburringTech is the deburring line built in our Zhangqiu workshop.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <h2>Jinan Euchio Machinery Co., Ltd.</h2>
          <p>
            We manufacture metal deburring, edge-rounding, and surface-finishing machines
            in Zhangqiu District, Jinan, Shandong. Belt, brush, and hammer-disk lines are
            assembled on our own floor, inspected before the crate is closed, and packed
            here for export.
          </p>
          <p>
            Each machine is an order: working width, station order, and hold-down follow
            the parts you run. Standard widths are 800, 1000, 1300, and 1600 mm. Plate
            thickness on these platforms is about 0.8–80 mm. Tables are magnetic for
            ferrous plate, or vacuum when the mix includes stainless, aluminum, or copper.
          </p>
          <p>
            Station letters are the product line. B is an abrasive belt, R is a rotary
            brush for edge rounding, P or W is a drawing or polishing brush, and H is a
            hammer disk that knocks flame-cut or plasma slag off the bottom face before
            the belts. A laser shop with light burrs does not get the same machine as a
            flame-cut plate line.
          </p>
          <p>
            Quotations name the configuration against your cutting process, material,
            thickness, and a photo of the burr or slag. After install, parameter questions
            can be handled against the HMI from Jinan. Start from the{' '}
            <Link to="/products">series list</Link> or the{' '}
            <Link to="/guides/laser-plasma-cut-parts">laser and plasma cutting guide</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Workshop</div>
            <h2>Zhangqiu plant</h2>
            <p>
              The new hall, the Deburring Machine facade, opening flowers after the move,
              the crane, and machines on the assembly floor.
            </p>
          </div>
          <Gallery shots={plantShots} />
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Inspection</div>
            <h2>Checked on our floor</h2>
            <p>
              Outfeed, infeed, edge-rounding brushes, and abrasive belt stations — photographed
              during factory inspection before shipment.
            </p>
          </div>
          <Gallery shots={inspectionShots} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Office</div>
            <h2>Engineering and order support</h2>
            <p>
              Drawings, configuration, and after-sales questions are handled from the Jinan
              office that sits with the factory team.
            </p>
          </div>
          <Gallery shots={officeShots} />
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Export · December 2026</div>
            <h2>Packed and shipped from this workshop</h2>
            <p>
              Recent dispatch photos: crane lift, wrap, 1600BBR export crate, loading, and
              container lashing.
            </p>
          </div>
          <Gallery shots={shippingShots} />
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
            <h3>Factory</h3>
            <ul className="feature-list">
              <li>Jinan Euchio Machinery Co., Ltd.</li>
              <li>Zhangqiu District, Jinan, Shandong, China</li>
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
