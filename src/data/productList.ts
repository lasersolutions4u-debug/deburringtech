export type SeriesId = 'bb' | 'bbp' | 'bbr' | 'brb' | 'brp' | 'hbb' | 'r'

/** Fields needed by listing cards, contact series links, and home teasers. */
export type SeriesCard = {
  id: SeriesId
  code: string
  name: string
  process: string
  summary: string
  image: string
  widths: number[]
}

export const seriesCards: SeriesCard[] = [
  {
    id: 'bb',
    code: 'BB',
    name: 'Dual Abrasive Belt',
    process: 'Belt → Belt',
    summary:
      'Entry deburring platform for laser-cut parts. Removes burrs and oxide scale, lightly textures the surface, and improves finish when a full edge radius is not required.',
    image: '/products/1000BB.jpg',
    widths: [800, 1000, 1300, 1600],
  },
  {
    id: 'bbp',
    code: 'BBP / BBW',
    name: 'Belt + Drawing / Polishing',
    process: 'Belt → Belt → Wire brush',
    summary:
      'BB architecture plus a brush station for grain drawing or fine polishing. The go-to choice for stainless and precision sheet-metal cosmetics.',
    image: '/products/1000BBW.jpg',
    widths: [800, 1000, 1300, 1600],
  },
  {
    id: 'bbr',
    code: 'BBR',
    name: 'Dual Belt + Edge Rounding',
    process: 'Belt → Belt → Rotary brush',
    summary:
      'Two belt passes clear heavier burrs first; the final brush station applies the edge radius. Built for laser blanking with aggressive dross.',
    image: '/products/1000BBR.jpg',
    widths: [800, 1000, 1300, 1600],
  },
  {
    id: 'brb',
    code: 'BRB',
    name: 'Belt + Round + Belt',
    process: 'Belt → Rotary brush → Belt',
    summary:
      'Deburr, round the edge, then re-dress the face. Delivers clean radii with a refined surface — preferred for small burrs and high cosmetic standards.',
    image: '/products/1000BRB.jpg',
    widths: [800, 1000, 1300, 1600],
  },
  {
    id: 'brp',
    code: 'BRP',
    name: 'Round + Polish Focus',
    process: 'Belt → Brush → Belt / polish',
    summary:
      'Small-burr series for shops that need a controlled edge radius and a consistent face finish in one pass — stainless, electronics housings, and cosmetic panels.',
    image: '/products/hero-chamfer.jpg',
    widths: [800, 1000, 1300, 1600],
  },
  {
    id: 'hbb',
    code: 'HBB',
    name: 'Hammer Disk + Belts',
    process: 'Hammer disk → Belt → Belt → Belt',
    summary:
      'Flame-cut and hybrid-cut slag knock-off: a hammer disk clears bottom dross automatically, then abrasive belts finish the faces — replacing manual hammering before deburr.',
    image: '/products/1000HBBB.jpg',
    widths: [800, 1000, 1300, 1600],
  },
  {
    id: 'r',
    code: 'R',
    name: 'Rotary Brush Station',
    process: 'Rotary brushes',
    summary:
      'Brush-first platform for edge rounding and surface conditioning when you do not need a full dual-belt deburring line — or when brushes complement an upstream belt machine.',
    image: '/products/1000R.jpg',
    widths: [1000, 1300],
  },
]

export const platforms = [
  {
    id: 'magnetic',
    suffix: '-M',
    title: 'Magnetic Table (-M)',
    points: [
      'Marble magnetic table for carbon steel and other ferromagnetic sheet metal.',
      'Holds flat ferrous parts magnetically, without a separate vacuum fan.',
    ],
  },
  {
    id: 'vacuum',
    suffix: '-A',
    title: 'Vacuum Table (-A)',
    points: [
      'Vacuum hold-down for non-magnetic and mixed metals, including stainless steel, aluminum, copper, and carbon steel.',
      'A separate vacuum suction fan, the paired MB-150X, draws parts down onto the conveyor belt. The fan uses a plug-and-play aviation power connector.',
    ],
  },
  {
    id: 'combined',
    suffix: 'Vacuum + magnetic',
    title: 'Combined Vacuum and Magnetic Table',
    points: [
      'Combines vacuum hold-down and magnetic clamping for shops that run ferrous and non-ferrous sheet metal on the same line.',
    ],
  },
] as const

