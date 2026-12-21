import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { Updated } from '../components/Updated'
import { site } from '../data/site'

export function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy for DeburringTech Inquiries"
        description={`How ${site.brand} DeburringTech handles inquiry and contact data.`}
        path="/privacy"
        type="article"
      />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Privacy' }]} />
          <div className="eyebrow">Legal</div>
          <h1>Privacy policy</h1>
          <Updated date="2026-12-19" />
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <p>
            This site is operated by {site.brand} ({site.productLine}), based in {site.address}. We
            collect information you submit when you request a quote or contact sales. There is no
            customer account and no checkout on this website.
          </p>
          <h2>What the quote form collects</h2>
          <p>
            The form asks for your name, email, and optional company, material, thickness, finish
            needed, and a message about the parts. If you open the form from a product page, the
            series code is included with the inquiry. A hidden field on that form exists only to catch
            automated spam. Submissions that fill it are discarded. The form does not ask for
            payment card numbers.
          </p>
          <h2>How we use it</h2>
          <p>
            We use what you send to reply, recommend a series, and prepare a quotation. We do not
            sell personal information. If you email {site.email} or message us on WhatsApp, that
            conversation stays on the channel you opened.
          </p>
          <h2>Who receives a form submission</h2>
          <p>
            The contact form is delivered to our sales inbox by Web3Forms. That service sees the
            fields you submit so it can pass the message to us. We do not give those details to
            other machinery sellers.
          </p>
          <h2>Advertising and analytics</h2>
          <p>
            Pages load Google Analytics and a Google Ads tag. Analytics records page views, scrolls,
            outbound clicks, and form interactions so we can see which pages people open. When a form submission
            succeeds, the browser reports a lead to Analytics and a conversion to Google Ads. The
            Ads tag also receives the email address on that form, so the ad click can be matched.
            We do not send the message text. These tags may store a cookie. You can block them in
            your browser; the form still works.
          </p>
          <h2>How long we keep inquiries</h2>
          <p>
            We keep inquiry records for sales follow-up and ordinary business files, then delete or
            archive them. A quoted project can stay open while drawings and export paperwork are
            still in use, so we do not publish a fixed number of months.
          </p>
          <h2>Asking us about your data</h2>
          <p>
            To ask what we hold from an inquiry, or to ask us to delete it, email{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a> from the address you used. We will
            answer that request by email.
          </p>
        </div>
      </section>
    </>
  )
}
