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

/**
 * Optional Resend path when RESEND_API_KEY is set in Pages secrets.
 * Default browser flow posts to FormSubmit; this endpoint is for Resend upgrades.
 */
export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY) {
    return json(501, {
      ok: false,
      error: 'Resend is not configured. The site form uses FormSubmit by default.',
    })
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return json(400, { ok: false, error: 'Invalid JSON body.' })
  }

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
  if (Object.keys(errors).length) return json(400, { ok: false, errors })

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
    '— sent from deburringtech.com contact form',
  ].join('\n')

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
    return json(502, {
      ok: false,
      error: 'Email provider rejected the message. Please try WhatsApp or email us directly.',
    })
  }

  return json(200, { ok: true, via: 'resend' })
}

export async function onRequest() {
  return json(405, { ok: false, error: 'Use POST.' })
}
