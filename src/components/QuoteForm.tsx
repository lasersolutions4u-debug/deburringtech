import { useState } from 'react'
import type { FormEvent } from 'react'
import { seriesCards, vacuumTableQuote } from '../data/productList'
import { wetDustCollector } from '../data/wetDustCollector'
import { mailtoLink, site, whatsappLink } from '../data/site'
import { reportContactConversion, reportQuoteFormStart } from '../lib/ads'
import { submitQuoteInquiry } from '../lib/forms'

type FieldErrors = Partial<Record<'name' | 'email', string>>

export function QuoteForm({
  series = '',
  onSeriesChange,
  showSeriesSelect = false,
}: {
  series?: string
  onSeriesChange?: (series: string) => void
  showSeriesSelect?: boolean
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [formStarted, setFormStarted] = useState(false)
  const selectedSeries = series.trim().slice(0, 40)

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
    const formSeries = String(data.get('series') || selectedSeries || '').trim().slice(0, 40)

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
    const result = await submitQuoteInquiry({
      name,
      company,
      email,
      material,
      thickness,
      finish,
      series: formSeries,
      message,
    })

    if (!result.ok) {
      setFormError(
        result.network
          ? `Network error. Please email ${site.email} or use WhatsApp.`
          : result.message || `Could not send. Please email ${site.email} or use WhatsApp.`,
      )
      setStatus('error')
      return
    }

    reportContactConversion(email)
    setStatus('sent')
    form.reset()
    setErrors({})
    onSeriesChange?.('')
  }

  return (
    <form className="form" onSubmit={onSubmit} onFocus={onFormStart} noValidate>
      <div className="eyebrow">Inquiry</div>
      <h2>Request a machine quote</h2>
      <p className="form-note">
        Name and email are enough. Material and thickness help us quote faster.
        {selectedSeries && !showSeriesSelect ? ` This request includes the ${selectedSeries} series.` : ''}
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

      {showSeriesSelect ? (
        <label>
          Series / equipment <span className="field-optional">optional</span>
          <select
            name="series"
            value={selectedSeries || 'Not sure'}
            onChange={(event) => {
              const value = event.target.value
              onSeriesChange?.(value === 'Not sure' ? '' : value)
            }}
          >
            <option>Not sure</option>
            {seriesCards.map((item) => (
              <option key={item.id} value={item.code}>
                {item.code} — {item.name}
              </option>
            ))}
            <option value={wetDustCollector.quoteValue}>{wetDustCollector.quoteValue}</option>
            <option value={vacuumTableQuote.quoteValue}>{vacuumTableQuote.quoteValue}</option>
          </select>
        </label>
      ) : selectedSeries ? (
        <input type="hidden" name="series" value={selectedSeries} />
      ) : null}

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
          <a href={mailtoLink}>{site.email}</a>
        </p>
      ) : null}
    </form>
  )
}
