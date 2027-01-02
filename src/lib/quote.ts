import { seriesCards } from '../data/productList'

export const PRODUCTS_QUOTE_ID = 'quote'

export function isProductsPath(pathname: string) {
  return pathname === '/products' || pathname === '/products/'
}

export function resolveSeriesCode(raw?: string | null) {
  const value = (raw || '').trim().slice(0, 40)
  if (!value) return ''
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
