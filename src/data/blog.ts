export type BlogPost = {
  slug: string
  title: string
  summary: string
  date: string
  topic: string
}

/** Published posts only. Drafts stay out of this list until they are ready to go live. */
export const blogPosts: BlogPost[] = []

export const buyerGuides = [
  {
    to: '/guides/laser-plasma-cut-parts',
    index: '01',
    title: 'Laser and plasma cut parts',
    summary: 'Burrs and oxide versus bottom slag',
  },
  {
    to: '/guides/choose-series',
    index: '02',
    title: 'How to choose a series',
    summary: 'BB, BBR, BRB, HBB — match stations to the part',
  },
  {
    to: '/guides/magnetic-vs-vacuum',
    index: '03',
    title: 'Magnetic vs vacuum table',
    summary: 'Ferrous-only magnets or universal vacuum',
  },
  {
    to: '/guides/wet-vs-dry-dust',
    index: '04',
    title: 'Wet vs dry dust collection',
    summary: 'Why wet wins for deburr dust and aluminum',
  },
] as const
