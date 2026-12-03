import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { Updated } from '../components/Updated'
import { site } from '../data/site'

export function Terms() {
  return (
    <>
      <PageMeta
        title="Terms of Use"
        description={`Website terms for ${site.brand} DeburringTech product information and inquiries.`}
        path="/terms"
        type="article"
      />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Terms' }]} />
          <div className="eyebrow">Legal</div>
          <h1>Terms of use</h1>
          <Updated date="2026-03-26" />
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <p>
            By using {site.domain}, you agree to these terms. Product descriptions, specifications,
            and images are for general information. Final configuration, capacity, and commercial
            terms are confirmed only in a written quotation or contract.
          </p>
          <h2>No warranty on website content</h2>
          <p>
            We aim for accuracy but may update series, options, and specs without notice. Do not
            rely solely on the website for safety-critical or purchasing decisions without written
            confirmation from sales.
          </p>
          <h2>Inquiries</h2>
          <p>
            Submitting a form or opening a WhatsApp / email draft does not create a binding order.
            Quotes are subject to availability, export rules, and agreed Incoterms.
          </p>
          <h2>Contact</h2>
          <p>
            Questions: <a href={`mailto:${site.email}`}>{site.email}</a> · {site.address}
          </p>
        </div>
      </section>
    </>
  )
}
