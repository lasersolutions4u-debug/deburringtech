import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { Updated } from '../components/Updated'
import { site } from '../data/site'

export function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description={`How ${site.brand} DeburringTech handles inquiry and contact data.`}
        path="/privacy"
        type="article"
      />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Privacy' }]} />
          <div className="eyebrow">Legal</div>
          <h1>Privacy policy</h1>
          <Updated date="2026-03-26" />
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <p>
            This site is operated by {site.brand} ({site.productLine}), based in {site.address}. We
            collect information you submit when you request a quote or contact sales — typically
            name, company, email, and message details about your parts or process.
          </p>
          <h2>How we use information</h2>
          <ul>
            <li>Respond to inquiries and provide machine recommendations</li>
            <li>Prepare quotations and technical follow-up</li>
            <li>Improve our product pages and documentation</li>
          </ul>
          <h2>Sharing</h2>
          <p>
            We do not sell personal information. We may use standard email and messaging tools
            (including WhatsApp when you choose that channel) to reply to you.
          </p>
          <h2>Retention</h2>
          <p>
            Inquiry records are kept as long as needed for sales follow-up and legitimate business
            records, then deleted or archived according to internal practice.
          </p>
          <h2>Contact</h2>
          <p>
            Privacy questions: <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  )
}
