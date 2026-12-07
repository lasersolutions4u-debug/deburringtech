import { faqs } from './faq'
import type { Series } from './products'
import { absoluteUrl, site } from './site'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: `${site.brand} ${site.productLine}`,
  alternateName: [site.brand, site.productLine, 'Deburring Tech'],
  url: site.origin,
  logo: absoluteUrl('/brand/icon-512.png'),
  email: site.email,
  telephone: site.whatsappDisplay,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jinan',
    addressRegion: 'Shandong',
    addressCountry: 'CN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: site.email,
      telephone: site.whatsappDisplay,
      availableLanguage: ['English', 'Chinese'],
    },
  ],
  areaServed: 'Worldwide',
  description: site.tagline,
} as const

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: `${site.brand} · ${site.productLine}`,
  url: site.origin,
  description: site.tagline,
  publisher: {
    '@type': 'Organization',
    name: `${site.brand} ${site.productLine}`,
    url: site.origin,
  },
  inLanguage: 'en',
} as const

export function faqPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export function productSchema(series: Series) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `EUCHIO ${series.code} ${series.name}`,
    description: series.summary,
    image: absoluteUrl(series.image),
    brand: {
      '@type': 'Brand',
      name: site.brand,
    },
    manufacturer: {
      '@type': 'Organization',
      name: `${site.brand} ${site.productLine}`,
      url: site.origin,
    },
    category: 'Metal Deburring Machine',
    url: absoluteUrl(`/products/${series.id}`),
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Process',
        value: series.process,
      },
      {
        '@type': 'PropertyValue',
        name: 'Working widths (mm)',
        value: series.widths.join(', '),
      },
    ],
  }
}
