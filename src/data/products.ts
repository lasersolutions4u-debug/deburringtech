export type SeriesId = 'bb' | 'bbp' | 'bbr' | 'brb' | 'brp' | 'hbb' | 'r'

export type Series = {
  id: SeriesId
  code: string
  name: string
  process: string
  processSteps: string[]
  summary: string
  bestFor: string[]
  notIdealFor: string[]
  industries: string[]
  widths: number[]
  image: string
  processImage?: string
  models: { model: string; image: string }[]
}

export type SpecRow = {
  label: string
  values: Record<string, string>
}

/** Spec columns keyed by width for the BB family (belt + belt). */
export const sharedProcessSpecs = {
  thickness: '0.8–80 mm',
  minSize: '≥ 50 × 50 mm (solid plate)',
  feed: '1–5 m/min (VFD)',
  beltSpeed: '5–13 m/s (VFD)',
  voltage: 'AC 380 V / 50 Hz',
  air: '0.5–0.8 MPa',
  chamferR: 'R ≤ 1 mm (brush stations)',
} as const

export const seriesList: Series[] = [
  {
    id: 'bb',
    code: 'BB',
    name: 'Dual Abrasive Belt',
    process: 'Belt → Belt',
    processSteps: ['Abrasive belt', 'Abrasive belt'],
    summary:
      'Entry deburring platform for laser-cut parts. Removes burrs and oxide scale, lightly textures the surface, and improves finish when a full edge radius is not required.',
    bestFor: [
      'Laser cutting shops',
      'Cost-sensitive lines',
      '“No sharp edges” requirements',
      'Oxide scale removal',
    ],
    notIdealFor: [
      'Tall burrs above the plate face',
      'High-demand edge rounding',
    ],
    industries: ['Laser blanking', 'General sheet metal'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/1000BB.jpg',
    processImage: '/products/1000BB-process.jpg',
    models: [
      { model: '800BB', image: '/products/800BB.jpg' },
      { model: '1000BB', image: '/products/1000BB.jpg' },
    ],
  },
  {
    id: 'bbp',
    code: 'BBP / BBW',
    name: 'Belt + Drawing / Polishing',
    process: 'Belt → Belt → Wire brush',
    processSteps: ['Abrasive belt', 'Abrasive belt', 'Drawing / polishing brush'],
    summary:
      'BB architecture plus a brush station for grain drawing or fine polishing. The go-to choice for stainless and precision sheet-metal cosmetics.',
    bestFor: [
      'Stainless cabinets & enclosures',
      'Unified grain / brushed finish',
      'Fine polishing (300–600 grit)',
      'Panels typically ≤ 2.5 mm stainless',
    ],
    notIdealFor: ['Heavy slag from flame cutting'],
    industries: ['Stainless fabrication', 'Precision sheet metal', 'Electrical enclosures'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/1000BBW.jpg',
    processImage: '/products/1000BBW-process.jpg',
    models: [
      { model: '800BBW', image: '/products/800BBW.jpg' },
      { model: '1000BBW', image: '/products/1000BBW.jpg' },
    ],
  },
  {
    id: 'bbr',
    code: 'BBR',
    name: 'Dual Belt + Edge Rounding',
    process: 'Belt → Belt → Rotary brush',
    processSteps: ['Abrasive belt', 'Abrasive belt', 'Edge-rounding brushes'],
    summary:
      'Two belt passes clear heavier burrs first; the final brush station applies the edge radius. Built for laser blanking with aggressive dross.',
    bestFor: [
      'Larger laser burrs',
      'Carbon steel blanking',
      'High throughput deburring + chamfer',
    ],
    notIdealFor: [
      'Mirror-like surface uniformity (light brush marks may remain)',
    ],
    industries: ['Laser blanking', 'Carbon steel fabrication'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/1000BBR.jpg',
    processImage: '/products/1000BBR-process.jpg',
    models: [
      { model: '1000BBR', image: '/products/1000BBR.jpg' },
      { model: '1300BBR', image: '/products/1300BBR.jpg' },
    ],
  },
  {
    id: 'brb',
    code: 'BRB',
    name: 'Belt + Round + Belt',
    process: 'Belt → Rotary brush → Belt',
    processSteps: ['Abrasive belt', 'Edge-rounding brushes', 'Finishing belt'],
    summary:
      'Deburr, round the edge, then re-dress the face. Delivers clean radii with a refined surface — preferred for small burrs and high cosmetic standards.',
    bestFor: [
      'Small burrs with high surface quality',
      'Stainless, aluminum, copper',
      'Precision / semiconductor parts',
    ],
    notIdealFor: ['Very large dross that needs two aggressive belt passes first'],
    industries: ['Precision sheet metal', 'Semiconductor', 'Electronics'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/1000BRB.jpg',
    processImage: '/products/1000BRB-process.jpg',
    models: [
      { model: '1000BRB', image: '/products/1000BRB.jpg' },
      { model: '1300BRB', image: '/products/1300BRB.jpg' },
    ],
  },
  {
    id: 'brp',
    code: 'BRP',
    name: 'Round + Polish Focus',
    process: 'Belt → Brush → Belt / polish',
    processSteps: ['Abrasive belt', 'Edge-rounding brushes', 'Finishing / polish'],
    summary:
      'Positioned alongside BRB for small-burr, high-finish work. Chosen when edge quality and surface consistency both sit at the top of the brief.',
    bestFor: [
      'Precision stainless parts',
      'Electronics housings',
      'Customers specifying both radius and finish',
    ],
    notIdealFor: ['Flame-cut slag removal'],
    industries: ['Precision sheet metal', 'Stainless', 'Electronics'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/hero-chamfer.jpg',
    models: [{ model: 'BRP series', image: '/products/hero-chamfer.jpg' }],
  },
  {
    id: 'hbb',
    code: 'HBB',
    name: 'Hammer Disk + Belts',
    process: 'Hammer disk → Belt → Belt → Belt',
    processSteps: ['Hammer disk (slag knock-off)', 'Abrasive belt', 'Abrasive belt', 'Abrasive belt'],
    summary:
      'Automatic slag knock-off for flame-cut and hybrid laser/flame plate. The hammer disk replaces manual hammering before belt finishing.',
    bestFor: [
      'Flame-cut bottom slag',
      'Laser pierce + flame cut hybrid process',
      'Thick plate fabricators',
    ],
    notIdealFor: ['Thin precision cosmetics as the primary goal'],
    industries: ['Heavy plate', 'Flame / hybrid cutting'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/1000HBBB.jpg',
    processImage: '/products/800HBBB-process.jpg',
    models: [
      { model: '800HBBB', image: '/products/800HBBB.jpg' },
      { model: '1000HBBB', image: '/products/1000HBBB.jpg' },
    ],
  },
  {
    id: 'r',
    code: 'R',
    name: 'Rotary Brush Station',
    process: 'Rotary brushes',
    processSteps: ['Edge-rounding / brush unit'],
    summary:
      'Dedicated rotary-brush configuration for edge work and surface conditioning when a full multi-station line is not required.',
    bestFor: ['Edge rounding focus', 'Complementary brush processing'],
    notIdealFor: ['Standing in for dual-belt heavy deburring alone'],
    industries: ['Sheet metal finishing'],
    widths: [1000, 1300],
    image: '/products/1000R.jpg',
    processImage: '/products/1000R-process.jpg',
    models: [
      { model: '1000R', image: '/products/1000R.jpg' },
      { model: '1300R', image: '/products/1300R.jpg' },
    ],
  },
]

export function getSeries(id: string): Series | undefined {
  return seriesList.find((s) => s.id === id)
}

export const platforms = [
  {
    id: 'magnetic',
    title: 'Magnetic table',
    points: [
      'Cost-effective holding for ferrous materials (e.g. carbon steel)',
      'Marble base ground to ~0.05 mm flatness on magnetic machines',
      'Not suitable for aluminum, copper, or austenitic stainless',
    ],
  },
  {
    id: 'vacuum',
    title: 'Vacuum table',
    points: [
      'Holds aluminum, copper, stainless, and carbon steel',
      '25 mm hole pitch standard; denser grids available for tiny parts',
      'Requires a vacuum blower; preferred when budget allows',
    ],
  },
] as const

export const gritGuide = [
  { case: 'Heavy burrs', grit: '40 → 80' },
  { case: 'Typical laser parts', grit: '80 → 120' },
  { case: 'Precision sheet metal', grit: '120 → 180' },
  { case: 'Drawing / polish', grit: '180 → 300 → 600' },
] as const

/** Representative power/weight by width for BB (magnetic / vacuum kW, weight kg). */
export const bbPowerByWidth: Record<
  number,
  { magKw: number; vacKw: number; weightKg: number; belt: string }
> = {
  800: { magKw: 17, vacKw: 32, weightKg: 1700, belt: '820 × 2000' },
  1000: { magKw: 24, vacKw: 39, weightKg: 2300, belt: '1020 × 2200' },
  1300: { magKw: 41, vacKw: 60, weightKg: 2800, belt: '1320 × 2200' },
  1600: { magKw: 49, vacKw: 68, weightKg: 3100, belt: '1620 × 2200' },
}
