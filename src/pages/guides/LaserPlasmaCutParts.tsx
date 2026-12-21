import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../../components/Breadcrumbs'
import { PageMeta } from '../../components/PageMeta'
import { Updated } from '../../components/Updated'

export function LaserPlasmaCutParts() {
  return (
    <>
      <PageMeta
        title="Deburring Laser and Plasma Cut Parts"
        description="How EUCHIO deburrs laser-cut burrs and oxide versus plasma or flame-cut slag: belt, brush, and hammer-disk stations, widths 800–1600 mm."
        path="/guides/laser-plasma-cut-parts"
        type="article"
      />

      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Guides', path: '/guides/choose-series' },
              { label: 'Laser and plasma cut parts' },
            ]}
          />
          <div className="eyebrow">Buyer's guide</div>
          <h1>Deburring laser-cut and plasma-cut parts</h1>
          <p>
            The cutting process decides the first station. Laser-cut sheet usually needs
            belts for burrs and oxide, and often a brush for the edge. Plasma and flame-cut
            plate with bottom slag needs a hammer disk before those belts.
          </p>
          <Updated date="2026-12-14" />
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <h2>Quick answer</h2>
          <p>
            Deburr <strong>laser-cut parts</strong> with abrasive belts. Add a rotary brush
            when the edge needs a radius, typically R ≤ 1 mm. Use a drawing or polishing
            brush when stainless has to show a grain. Do not start with a hammer disk if
            the only problem is a light laser burr.
          </p>
          <p>
            Deburr <strong>plasma-cut and flame-cut parts</strong> only after the bottom
            slag is off. A hammer-disk station breaks that dross free; belts then clean
            the face. Belts alone clog and burn when thick slag is still attached.
          </p>

          <h2>Laser-cut burrs and oxide</h2>
          <p>
            Laser cutting leaves a sharp edge, a small burr, and often an oxide line.
            On carbon steel blanks with a taller burr, two belts before the brush (BBR)
            clear the edge and then round it. When the burr is smaller and the face
            finish matters — stainless, aluminum, copper — a brush between belts (BRB)
            rounds the edge and the second belt cleans the face afterward.
          </p>
          <p>
            A dual-belt machine (BB) is enough when the requirement is “no sharp edges”
            and a full radius is not on the print. Stainless cabinets and panels that
            need a uniform grain add a drawing or polishing brush (BBP / BBW) after the
            belts. Brush-only rounding (R) fits a shop that already clears burrs on
            another line.
          </p>

          <h2>Plasma and flame-cut slag</h2>
          <p>
            Plasma and flame cutting leave heavier dross, especially on the bottom face.
            The same is true of hybrid cuts: laser pierce, then flame. That slag is a
            knock-off job, not a belt job. The HBB series puts a hammer disk first, then
            abrasive belts. It replaces the hand hammer many plate shops still use
            before finishing.
          </p>
          <p>
            HBB is the wrong machine for clean laser-only work. If a plasma part has
            only a light edge and no bottom dross, treat it like a laser part and start
            with belts. If slag is still on the plate, start with the hammer disk.
          </p>

          <h2>Which series</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>What you cut</th>
                  <th>What is left on the part</th>
                  <th>Start with</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Laser</td>
                  <td>Light burr and oxide, no radius spec</td>
                  <td>
                    <Link to="/products/bb">BB</Link>
                  </td>
                </tr>
                <tr>
                  <td>Laser, carbon steel</td>
                  <td>Taller burr, then an edge radius</td>
                  <td>
                    <Link to="/products/bbr">BBR</Link>
                  </td>
                </tr>
                <tr>
                  <td>Laser, stainless or non-ferrous</td>
                  <td>Smaller burr, face finish after rounding</td>
                  <td>
                    <Link to="/products/brb">BRB</Link>
                  </td>
                </tr>
                <tr>
                  <td>Laser, stainless cosmetics</td>
                  <td>Grain or polish on the face</td>
                  <td>
                    <Link to="/products/bbp">BBP / BBW</Link>
                  </td>
                </tr>
                <tr>
                  <td>Plasma or flame</td>
                  <td>Bottom slag or thick dross</td>
                  <td>
                    <Link to="/products/hbb">HBB</Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Working widths are 800, 1000, 1300, and 1600 mm. The rotary brush station
            (R) is built at 1000 and 1300 mm. Solid plate down to about 50 × 50 mm, and
            thickness about 0.8–80 mm, is the range these platforms are built for.
            Ferrous-only lines can use a magnetic table; mixed materials need vacuum.
          </p>

          <h2>What to send for a quote</h2>
          <ul>
            <li>Cutting process: laser, plasma, flame, or a hybrid</li>
            <li>Material and thickness</li>
            <li>A photo of the burr or the slag, top and bottom</li>
            <li>Whether the edge needs a radius, or the face needs a grain</li>
            <li>The width of the largest sheet or plate</li>
          </ul>
          <p>
            Station order is the whole decision. The{' '}
            <Link to="/guides/choose-series">series picker</Link> walks the same choice
            from burr size, finish, and material.
          </p>

          <div className="btn-group" style={{ marginTop: '1.75rem' }}>
            <Link to="/contact#quote" className="btn btn-primary">
              Get a quote
            </Link>
            <Link to="/guides/choose-series" className="btn btn-ghost">
              Choose a series
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