export const vacuumPlatformHighlights = [
  {
    title: 'Standard and Dense Hole Patterns',
    text: 'A standard hole pattern covers general sheet parts. An optional dense hole pattern improves vacuum hold-down for small parts and thin sheets.',
  },
  {
    title: '10 mm Custom White Conveyor Belt',
    text: 'The vacuum table uses a custom white conveyor belt, 10 mm thick.',
  },
  {
    title: 'Surface-Ground Platform',
    text: 'The platform is precision-ground on a surface grinder.',
  },
  {
    title: 'Servo-Controlled Platform Lift',
    text: 'A servo motor controls platform lift, with 0.01 mm repeat positioning accuracy.',
  },
  {
    title: 'Paired Vacuum Suction Fan (MB-150X)',
    text: 'The external vacuum suction fan connects with a plug-and-play aviation power connector.',
  },
] as const

/** Quote-form value for vacuum hold-down. Kept off seriesCards so Home/Contact stay machine-only. */
export const vacuumTableQuote = {
  quoteValue: 'Vacuum Table Hold-Down',
  aliases: [
    'Vacuum Table Hold-Down',
    'Vacuum Table',
    'VACUUM TABLE',
    'vacuum-table',
    'vacuum table',
  ],
} as const

/** Extra listing cards for /products/ only — not part of the 7 deburring series. */
export const productsPageExtraCards = [
  {
    id: 'wet-dust-collector',
    code: 'WET DUST COLLECTOR',
    name: 'MB-075C — Water Cyclone Wet Dust Collector',
    process: '7.5 kW · 6,300 m³/h · 99.99% @ 0.3 μm',
    summary:
      'Water cyclone wet dust collector for metal dust from carbon steel, stainless steel, and aluminum deburring.',
    image: '/products/mb-075c-wet-dust-collector.jpg',
    href: '/products/wet-dust-collector/',
    imageAlt: 'MB-075C water cyclone wet dust collector, three studio views',
    imageClassName: 'studio-photo',
    quoteLabel: 'Quote MB-075C',
  },
  {
    id: 'vacuum-table',
    code: 'WORKPIECE HOLD-DOWN',
    name: 'Vacuum Table — Hold-Down Platform',
    process: 'Standard 25 mm grid · Optional dense pattern · MB-150X fan',
    summary:
      'Vacuum hold-down for non-magnetic aluminum, stainless steel, copper, and mixed metals, with a standard 25 mm hole grid and optional dense pattern.',
    image: '/selling/vacuum-table-hole-pattern.jpg',
    href: '#vacuum-table',
    imageAlt: 'Vacuum adsorption table showing standard and dense hole grids beside a steel ruler',
    quoteLabel: 'Quote Vacuum Table',
  },
] as const

export const vacuumPlatformShots = [
  {
    src: '/selling/vacuum-table-hole-pattern.jpg',
    caption: 'Vacuum table hole grid — standard vs dense pattern, with steel ruler',
    alt: 'Vacuum adsorption table showing standard and dense hole grids beside a steel ruler',
  },
  {
    src: '/selling/mb-150x-vacuum-suction-motor.jpg',
    caption: 'MB-150X vacuum suction motor unit — two studio views',
    alt: 'MB-150X vacuum suction motor unit, two studio angles',
  },
  {
    src: '/selling/vacuum-belt-10mm.jpg',
    caption: '10 mm thick custom white conveyor belt',
    alt: 'Close-up of a 10 mm thick custom white conveyor belt measured with a steel ruler',
  },
  {
    src: '/selling/servo-platform-lift.jpg',
    caption: 'High-precision servo motor platform lift — 0.01 mm repeat positioning accuracy',
    alt: 'Servo motor platform lift mechanism for 0.01 mm repeat positioning accuracy',
  },
] as const

/** Finished-part photos for the ads landing page. Kept off the full series detail module. */
export const finishShots = [
  {
    src: '/selling/before-after-gears.jpg',
    caption: 'Gear blanks — oxidized laser edge vs finished face',
  },
  {
    src: '/selling/before-after-holes.jpg',
    caption: 'Drilled plate — burrs removed, edges cleaned',
  },
  {
    src: '/selling/before-after-weld.jpg',
    caption: 'Bracket finish — raw cut vs brushed / rounded edge',
  },
] as const

export const gritGuide = [
  { case: 'Heavy burrs', grit: '40 → 80' },
  { case: 'Typical laser parts', grit: '80 → 120' },
  { case: 'Precision sheet metal', grit: '120 → 180' },
  { case: 'Drawing / polish', grit: '180 → 300 → 600' },
] as const
