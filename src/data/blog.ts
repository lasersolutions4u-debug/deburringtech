import aluminumCopper from '../content/blog/deburring-aluminum-copper-sheet.md?raw'
import stainlessGrain from '../content/blog/deburring-grain-finishing-stainless-steel-sheet.md?raw'
import edgeRounding from '../content/blog/edge-rounding-vs-deburring-laser-cut-parts.md?raw'
import manualVsMachine from '../content/blog/manual-vs-machine-deburring-cost.md?raw'
import slagRemoval from '../content/blog/removing-slag-flame-cut-plasma-cut-plate.md?raw'
import priceFactors from '../content/blog/sheet-metal-deburring-machine-price-factors.md?raw'
import { parseArticleMarkdown } from '../lib/articleMarkdown'

export type BlogPost = {
  slug: string
  title: string
  summary: string
  date: string
  topic: string
  body: string
}

const publishedDate = '2026-12-31'

function postFromMarkdown(
  slug: string,
  markdown: string,
  topic: string,
): BlogPost {
  const article = parseArticleMarkdown(markdown)
  return {
    slug,
    title: article.title,
    summary: article.summary,
    date: publishedDate,
    topic,
    body: article.body,
  }
}

/** Published posts only. */
export const blogPosts: BlogPost[] = [
  postFromMarkdown(
    'sheet-metal-deburring-machine-price-factors',
    priceFactors,
    'Machine price',
  ),
  postFromMarkdown(
    'edge-rounding-vs-deburring-laser-cut-parts',
    edgeRounding,
    'Laser-cut parts',
  ),
  postFromMarkdown(
    'deburring-grain-finishing-stainless-steel-sheet',
    stainlessGrain,
    'Stainless steel',
  ),
  postFromMarkdown(
    'removing-slag-flame-cut-plasma-cut-plate',
    slagRemoval,
    'Slag removal',
  ),
  postFromMarkdown(
    'deburring-aluminum-copper-sheet',
    aluminumCopper,
    'Aluminum and copper',
  ),
  postFromMarkdown(
    'manual-vs-machine-deburring-cost',
    manualVsMachine,
    'Manual vs machine',
  ),
]

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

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
