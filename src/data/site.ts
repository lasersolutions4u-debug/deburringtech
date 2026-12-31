export const site = {
  brand: 'EUCHIO',
  productLine: 'DeburringTech',
  tagline: 'Metal deburring machines for laser-cut sheet metal',
  email: 'sales@deburringtech.com',
  phone: '+13233313675',
  phoneDisplay: '+1 323 331 3675',
  whatsapp: '+8618615584502',
  whatsappDisplay: '+86 186 1558 4502',
  address: 'Jinan, Shandong, China',
  domain: 'deburringtech.com',
  origin: 'https://deburringtech.com',
  legalName: 'Jinan Euchio Machinery Co., Ltd.',
  companyUrl: 'https://www.euchio.com/',
  defaultOgImage: '/products/hero-application.jpg',
  locale: 'en_US',
} as const

/** Canonical page URLs use a trailing slash to match Cloudflare Pages directory routes. */
export const absoluteUrl = (path = '/') => {
  if (path.startsWith('http')) return path
  let normalized = path.startsWith('/') ? path : `/${path}`
  if (normalized === '/') return `${site.origin}/`
  // Keep asset/file URLs unchanged (logo, images, xml, txt, etc.).
  if (/\.[a-zA-Z0-9]+$/.test(normalized)) return `${site.origin}${normalized}`
  if (!normalized.endsWith('/')) normalized += '/'
  return `${site.origin}${normalized}`
}

export const whatsappLink = `https://wa.me/${site.whatsapp.replace(/\D/g, '')}`
export const mailtoLink = `mailto:${site.email}`
export const phoneLink = `tel:${site.phone}`

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/advantages', label: 'Advantages' },
  { to: '/applications', label: 'Applications' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const
