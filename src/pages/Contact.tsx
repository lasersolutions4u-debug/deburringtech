import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { JsonLd } from '../components/JsonLd'
import { imageSizes, OptimizedImage } from '../components/OptimizedImage'
import { PageMeta } from '../components/PageMeta'
import { beforeAfter, brandComponents } from '../data/advantages'
import { faqs } from '../data/faq'
import { seriesCards } from '../data/productList'
import { faqPageSchema } from '../data/schema'
import { reportContactConversion, reportQuoteFormStart } from '../lib/ads'
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from '../lib/forms'
import { mailtoLink, phoneLink, site, whatsappLink } from '../data/site'

const proofShots = [
  {
    src: '/factory/inspect-20261209-front.jpg',
    caption: 'Factory inspection, 9 Dec 2026',
    alt: 'EUCHIO deburring machine on the factory floor during inspection',
  },
  {
    src: '/factory/inspect-20261209-side.jpg',
    caption: 'Outfeed conveyor',
    alt: 'Outfeed conveyor of an EUCHIO deburring machine',
  },
  {
    src: '/factory/inspect-20261209-brushes.jpg',
    caption: 'Edge-rounding brushes',
    alt: 'Abrasive brush rollers inside an EUCHIO deburring machine',
  },
]

const quoteFacts = [
  'Quote reply within 24 hours',
  'Typical lead time 30–40 days',
  '12-month machine warranty, wear parts excluded',
  'US voltage available',
  'Factory-direct pricing',
  'FOB, CIF, or DDP door to door',
]

const faqSchema = faqPageSchema()

type FieldErrors = Partial<Record<'name' | 'email', string>>

