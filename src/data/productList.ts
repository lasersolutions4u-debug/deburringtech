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
    title: 'Marble Magnetic Platform',
    points: [
      'For ferromagnetic metals such as carbon steel and iron',
      'Marble base for ferrous hold-down',
    ],
  },
  {
    id: 'vacuum',
    suffix: '-A',
    title: 'Vacuum Adsorption Platform',
    points: [
      'For carbon steel, stainless steel, copper, aluminum, and other metals',
      'Standard hole pitch 25 mm; optional dense hole-grid for small or narrow workpieces',
    ],
  },
  {
    id: 'combined',
    suffix: 'Vacuum + magnetic',
    title: 'Combined Vacuum + Magnetic Platform',
    points: [
      'Available for mixed-material production',
      'Use when ferrous and non-ferrous parts share one line',
    ],
  },
] as const

export const vacuumPlatformHighlights = [
  'Independent vacuum suction motor unit (e.g. MB-150X paired unit) with aviation plug-and-play power connection.',
  'Optional dense hole-grid platform for small or narrow workpieces. Standard hole pitch is 25 mm.',
  '10 mm thick custom white conveyor belt.',
  'Conveyor platform precision-ground on a surface grinder for consistent bed flatness.',
  'High-precision servo motor platform elevation control with 0.01 mm repeat positioning accuracy.',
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
