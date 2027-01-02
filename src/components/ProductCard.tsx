import { Link } from 'react-router-dom'
import type { MouseEvent } from 'react'
import type { SeriesCard } from '../data/productList'
import { imageSizes, OptimizedImage } from './OptimizedImage'

export function ProductCard({
  series,
  priority = false,
  quoteHref,
  onQuote,
}: {
  series: SeriesCard
  priority?: boolean
  quoteHref?: string
  onQuote?: () => void
}) {
  const media = (
    <figure>
      <OptimizedImage
        src={series.image}
        alt={`${series.code} metal deburring machine`}
        sizes={imageSizes.card}
        priority={priority}
      />
    </figure>
  )

  const copy = (
    <div className="body">
      <div className="code">{series.code}</div>
      <h3>{series.name}</h3>
      <p>{series.summary}</p>
      <div className="meta">{series.process}</div>
    </div>
  )

  if (!onQuote) {
    return (
      <Link to={`/products/${series.id}`} className="product-card">
        {media}
        {copy}
      </Link>
    )
  }

  function handleQuote(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    onQuote?.()
  }

  return (
    <article className="product-card product-card-quote">
      <Link to={`/products/${series.id}`} className="product-card-link">
        {media}
        {copy}
      </Link>
      <div className="product-card-actions">
        <a className="btn btn-primary" href={quoteHref || '#quote'} onClick={handleQuote}>
          Quote {series.code}
        </a>
      </div>
    </article>
  )
}
