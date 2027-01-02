/** Web3Forms free access key (designed for client-side use). */
export const WEB3FORMS_ACCESS_KEY = '86c27ada-73ec-4348-a774-0add4573c413'
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export type QuoteInquiryFields = {
  name: string
  company: string
  email: string
  material: string
  thickness: string
  finish: string
  series: string
  message: string
}

export type QuoteInquiryResult =
  | { ok: true }
  | { ok: false; message?: string; network?: boolean }

/** Same Web3Forms payload used by the contact quote form. */
export async function submitQuoteInquiry(
  fields: QuoteInquiryFields,
): Promise<QuoteInquiryResult> {
  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Deburring inquiry — ${fields.company || fields.name}`,
        from_name: fields.name,
        name: fields.name,
        company: fields.company || '—',
        email: fields.email,
        replyto: fields.email,
        material: fields.material || 'Not sure',
        thickness: fields.thickness || 'Not sure',
        finish: fields.finish || 'Not sure — please recommend',
        series: fields.series || '—',
        message: fields.message || '—',
      }),
    })

    const payload = (await res.json().catch(() => ({}))) as {
      success?: boolean
      message?: string
    }

    if (!res.ok || payload.success !== true) {
      return { ok: false, message: payload.message }
    }

    return { ok: true }
  } catch {
    return { ok: false, network: true }
  }
}
