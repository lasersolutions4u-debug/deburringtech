import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'

export function NotFound() {
  return (
    <>
      <PageMeta
        title="Page not found"
        description="This page does not exist on the EUCHIO DeburringTech site."
        path="/404"
        noindex
      />
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">404</div>
          <h1>Page not found</h1>
          <p>The URL may be outdated, or the page was moved. Try one of these instead.</p>
          <div className="btn-group">
            <Link to="/" className="btn btn-primary">
              Home
            </Link>
            <Link to="/products" className="btn btn-ghost">
              Products
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
