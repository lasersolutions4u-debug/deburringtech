import { blogPosts } from './blog'
import { seriesList, seriesMetaTitle } from './products'
import { site } from './site'
import { wetDustCollector } from './wetDustCollector'

export type RouteMeta = {
  title: string
  description: string
  path: string
  image?: string
}

const brandSuffix = `| ${site.brand}`

export const routeMetaList: RouteMeta[] = [
  {
    path: '/',
    title: `Metal Deburring Machines for Laser-Cut Sheet ${brandSuffix}`,
    description:
      'EUCHIO metal deburring machines for laser-cut sheet metal — belt, brush, and hammer-disk systems with magnetic or vacuum tables. Widths 800–1600 mm.',
    image: '/products/hero-application.jpg',
  },
  {
    path: '/products',
    title: `Sheet Metal Deburring Machine Products ${brandSuffix}`,
    description:
      'EUCHIO sheet metal deburring machines and metal deburring equipment: belt, brush, and hammer-disk lines, widths 800–1600 mm.',
  },
  ...seriesList.map((s) => ({
    path: `/products/${s.id}`,
    title: `${seriesMetaTitle(s)} ${brandSuffix}`,
    description: s.summary,
    image: s.image,
  })),
  {
    path: wetDustCollector.path,
    title: `MB-075C Water Cyclone Wet Dust Collector ${brandSuffix}`,
    description: wetDustCollector.summary,
    image: wetDustCollector.image,
  },
  {
    path: '/advantages',
    title: `Advantages of EUCHIO Deburring Machines ${brandSuffix}`,
    description:
      'EUCHIO machine advantages — rigid beds, safety interlocks, servo accuracy, tier-one brands, and wet dust collection.',
  },
  {
    path: '/applications',
    title: `Deburring Applications by Industry ${brandSuffix}`,
    description:
      'Laser blanking, electrical cabinets, elevator cladding, construction machinery, mechanical components, and flame-cut slag applications.',
  },
  {
    path: '/blog',
    title: `Deburring Process Notes ${brandSuffix}`,
    description:
      'Process notes on deburring laser-cut and flame-cut sheet metal. Buyer guides for series, table type, and dust collection stay on their own pages.',
  },
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    title: `${post.title} ${brandSuffix}`,
    description: post.summary,
  })),
  {
    path: '/about',
    title: `About EUCHIO — Deburring Machine Manufacturer ${brandSuffix}`,
    description:
      'Jinan Euchio Machinery Co., Ltd. builds metal deburring machines in Zhangqiu, Jinan. Machines are assembled, inspected, and packed for export on the factory floor.',
    image: '/factory/inspect-20261209-exterior.jpg',
  },
  {
    path: '/contact',
    title: `Get a Deburring Machine Quote ${brandSuffix}`,
    description:
      'Request a quote for a sheet metal deburring machine. Reply within 24 hours. Lead time 30–40 days. US voltage, FOB, CIF, or DDP.',
  },
  {
    path: '/guides/laser-plasma-cut-parts',
    title: `Deburring Laser and Plasma Cut Parts ${brandSuffix}`,
    description:
      'How EUCHIO deburrs laser-cut burrs and oxide versus plasma or flame-cut slag: belt, brush, and hammer-disk stations, widths 800–1600 mm.',
  },
  {
    path: '/guides/choose-series',
    title: `How to Choose a Deburring Machine Series ${brandSuffix}`,
    description:
      'EUCHIO series picker: BB, BBP/BBW, BBR, BRB, BRP, HBB, and R — match station order to burr size, material, and finish.',
  },
  {
    path: '/guides/magnetic-vs-vacuum',
    title: `Magnetic vs Vacuum Table for Deburring Machines ${brandSuffix}`,
    description:
      'Choose magnetic or vacuum hold-down for metal deburring: ferrous-only magnets vs universal vacuum for aluminum, copper, stainless, and carbon steel.',
  },
  {
    path: '/guides/wet-vs-dry-dust',
    title: `Wet vs Dry Dust Collection for Deburring ${brandSuffix}`,
    description:
      'Why wet dust collectors beat dry cartridge filters for metal deburring dust — clogging, cleaning, and aluminum explosion safety.',
  },
  {
    path: '/privacy',
    title: `Privacy Policy for DeburringTech Inquiries ${brandSuffix}`,
    description: `How ${site.brand} DeburringTech handles inquiry and contact data.`,
  },
  {
    path: '/terms',
    title: `Terms of Use for DeburringTech Inquiries ${brandSuffix}`,
    description: `Website terms for ${site.brand} DeburringTech product information and inquiries.`,
  },
]

export function getRouteMeta(pathname: string): RouteMeta | undefined {
  const normalized = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname
  return routeMetaList.find((m) => m.path === normalized)
}
