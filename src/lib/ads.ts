declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Google Ads — Contact form submit (primary lead conversion) */
export const ADS_CONVERSION_SEND_TO = 'AW-18574279538/Bo65CJXViMcdEPKG9JhF'

export function reportContactConversion() {
  if (typeof window.gtag !== 'function') return
  window.gtag('event', 'conversion', { send_to: ADS_CONVERSION_SEND_TO })
}
