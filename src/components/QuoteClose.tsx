import { Link, useLocation } from 'react-router-dom'

export function quoteHref(series?: string) {
  if (!series) return '/contact#quote'
  return `/contact?series=${encodeURIComponent(series)}#quote`
}

export function QuoteClose({ series }: { series?: string }) {
  const { pathname } = useLocation()
  const onProducts = pathname === '/products' || pathname === '/products/'

  return (
    <section className="section cta-band">
      <div className="container cta-band-inner">
        <div className="eyebrow">Quote</div>
        <h2 className="section-title">Send the part. Get a factory quote.</h2>
        <p className="section-copy">
          Name and email are enough. We reply within 24 hours. Typical lead time is 30–40 days.
          US voltage is available to order.
        </p>
        <div className="btn-group">
          <Link to={quoteHref(series)} className="btn btn-primary">
            Get a quote
          </Link>
          {onProducts ? null : (
            <Link to="/products" className="btn btn-ghost">
              View machines
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