export function Contact() {
  const [params] = useSearchParams()
  const series = (params.get('series') || '').trim().slice(0, 40)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [formStarted, setFormStarted] = useState(false)

  function onFormStart() {
    if (formStarted) return
    setFormStarted(true)
    reportQuoteFormStart()
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const name = String(data.get('name') || '').trim()
    const company = String(data.get('company') || '').trim()
    const email = String(data.get('email') || '').trim()
    const material = String(data.get('material') || '').trim()
    const thickness = String(data.get('thickness') || '').trim()
    const finish = String(data.get('finish') || '').trim()
    const message = String(data.get('message') || '').trim()
    const website = String(data.get('website') || '').trim()

    const nextErrors: FieldErrors = {}
    if (name.length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Please enter a valid email.'

    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length) {
      setStatus('idle')
      return
    }

    if (website) {
      setStatus('sent')
      form.reset()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Deburring inquiry — ${company || name}`,
          from_name: name,
          name,
          company: company || '—',
          email,
          replyto: email,
          material: material || 'Not sure',
          thickness: thickness || 'Not sure',
          finish: finish || 'Not sure — please recommend',
          series: series || '—',
          message: message || '—',
        }),
      })

      const payload = (await res.json().catch(() => ({}))) as {
        success?: boolean
        message?: string
      }

      if (!res.ok || payload.success !== true) {
        setFormError(
          payload.message || `Could not send. Please email ${site.email} or use WhatsApp.`,
        )
        setStatus('error')
        return
      }

      reportContactConversion(email)
      setStatus('sent')
      form.reset()
      setErrors({})
    } catch {
      setFormError(`Network error. Please email ${site.email} or use WhatsApp.`)
      setStatus('error')
    }
  }

  return (
    <>
      <PageMeta
        title="Get a Deburring Machine Quote"
        description="Request a quote for a sheet metal deburring machine. Reply within 24 hours. Lead time 30–40 days. US voltage, FOB, CIF, or DDP."
        path="/contact"
      />
      <JsonLd id="faq" data={faqSchema} />

      <section className="contact-hero" id="quote">
        <div className="container">
          <div className="contact-hero-lead">
            <div className="eyebrow">EUCHIO · Factory-direct quote</div>
            <h1>Get a quote for laser-cut sheet deburring</h1>
            <p>
              Send the material and thickness. We reply within 24 hours with a machine
              recommendation and a factory-direct price.
            </p>
          </div>

          <div className="contact-hero-grid">
            <form className="form" onSubmit={onSubmit} onFocus={onFormStart} noValidate>
              <div className="eyebrow">Inquiry</div>
              <h2>Request a machine quote</h2>
              <p className="form-note">
                Name and email are enough. Material and thickness help us quote faster.
                {series ? ` This request includes the ${series} series.` : ''}
              </p>

              <label className={errors.name ? 'has-error' : undefined}>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                />
                {errors.name ? <span className="field-error">{errors.name}</span> : null}
              </label>

              <label className={errors.email ? 'has-error' : undefined}>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email ? <span className="field-error">{errors.email}</span> : null}
              </label>

              <button
                className="btn btn-primary form-submit-early"
                type="submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Get my quote'}
              </button>

              <p className="form-note form-more-note">
                Optional details help us quote faster. You can send the form without them.
              </p>

              <label>
                Company <span className="field-optional">optional</span>
                <input name="company" autoComplete="organization" placeholder="Company name" />
              </label>

              <div className="form-row">
                <label>
                  Material <span className="field-optional">optional</span>
                  <select name="material" defaultValue="Not sure">
                    <option>Not sure</option>
                    <option>Stainless steel</option>
                    <option>Carbon steel</option>
                    <option>Aluminum</option>
                    <option>Copper or brass</option>
                    <option>Mixed materials</option>
                  </select>
                </label>
                <label>
                  Thickness <span className="field-optional">optional</span>
                  <select name="thickness" defaultValue="Not sure">
                    <option>Not sure</option>
                    <option>Under 2 mm</option>
                    <option>2–6 mm</option>
                    <option>6–20 mm</option>
                    <option>Over 20 mm</option>
                  </select>
                </label>
              </div>

              <label>
                What should the machine do? <span className="field-optional">optional</span>
                <select name="finish" defaultValue="Not sure — please recommend">
                  <option>Not sure — please recommend</option>
                  <option>Remove burrs and oxide</option>
                  <option>Round the edges</option>
                  <option>Polish or grain the surface</option>
                  <option>Remove slag from flame or plasma cuts</option>
                </select>
              </label>

              <label>
                Message <span className="field-optional">optional</span>
                <textarea
                  name="message"
                  rows={2}
                  placeholder="Part size, finish target, or a note about the burr. A short note is enough."
                />
              </label>

              <div className="hp" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Get my quote'}
              </button>

              {status === 'sent' ? (
                <p className="form-note form-note-ok">
                  Thanks — your inquiry was sent. We will reply within 24 hours with a series
                  recommendation and quotation.
                </p>
              ) : null}
              {status === 'error' && formError ? (
                <p className="form-note form-note-err">{formError}</p>
              ) : null}
              {status === 'idle' ? (
                <p className="form-note">
                  We reply within 24 hours. Prefer chat?{' '}
                  <a href={whatsappLink} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                  {' · '}
                  <a href={phoneLink}>Phone {site.phoneDisplay}</a>
                  {' · '}
                  <a href={mailtoLink}>{site.email}</a>
                </p>
              ) : null}
            </form>

            <aside className="quote-facts">
              <div className="eyebrow">What you get</div>
              <h2>Clear terms before you buy</h2>
              <ul className="feature-list">
                {quoteFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p>
                Machines are built to plug into power and air, then run. A detailed installation
                guide ships with the machine.
              </p>
              <figure className="contact-hero-photo">
                <OptimizedImage
                  src="/products/1000BB.jpg"
                  alt="EUCHIO metal deburring machine EU-1000BB, dual abrasive belt, 1000 mm working width"
                  priority
                  sizes={imageSizes.split}
                />
                <figcaption>EU-1000BB · widths 800–1600 mm</figcaption>
              </figure>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Finish</div>
            <h2>Before and after the machine</h2>
            <p>Laser-cut and fabricated parts after burr removal, edge cleaning, and rounding.</p>
          </div>
          <div className="gallery">
            {beforeAfter.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.caption} sizes={imageSizes.gallery} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">How quoting works</div>
            <h2>Three steps to a machine quote</h2>
          </div>
          <ol className="quote-steps">
            <li>
              <strong>Send the part details</strong>
              <span>Name and email are enough. Material, thickness, and the finish you need help us quote faster.</span>
            </li>
            <li>
              <strong>We reply within 24 hours</strong>
              <span>You get a series recommendation, table type, and a factory-direct quotation.</span>
            </li>
            <li>
              <strong>Build, inspect, and ship</strong>
              <span>Typical lead time is 30–40 days. We can ship FOB, CIF, or DDP door to door.</span>
            </li>
          </ol>
          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <a className="btn btn-primary" href="#quote">
              Get my quote
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Machines</div>
            <h2>Widths 800–1600 mm</h2>
            <p>
              If you already know the process, open a series. If you do not, leave that choice to
              us on the quote form.
            </p>
          </div>
          <div className="guide-link-grid">
            {seriesCards.map((item) => (
              <Link key={item.id} to={`/products/${item.id}`} className="guide-link">
                <span className="eyebrow">{item.code}</span>
                <strong>{item.name}</strong>
                <span>
                  {item.process} · {item.widths.join(' / ')} mm
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Factory</div>
            <h2>Built in Jinan</h2>
            <p>
              Order-specific builds, inspection records, and export packaging. Photos from the
              Jinan workshop.
            </p>
          </div>
          <div className="gallery">
            {proofShots.map((shot) => (
              <figure key={shot.src}>
                <OptimizedImage src={shot.src} alt={shot.alt} sizes={imageSizes.gallery} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="two-col" style={{ marginTop: '1.5rem' }}>
            <div className="panel">
              <h3>Ships with the machine</h3>
              <ul className="feature-list">
                <li>Factory inspection record</li>
                <li>Order drawings and installation drawings</li>
                <li>Operator manual and electrical schematics</li>
                <li>Detailed installation guide</li>
              </ul>
            </div>
            <div className="panel">
              <h3>Brand-backed components</h3>
              <ul className="feature-list">
                {brandComponents.map((row) => (
                  <li key={row.part}>
                    {row.part}: {row.brand}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <Link to="/about" className="btn btn-ghost">
              See the factory
            </Link>
            <a className="btn btn-primary" href="#quote">
              Get my quote
            </a>
          </div>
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
