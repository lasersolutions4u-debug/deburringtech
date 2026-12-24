import { Link } from 'react-router-dom'
import type { SeriesCard } from '../data/productList'
import { imageSizes, OptimizedImage } from './OptimizedImage'

export function ProductCard({
  series,
  priority = false,
}: {
  series: SeriesCard
  priority?: boolean
}) {
  return (
    <Link to={`/products/${series.id}`} className="product-card">
      <figure>
        <OptimizedImage
          src={series.image}
          alt={`${series.code} metal deburring machine`}
          sizes={imageSizes.card}
          priority={priority}
        />
      </figure>
      <div className="body">
        <div className="code">{series.code}</div>
        <h3>{series.name}</h3>
        <p>{series.summary}</p>
        <div className="meta">{series.process}</div>
      </div>
    </Link>
  )
}
