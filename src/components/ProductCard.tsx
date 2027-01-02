import { Link } from 'react-router-dom'
import type { MouseEvent } from 'react'
import type { SeriesCard } from '../data/productList'
import { imageSizes, OptimizedImage } from './OptimizedImage'

export type ProductCardData = Pick<SeriesCard, 'code' | 'name' | 'process' | 'summary' | 'image'> & {
  id: string
}

export function ProductCard({
  series,
  priority = false,
  quoteHref,
  onQuote,
  href,
  imageAlt,
  imageClassName,
  quoteLabel,
  onCardClick,
}: {
  series: ProductCardData
  priority?: boolean
  quoteHref?: string
  onQuote?: () => void
  href?: string
  imageAlt?: string
  imageClassName?: string
  quoteLabel?: string
  onCardClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
  const destination = href ?? `/products/${series.id}`
  const media = (
    <figure>
      <OptimizedImage
        src={series.image}
        alt={imageAlt ?? `${series.code} metal deburring machine`}
        sizes={imageSizes.card}
        priority={priority}
        className={imageClassName}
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

  const cardLink = destination.startsWith('#') ? (
    <a href={destination} className="product-card-link" onClick={onCardClick}>
      {media}
      {copy}
    </a>
  ) : (
    <Link to={destination} className="product-card-link" onClick={onCardClick}>
      {media}
      {copy}
    </Link>
  )

  if (!onQuote) {
    if (destination.startsWith('#')) {
      return (
        <a href={destination} className="product-card" onClick={onCardClick}>
          {media}
          {copy}
        </a>
      )
    }
    return (
      <Link to={destination} className="product-card">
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
      {cardLink}
      <div className="product-card-actions">
        <a className="btn btn-primary" href={quoteHref || '#quote'} onClick={handleQuote}>
          {quoteLabel ?? `Quote ${series.code}`}
        </a>
      </div>
    </article>
  )
}
