import { useState } from 'react'
import type { FormEvent } from 'react'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { faqs } from '../data/faq'
import { faqPageSchema } from '../data/schema'
import { mailtoLink, site, whatsappLink } from '../data/site'

const faqSchema = faqPageSchema()

export function Contact() {
  const [sentHint, setSentHint] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '')
    const company = String(data.get('company') || '')
    const email = String(data.get('email') || '')
    const series = String(data.get('series') || '')
    const material = String(data.get('material') || '')
    const message = String(data.get('message') || '')

    const subject = encodeURIComponent(`Deburring machine inquiry — ${company || name || 'website'}`)
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Series interest: ${series}`,
        `Material / process: ${material}`,
        '',
        message,
      ].join('\n'),
    )

    setSentHint(true)
    window.location.href = `${mailtoLink}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <PageMeta
        title="Contact & Quote — Metal Deburring Machines"
        description="Request a quote for EUCHIO metal deburring machines. Email sales@deburringtech.com or WhatsApp +86 186 1558 4502."
        path="/contact"
      />
      <JsonLd id="faq" data={faqSchema} />
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Contact</div>
          <h1>Quote & FAQ</h1>
          <p>
            Email or WhatsApp with part photos and the finish you need. We reply from
            Jinan with a series and configuration recommendation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            <div className="eyebrow">Direct</div>
            <h2>Sales desk</h2>
            <dl className="contact-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={mailtoLink}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={whatsappLink} target="_blank" rel="noreferrer">
                    {site.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{site.address}</dd>
              </div>
            </dl>
            <a className="btn btn-primary" href={whatsappLink} target="_blank" rel="noreferrer">
              Open WhatsApp
            </a>
          </div>

          <form className="form" onSubmit={onSubmit}>
            <div className="eyebrow">Inquiry</div>
            <h2 style={{ fontSize: '1.8rem', textTransform: 'uppercase' }}>Tell us about the part</h2>
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              Company
              <input name="company" placeholder="Company name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required placeholder="you@company.com" />
            </label>
            <label>
              Series interest
              <select name="series" defaultValue="">
                <option value="" disabled>
                  Select…
                </option>
                <option>BB</option>
                <option>BBP / BBW</option>
                <option>BBR</option>
                <option>BRB</option>
                <option>BRP</option>
                <option>HBB</option>
                <option>Not sure — need recommendation</option>
              </select>
            </label>
            <label>
              Material / cutting process
              <input name="material" placeholder="e.g. stainless laser cut, 2 mm" />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} placeholder="Burr size, target finish, width needed…" />
            </label>
            <button className="btn btn-primary" type="submit">
              Open email draft
            </button>
            {sentHint ? (
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                Your mail app should open with a pre-filled message. If nothing opens, write us
                at {site.email}.
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">FAQ</div>
            <h2>Quick answers</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
