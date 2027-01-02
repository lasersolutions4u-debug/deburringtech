/** Dynamic imports for pages that are not needed on the ads landing route. */
export const routeLoaders = {
  home: () => import('./pages/Home'),
  productDetail: () => import('./pages/ProductDetail'),
  wetDustCollector: () => import('./pages/WetDustCollector'),
  advantages: () => import('./pages/Advantages'),
  applications: () => import('./pages/Applications'),
  blog: () => import('./pages/Blog'),
  blogPost: () => import('./pages/BlogPost'),
  about: () => import('./pages/About'),
  contact: () => import('./pages/Contact'),
  magneticVsVacuum: () => import('./pages/guides/MagneticVsVacuum'),
  wetVsDryDust: () => import('./pages/guides/WetVsDryDust'),
  laserPlasmaCutParts: () => import('./pages/guides/LaserPlasmaCutParts'),
  chooseSeries: () => import('./pages/guides/ChooseSeries'),
  privacy: () => import('./pages/Privacy'),
  terms: () => import('./pages/Terms'),
  notFound: () => import('./pages/NotFound'),
} as const

function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

/** Load the current route chunk before first client render so prerendered HTML does not flash. */
export function preloadForPath(pathname: string) {
  const path = normalizePath(pathname)

  if (path === '/products') return Promise.resolve()
  if (path === '/') return routeLoaders.home()
  if (path === '/products/wet-dust-collector') return routeLoaders.wetDustCollector()
  if (path.startsWith('/products/')) return routeLoaders.productDetail()
  if (path === '/advantages') return routeLoaders.advantages()
  if (path === '/applications') return routeLoaders.applications()
  if (path === '/blog') return routeLoaders.blog()
  if (path.startsWith('/blog/')) return routeLoaders.blogPost()
  if (path === '/about' || path === '/factory') return routeLoaders.about()
  if (path === '/contact') return routeLoaders.contact()
  if (path === '/guides/magnetic-vs-vacuum') return routeLoaders.magneticVsVacuum()
  if (path === '/guides/wet-vs-dry-dust') return routeLoaders.wetVsDryDust()
  if (path === '/guides/laser-plasma-cut-parts') return routeLoaders.laserPlasmaCutParts()
  if (path === '/guides/choose-series') return routeLoaders.chooseSeries()
  if (path === '/privacy') return routeLoaders.privacy()
  if (path === '/terms') return routeLoaders.terms()
  return routeLoaders.notFound()
}
