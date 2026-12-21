declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Google Ads — Contact form submit (primary lead conversion) */
export const ADS_CONVERSION_SEND_TO = 'AW-18574279538/Bo65CJXViMcdEPKG9JhF'

export function reportQuoteFormStart() {
  if (typeof window.gtag !== 'function') return
  window.gtag('event', 'form_start', {
    send_to: 'G-C0LJYFXCZM',
    form_name: 'quote',
  })
}

export function reportContactConversion(email?: string) {
  if (typeof window.gtag !== 'function') return
  const cleaned = email?.trim().toLowerCase()
  if (cleaned) window.gtag('set', 'user_data', { email: cleaned })
  window.gtag('event', 'conversion', { send_to: ADS_CONVERSION_SEND_TO })
  window.gtag('event', 'generate_lead', {
    send_to: 'G-C0LJYFXCZM',
    currency: 'USD',
    value: 50,
  })
}
