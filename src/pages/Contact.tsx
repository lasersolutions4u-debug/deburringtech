import { useState } from 'react'
import type { FormEvent } from 'react'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { faqs } from '../data/faq'
import { faqPageSchema } from '../data/schema'
import { reportContactConversion } from '../lib/ads'
import { mailtoLink, site, whatsappLink } from '../data/site'

const faqSchema = faqPageSchema()
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`

type FieldErrors = Partial<Record<'name' | 'email' | 'series' | 'message', string>>

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const name = String(data.get('name') || '').trim()
    const company = String(data.get('company') || '').trim()
    const email = String(data.get('email') || '').trim()
    const series = String(data.get('series') || '').trim()
    const material = String(data.get('material') || '').trim()
    const message = String(data.get('message') || '').trim()
    const website = String(data.get('website') || '').trim()

    const nextErrors: FieldErrors = {}
    if (name.length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Please enter a valid email.'
    if (!series) nextErrors.series = 'Please select a series interest.'
    if (message.length < 10) nextErrors.message = 'Please add a short message (at least 10 characters).'

    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length) {
      setStatus('idle')
      return
    }

    // Honeypot filled → pretend success
    if (website) {
      setStatus('sent')
      form.reset()
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          company,
          email,
          series,
          material,
          message,
          _subject: `Deburring inquiry — ${company || name}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: email,
        }),
      })

      const payload = (await res.json().catch(() => ({}))) as {
        success?: string | boolean
        message?: string
        error?: string
      }

      const ok =
        res.ok &&
        (payload.success === true ||
          payload.success === 'true' ||
          String(payload.message || '')
            .toLowerCase()
            .includes('sent'))

      if (!ok) {
        setFormError(
          payload.message ||
            payload.error ||
            `Could not send. Please email ${site.email} or use WhatsApp.`,
        )
        setStatus('error')
        return
      }

      reportContactConversion()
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

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="eyebrow">Inquiry</div>
            <h2 style={{ fontSize: '1.8rem', textTransform: 'uppercase' }}>Tell us about the part</h2>

            <label className={errors.name ? 'has-error' : undefined}>
              Name
              <input name="name" autoComplete="name" required placeholder="Your name" aria-invalid={!!errors.name} />
              {errors.name ? <span className="field-error">{errors.name}</span> : null}
            </label>

            <label>
              Company
              <input name="company" autoComplete="organization" placeholder="Company name" />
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

            <label className={errors.series ? 'has-error' : undefined}>
              Series interest
              <select name="series" defaultValue="" required aria-invalid={!!errors.series}>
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
              {errors.series ? <span className="field-error">{errors.series}</span> : null}
            </label>

            <label>
              Material / cutting process
              <input name="material" placeholder="e.g. stainless laser cut, 2 mm" />
            </label>

            <label className={errors.message ? 'has-error' : undefined}>
              Message
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Burr size, target finish, width needed…"
                aria-invalid={!!errors.message}
              />
              {errors.message ? <span className="field-error">{errors.message}</span> : null}
            </label>

            <div className="hp" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send inquiry'}
            </button>

            {status === 'sent' ? (
              <p className="form-note form-note-ok">
                Inquiry queued for {site.email}. If this is the first submission, open that inbox and
                confirm the FormSubmit activation email once — then future inquiries arrive normally.
              </p>
            ) : null}
            {status === 'error' && formError ? <p className="form-note form-note-err">{formError}</p> : null}
            {status === 'idle' ? (
              <p className="form-note">
                Submissions go to {site.email}. Prefer chat?{' '}
                <a href={whatsappLink} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                .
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
