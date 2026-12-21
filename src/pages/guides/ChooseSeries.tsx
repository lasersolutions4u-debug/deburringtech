import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../../components/Breadcrumbs'
import { PageMeta } from '../../components/PageMeta'
import { Updated } from '../../components/Updated'
import { seriesList } from '../../data/products'

export function ChooseSeries() {
  return (
    <>
      <PageMeta
        title="How to Choose a Deburring Machine Series"
        description="EUCHIO series picker: BB, BBP/BBW, BBR, BRB, BRP, HBB, and R — match station order to burr size, material, and finish."
        path="/guides/choose-series"
        type="article"
      />

      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Guides' },
              { label: 'Choose a series' },
            ]}
          />
          <div className="eyebrow">Buyer's guide</div>
          <h1>How to choose a metal deburring machine series</h1>
          <p>
            Station letters are the product: B = abrasive belt, R = edge-rounding brushes,
            P/W = drawing or polishing brush, H = hammer disk for slag knock-off. Match order to
            burr size and surface demand — not to a single “best” model.
          </p>
          <Updated date="2026-03-26" />
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <h2>Decision steps</h2>
          <ol>
            <li>
              <strong>Measure the burr and slag.</strong> Tall slag or flame residue points to
              hammer-disk (H) first. Fine laser burrs often start with belts. See{' '}
              <Link to="/guides/laser-plasma-cut-parts">laser and plasma cut parts</Link>.
            </li>
            <li>
              <strong>Name the finish.</strong> “No sharp edges” can be belt-only. Cosmetic stainless
              grain or polish needs P/W. Radius targets near R ≤ 1 mm need R stations.
            </li>
            <li>
              <strong>List materials.</strong> Ferrous-only shops can use magnetic tables; mixed
              metals usually need vacuum. See{' '}
              <Link to="/guides/magnetic-vs-vacuum">magnetic vs vacuum</Link>.
            </li>
            <li>
              <strong>Plan dust.</strong> Prefer wet collection for deburr dust and aluminum. See{' '}
              <Link to="/guides/wet-vs-dry-dust">wet vs dry dust</Link>.
            </li>
            <li>
              <strong>Pick width.</strong> Standard EUCHIO widths: 800 / 1000 / 1300 / 1600 mm for
              typical series.
            </li>
          </ol>

          <h2>Series at a glance</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Series</th>
                  <th>Process</th>
                  <th>Best when</th>
                </tr>
              </thead>
              <tbody>
                {seriesList.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <Link to={`/products/${s.id}`}>{s.code}</Link>
                    </td>
                    <td>{s.process}</td>
                    <td>{s.bestFor[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>BRB vs BBR in one line</h2>
          <p>
            <strong>BRB</strong> (belt → round → belt) favors smaller burrs and high surface demand
            (stainless, Al, Cu). <strong>BBR</strong> (belt → belt → round) favors larger burrs on
            carbon steel laser blanking; light brush marks may remain on the face.
          </p>

          <div className="btn-group" style={{ marginTop: '1.75rem' }}>
            <Link to="/contact#quote" className="btn btn-primary">
              Get a quote
            </Link>
            <Link to="/products" className="btn btn-ghost">
              Browse all series
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
