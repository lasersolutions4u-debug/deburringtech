const TO = 'sales@deburringtech.com'

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

function clean(value) {
  return String(value ?? '')
    .replace(/\r/g, '')
    .trim()
    .slice(0, 4000)
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function onRequestPost({ request, env }) {
  let payload
  try {
    payload = await request.json()
  } catch {
    return json(400, { ok: false, error: 'Invalid JSON body.' })
  }

  // Honeypot — bots fill this; humans never see it.
  if (clean(payload.website)) {
    return json(200, { ok: true })
  }

  const name = clean(payload.name)
  const company = clean(payload.company)
  const email = clean(payload.email).toLowerCase()
  const series = clean(payload.series)
  const material = clean(payload.material)
  const message = clean(payload.message)

  const errors = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!isEmail(email)) errors.email = 'Please enter a valid email.'
  if (!series) errors.series = 'Please select a series interest.'
  if (message.length < 10) errors.message = 'Please add a short message (at least 10 characters).'
  if (Object.keys(errors).length) {
    return json(400, { ok: false, errors })
  }

  const subject = `Deburring inquiry — ${company || name}`
  const text = [
    `Name: ${name}`,
    `Company: ${company || '—'}`,
    `Email: ${email}`,
    `Series interest: ${series}`,
    `Material / process: ${material || '—'}`,
    '',
    message,
    '',
    `— sent from deburringtech.com contact form`,
  ].join('\n')

  try {
    if (env.RESEND_API_KEY) {
      const from = env.MAIL_FROM || 'DeburringTech Website <onboarding@resend.dev>'
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [env.MAIL_TO || TO],
          reply_to: email,
          subject,
          text,
        }),
      })
      if (!res.ok) {
        const detail = await res.text()
        console.error('Resend error', res.status, detail)
        return json(502, { ok: false, error: 'Email provider rejected the message. Please try WhatsApp or email us directly.' })
      }
      return json(200, { ok: true, via: 'resend' })
    }

    // Default: FormSubmit → sales@deburringtech.com (no API key required).
    // First submission triggers a one-time confirmation email to that inbox.
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(env.MAIL_TO || TO)}`, {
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
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        _replyto: email,
      }),
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok || data.success === 'false' || data.error) {
      console.error('FormSubmit error', res.status, data)
      return json(502, {
        ok: false,
        error:
          data.message ||
          'Could not deliver the inquiry. Please email sales@deburringtech.com or use WhatsApp.',
      })
    }

    return json(200, { ok: true, via: 'formsubmit' })
  } catch (err) {
    console.error('contact api failure', err)
    return json(500, {
      ok: false,
      error: 'Server error while sending. Please email sales@deburringtech.com or use WhatsApp.',
    })
  }
}

export async function onRequest() {
  return json(405, { ok: false, error: 'Use POST.' })
}
