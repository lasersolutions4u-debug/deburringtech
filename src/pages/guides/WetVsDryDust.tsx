import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../../components/Breadcrumbs'
import { PageMeta } from '../../components/PageMeta'
import { Updated } from '../../components/Updated'

export function WetVsDryDust() {
  return (
    <>
      <PageMeta
        title="Wet vs Dry Dust Collection for Deburring"
        description="Why wet dust collectors beat dry cartridge filters for metal deburring dust — clogging, cleaning, and aluminum explosion safety."
        path="/guides/wet-vs-dry-dust"
        type="article"
      />

      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Guides', path: '/guides/choose-series' },
              { label: 'Wet vs dry dust' },
            ]}
          />
          <div className="eyebrow">Buyer's guide</div>
          <h1>Wet vs dry dust collection for metal deburring</h1>
          <p>
            Deburring dust is coarser and stickier than laser cutting fume. That changes which
            collector stays online — and what is safe for aluminum.
          </p>
          <Updated date="2026-03-26" />
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <h2>Quick answer</h2>
          <p>
            Prefer a <strong>wet dust collector</strong> for EUCHIO-style belt and brush deburring.
            Dry cartridge filters clog quickly on coarse abrasive dust. For aluminum, wet collection
            is strongly preferred for explosion-safe practice.
          </p>

          <h2>Wet vs dry comparison</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Criteria</th>
                  <th>Wet collector</th>
                  <th>Dry cartridge</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dust type fit</td>
                  <td>Coarse abrasive / deburring dust</td>
                  <td>Finer fume (e.g. laser) — not ideal for deburr dust</td>
                </tr>
                <tr>
                  <td>Clogging</td>
                  <td>Rinses clean; stays productive</td>
                  <td>Cartridges load and pressure-drop fast</td>
                </tr>
                <tr>
                  <td>Aluminum safety</td>
                  <td>Preferred for explosion-safe wet capture</td>
                  <td>Higher risk profile for Al dust clouds</td>
                </tr>
                <tr>
                  <td>Typical power example</td>
                  <td>~7.5 kW class units common with our lines</td>
                  <td>Varies; filter media cost adds up</td>
                </tr>
                <tr>
                  <td>Maintenance</td>
                  <td>Slurry / water management</td>
                  <td>Frequent cartridge changes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Why deburring dust differs from laser fume</h2>
          <p>
            Laser fume is fine particulate that dry filters are designed around. Deburring throws
            larger abrasive and metal particles that cake cartridge media. Shops that reuse a laser
            dry collector on a deburr line often see rising differential pressure and downtime.
          </p>

          <h2>When dry might still appear</h2>
          <ul>
            <li>Very light duty or temporary setups (not recommended as the long-term standard)</li>
            <li>Facilities already committed to a dry central system — still review Al and clogging risk</li>
          </ul>

          <h2>EUCHIO recommendation</h2>
          <p>
            Spec wet collection with the machine, especially if aluminum or high duty cycles are in
            scope. Pair dust extraction with the correct table (magnetic or vacuum) so chips and
            fines leave the work zone predictably.
          </p>

          <div className="btn-group" style={{ marginTop: '1.75rem' }}>
            <Link to="/contact" className="btn btn-primary">
              Get a dust + machine quote
            </Link>
            <Link to="/guides/magnetic-vs-vacuum" className="btn btn-ghost">
              Magnetic vs vacuum tables
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
