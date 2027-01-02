import { faqs } from './faq'
import type { Series } from './products'
import { absoluteUrl, site } from './site'
import { wetDustCollector } from './wetDustCollector'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: `${site.brand} ${site.productLine}`,
  alternateName: [site.brand, site.productLine, 'Deburring Tech'],
  url: site.origin,
  logo: absoluteUrl('/brand/icon-512.png'),
  email: site.email,
  telephone: site.phone,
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
      telephone: site.phone,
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

export function wetDustCollectorSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `EUCHIO ${wetDustCollector.code} ${wetDustCollector.name}`,
    description: wetDustCollector.summary,
    image: absoluteUrl(wetDustCollector.image),
    brand: {
      '@type': 'Brand',
      name: site.brand,
    },
    manufacturer: {
      '@type': 'Organization',
      name: site.legalName,
      url: site.companyUrl,
    },
    category: 'Wet Dust Collector',
    url: absoluteUrl(wetDustCollector.path),
    additionalProperty: wetDustCollector.specs.map((row) => ({
      '@type': 'PropertyValue',
      name: row.label,
      value: row.value,
    })),
  }
}
