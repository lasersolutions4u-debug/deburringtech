import { seriesCards, vacuumTableQuote } from '../data/productList'
import { wetDustCollector, wetDustCollectorQuoteAliases } from '../data/wetDustCollector'

export const PRODUCTS_QUOTE_ID = 'quote'

export function isProductsPath(pathname: string) {
  return pathname === '/products' || pathname === '/products/'
}

function isWetDustCollectorQuote(value: string) {
  const normalized = value.trim().toLowerCase()
  return wetDustCollectorQuoteAliases.some((alias) => alias.toLowerCase() === normalized)
}

function isVacuumTableQuote(value: string) {
  const normalized = value.trim().toLowerCase()
  return vacuumTableQuote.aliases.some((alias) => alias.toLowerCase() === normalized)
}

export function resolveSeriesCode(raw?: string | null) {
  const value = (raw || '').trim().slice(0, 40)
  if (!value) return ''
  if (isWetDustCollectorQuote(value)) return wetDustCollector.quoteValue
  if (isVacuumTableQuote(value)) return vacuumTableQuote.quoteValue
  const match = seriesCards.find(
    (item) =>
      item.code === value ||
      item.id === value.toLowerCase() ||
      item.code.toLowerCase() === value.toLowerCase(),
  )
  return match?.code || value
}

export function productsQuoteHref(series?: string) {
  const code = resolveSeriesCode(series)
  if (!code) return '/products/#quote'
  return `/products/?series=${encodeURIComponent(code)}#quote`
}

export function scrollToQuoteForm() {
  const target = document.getElementById(PRODUCTS_QUOTE_ID)
  target?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
  const seriesField = target?.querySelector<HTMLSelectElement>('select[name="series"]')
  seriesField?.focus({ preventScroll: true })
}
