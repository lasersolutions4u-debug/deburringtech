import { seriesList } from './products'
import { site } from './site'

export type RouteMeta = {
  title: string
  description: string
  path: string
  image?: string
}

const brandSuffix = `| ${site.brand} · ${site.productLine}`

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
    title: `Deburring Machine Series — BB, BBR, BRB, HBB ${brandSuffix}`,
    description:
      'EUCHIO metal deburring machine series: BB, BBP/BBW, BBR, BRB, BRP, HBB and rotary brush systems for laser-cut sheet metal.',
  },
  ...seriesList.map((s) => ({
    path: `/products/${s.id}`,
    title: `${s.code} Metal Deburring Machine — ${s.name} ${brandSuffix}`,
    description: s.summary,
    image: s.image,
  })),
  {
    path: '/advantages',
    title: `Why EUCHIO Deburring Machines ${brandSuffix}`,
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
    path: '/factory',
    title: `EUCHIO Factory — Jinan, Shandong ${brandSuffix}`,
    description: 'EUCHIO production in Jinan, Shandong — order-specific builds with export documentation.',
  },
  {
    path: '/contact',
    title: `Contact & Quote — Metal Deburring Machines ${brandSuffix}`,
    description:
      'Request a quote for EUCHIO metal deburring machines. Email sales@deburringtech.com or WhatsApp +86 186 1558 4502.',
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
    title: `Privacy Policy ${brandSuffix}`,
    description: `How ${site.brand} DeburringTech handles inquiry and contact data.`,
  },
  {
    path: '/terms',
    title: `Terms of Use ${brandSuffix}`,
    description: `Website terms for ${site.brand} DeburringTech product information and inquiries.`,
  },
]

export function getRouteMeta(pathname: string): RouteMeta | undefined {
  const normalized = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname
  return routeMetaList.find((m) => m.path === normalized)
}
