import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { Updated } from '../components/Updated'
import { site } from '../data/site'

export function Terms() {
  return (
    <>
      <PageMeta
        title="Terms of Use for DeburringTech Inquiries"
        description={`Website terms for ${site.brand} DeburringTech product information and inquiries.`}
        path="/terms"
        type="article"
      />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Terms' }]} />
          <div className="eyebrow">Legal</div>
          <h1>Terms of use</h1>
          <Updated date="2026-12-14" />
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <p>
            By using {site.domain}, you agree to these terms. Product descriptions, specifications,
            and images are for general information. Final configuration, capacity, price, and
            commercial terms are confirmed only in a written quotation or contract.
          </p>
          <h2>Specifications on the site</h2>
          <p>
            Working widths, thickness ranges, station letters, and photos describe the product
            family. Power, weight, and options change with the width and the stations you order. A
            page, a guide, or a model photo is not the specification of the machine you will
            receive. We may update a series or an option without changing older quotations already
            sent to you.
          </p>
          <h2>Inquiries are not orders</h2>
          <p>
            Submitting the quote form, or opening an email or WhatsApp message, does not create a
            binding order. A quote is an offer we can revise. It depends on the configuration you
            confirm, export rules, and the Incoterms named in that quote.
          </p>
          <h2>Photos and text</h2>
          <p>
            Photographs, diagrams, and wording on this site belong to {site.brand}. You may share a
            link to a page. Do not copy the catalog, machine photos, or guides onto another site and
            present them as your own product information.
          </p>
          <h2>Safety and use</h2>
          <p>
            These machines grind metal and throw dust and slag. Installation, guarding, and dust
            collection have to match the materials you run. Follow the manual shipped with the
            machine. This website is not a substitute for that manual, or for written confirmation
            from sales, when a decision is about safety or a purchase.
          </p>
          <h2>Limits</h2>
          <p>
            Where the law allows, {site.brand} is not liable for a purchasing or safety decision
            made from the website alone, or for losses that come from the site being unavailable or
            a page being out of date. Nothing here limits liability that the law does not allow us
            to limit. These terms are website terms. They are not the sales contract for a machine.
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
