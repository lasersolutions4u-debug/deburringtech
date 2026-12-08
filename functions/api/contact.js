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

function buildMessage(fields) {
  const { name, company, email, series, material, message } = fields
  return [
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
}

async function sendViaResend(env, fields) {
  const subject = `Deburring inquiry — ${fields.company || fields.name}`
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
      reply_to: fields.email,
      subject,
      text: buildMessage(fields),
    }),
  })
  if (!res.ok) {
    const detail = await res.text()
    console.error('Resend error', res.status, detail)
    return { ok: false, status: 502, error: 'Email provider rejected the message.' }
  }
  return { ok: true, via: 'resend' }
}

async function sendViaWeb3Forms(env, fields) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: env.WEB3FORMS_ACCESS_KEY,
      subject: `Deburring inquiry — ${fields.company || fields.name}`,
      from_name: fields.name,
      email: fields.email,
      replyto: fields.email,
      name: fields.name,
      company: fields.company || '—',
      series: fields.series,
      material: fields.material || '—',
      message: fields.message,
    }),
  })
  const payload = await res.json().catch(() => ({}))
  if (!res.ok || payload.success === false) {
    console.error('Web3Forms error', res.status, payload)
    return {
      ok: false,
      status: 502,
      error: payload.message || 'Web3Forms rejected the message.',
    }
  }
  return { ok: true, via: 'web3forms' }
}

async function sendViaFormSubmit(fields) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${TO}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        name: fields.name,
        company: fields.company,
        email: fields.email,
        series: fields.series,
        material: fields.material,
        message: fields.message,
        _subject: `Deburring inquiry — ${fields.company || fields.name}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: fields.email,
      }),
    })
    const raw = await res.text()
    let payload = {}
    try {
      payload = JSON.parse(raw)
    } catch {
      payload = { message: raw.slice(0, 200) }
    }
    const ok =
      res.ok &&
      (payload.success === true ||
        payload.success === 'true' ||
        String(payload.message || '')
          .toLowerCase()
          .includes('sent'))
    if (!ok) {
      console.error('FormSubmit error', res.status, payload)
      return {
        ok: false,
        status: 502,
        error: 'Form email service is temporarily down. Please use WhatsApp or email us directly.',
      }
    }
    return { ok: true, via: 'formsubmit' }
  } finally {
    clearTimeout(timer)
  }
}

export async function onRequestPost({ request, env }) {
  let payload
  try {
    payload = await request.json()
  } catch {
    return json(400, { ok: false, error: 'Invalid JSON body.' })
  }

  // Honeypot
  if (clean(payload.website)) {
    return json(200, { ok: true })
  }

  const fields = {
    name: clean(payload.name),
    company: clean(payload.company),
    email: clean(payload.email).toLowerCase(),
    series: clean(payload.series),
    material: clean(payload.material),
    message: clean(payload.message),
  }

  const errors = {}
  if (fields.name.length < 2) errors.name = 'Please enter your name.'
  if (!isEmail(fields.email)) errors.email = 'Please enter a valid email.'
  if (!fields.series) errors.series = 'Please select a series interest.'
  if (fields.message.length < 10) errors.message = 'Please add a short message (at least 10 characters).'
  if (Object.keys(errors).length) return json(400, { ok: false, errors })

  try {
    let result
    if (env.RESEND_API_KEY) {
      result = await sendViaResend(env, fields)
    } else if (env.WEB3FORMS_ACCESS_KEY) {
      result = await sendViaWeb3Forms(env, fields)
    } else {
      // FormSubmit is currently unreliable (Cloudflare 521). Prefer configured providers.
      result = await sendViaFormSubmit(fields)
    }

    if (!result.ok) {
      return json(result.status || 502, {
        ok: false,
        error:
          result.error ||
          'Could not send right now. Please email sales@deburringtech.com or use WhatsApp.',
      })
    }

    return json(200, { ok: true, via: result.via })
  } catch (err) {
    console.error('contact api failure', err)
    return json(502, {
      ok: false,
      error: 'Could not send right now. Please email sales@deburringtech.com or use WhatsApp.',
    })
  }
}

export async function onRequest() {
  return json(405, { ok: false, error: 'Use POST.' })
}
