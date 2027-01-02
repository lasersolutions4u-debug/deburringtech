import { blogPosts } from './blog'
import { seriesList } from './products'

/** Canonical paths prerendered for SEO / GEO crawlers. */
export const prerenderRoutes = [
  '/',
  '/products',
  ...seriesList.map((s) => `/products/${s.id}`),
  '/products/wet-dust-collector',
  '/advantages',
  '/applications',
  '/blog',
  ...blogPosts.map((post) => `/blog/${post.slug}`),
  '/about',
  '/contact',
  '/guides/magnetic-vs-vacuum',
  '/guides/wet-vs-dry-dust',
  '/guides/laser-plasma-cut-parts',
  '/guides/choose-series',
  '/privacy',
  '/terms',
] as const
