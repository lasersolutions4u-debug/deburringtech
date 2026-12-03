import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'
import { gritGuide, platforms, seriesList } from '../data/products'

export function Products() {
  return (
    <>
      <PageMeta
        title="Deburring Machine Series — BB, BBR, BRB, HBB"
        description="EUCHIO metal deburring machine series: BB, BBP/BBW, BBR, BRB, BRP, HBB and rotary brush systems for laser-cut sheet metal."
        path="/products"
      />
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Products</div>
          <h1>Deburring machine series</h1>
          <p>
            Station letters tell the story: B = abrasive belt, R = rotary edge brushes,
            P / W = drawing or polishing brush, H = hammer disk for slag knock-off.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid">
            {seriesList.map((s, i) => (
              <Reveal key={s.id} delay={i * 50}>
                <ProductCard series={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container two-col">
          {platforms.map((p) => (
            <div className="panel" key={p.id}>
              <h3>{p.title}</h3>
              <ul className="feature-list">
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Compare</div>
            <h2>BRB vs BBR — which station order?</h2>
            <p>
              B = abrasive belt, R = edge-rounding brushes. Order changes who wins on burr size
              versus surface demand.
            </p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Criteria</th>
                  <th>BRB (Belt → Round → Belt)</th>
                  <th>BBR (Belt → Belt → Round)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Best for</td>
                  <td>Smaller burrs, high surface demand</td>
                  <td>Larger burrs on carbon steel laser blanking</td>
                </tr>
                <tr>
                  <td>Typical materials</td>
                  <td>Stainless, aluminum, copper; precision / semiconductor</td>
                  <td>Carbon steel laser blanks</td>
                </tr>
                <tr>
                  <td>Face finish</td>
                  <td>Second belt cleans after rounding</td>
                  <td>Light brush marks may remain on the face</td>
                </tr>
                <tr>
                  <td>Edge radius</td>
                  <td>Strong — brush mid-process</td>
                  <td>Strong — brush last</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Abrasives</div>
            <h2>Grit pairing guide</h2>
            <p>Coarser first for stock removal; finer second for finish. We ship silicon carbide as standard.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Job</th>
                  <th>Typical grit pair</th>
                </tr>
              </thead>
              <tbody>
                {gritGuide.map((row) => (
                  <tr key={row.case}>
                    <td>{row.case}</td>
                    <td>{row.grit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
