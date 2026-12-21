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
  /** Extra buyer-facing paragraphs for thinner product pages. */
  detail?: string[]
  /** How this series differs from nearby options. */
  compareWith?: { series: string; note: string }[]
  faqs?: { q: string; a: string }[]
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

/** Browser title without the brand suffix. Kept at or under 51 characters. */
export function seriesMetaTitle(series: Series) {
  if (series.id === 'bbp') return 'BBP Deburring Machine — Belt and Polish'
  if (series.id === 'bbr') return 'BBR Deburring Machine — Edge Rounding'
  return `${series.code} Metal Deburring Machine — ${series.name}`
}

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
      'Small-burr series for shops that need a controlled edge radius and a consistent face finish in one pass — stainless, electronics housings, and cosmetic panels.',
    bestFor: [
      'Precision stainless parts',
      'Electronics housings',
      'Customers specifying both radius and finish',
      'Light laser burrs with cosmetic targets',
    ],
    notIdealFor: [
      'Flame-cut slag removal',
      'Very large laser dross (use BBR first)',
      'Cost-only “no sharp edge” jobs with no finish spec',
    ],
    industries: ['Precision sheet metal', 'Stainless', 'Electronics'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/hero-chamfer.jpg',
    models: [{ model: 'BRP series', image: '/products/hero-chamfer.jpg' }],
    detail: [
      'BRP sits next to BRB on the decision tree: both handle small burrs and edge rounding, then finish the face. Choose BRP when the buyer brief calls out radius and polish/grain together — not just “deburr and ship.”',
      'Typical grit ladders for this class run 120/180 on belts with 80#–180# brush packs for R ≤ 1 mm, then a finer finishing belt or polish stage when the drawing calls for it. Vacuum tables are preferred for stainless and non-ferrous parts.',
    ],
    compareWith: [
      {
        series: 'BRB',
        note: 'Same small-burr philosophy. BRB is the default belt → round → belt line; BRP is selected when finishing/polish emphasis is explicit in the RFQ.',
      },
      {
        series: 'BBR',
        note: 'BBR uses two aggressive belt passes before rounding — better for heavy carbon-steel laser dross. BRP is the wrong tool for that duty.',
      },
      {
        series: 'BBP / BBW',
        note: 'BBP focuses on grain drawing / polish after dual belts, without a dedicated edge-rounding brush station. Use BRP when radius is mandatory.',
      },
    ],
    faqs: [
      {
        q: 'When should I pick BRP instead of BRB?',
        a: 'When the print or customer SOP calls for both a defined edge radius and a cosmetic face (grain or polish). If radius is secondary and face finish after rounding is enough, BRB usually wins on simplicity.',
      },
      {
        q: 'Can BRP replace a hammer-disk (HBB) line?',
        a: 'No. Hammer disks knock off flame-cut slag before belts. BRP assumes plate is already in the laser/small-burr range.',
      },
    ],
  },
  {
    id: 'hbb',
    code: 'HBB',
    name: 'Hammer Disk + Belts',
    process: 'Hammer disk → Belt → Belt → Belt',
    processSteps: ['Hammer disk (slag knock-off)', 'Abrasive belt', 'Abrasive belt', 'Abrasive belt'],
    summary:
      'Flame-cut and hybrid-cut slag knock-off: a hammer disk clears bottom dross automatically, then abrasive belts finish the faces — replacing manual hammering before deburr.',
    bestFor: [
      'Flame-cut bottom slag',
      'Laser pierce + flame cut hybrid process',
      'Thick plate fabricators',
      'Shops still knocking slag by hand',
    ],
    notIdealFor: [
      'Thin precision cosmetics as the primary goal',
      'Clean laser-only blanking with light burrs (use BB / BBR / BRB)',
      'Parts that must stay scratch-free on both faces before paint',
    ],
    industries: ['Heavy plate', 'Flame / hybrid cutting', 'Structural fabrication'],
    widths: [800, 1000, 1300, 1600],
    image: '/products/1000HBBB.jpg',
    processImage: '/products/800HBBB-process.jpg',
    models: [
      { model: '800HBBB', image: '/products/800HBBB.jpg' },
      { model: '1000HBBB', image: '/products/1000HBBB.jpg' },
    ],
    detail: [
      'HBB is the series for plate that still carries flame-cut slag or heavy pierce residue. The hammer-disk station impacts and breaks slag free before the belts ever touch the part — the same job many shops still do with hand hammers.',
      'After knock-off, multiple belt stations remove secondary burrs and unify the surface. Edge-rounding brushes are not the primary story here; if you need R ≤ 1 mm after slag removal, ask sales about adding a brush station or a second-pass BRB/BBR configuration.',
    ],
    compareWith: [
      {
        series: 'BBR',
        note: 'BBR is for laser blanking with tall burrs but no flame slag. If slag is present, belts alone clog and burn — start with HBB.',
      },
      {
        series: 'BB',
        note: 'BB is an entry dual-belt machine for lighter laser work. It will not replace hammer knock-off on flame-cut bottoms.',
      },
      {
        series: 'BRB / BRP',
        note: 'Those series optimize small burrs and cosmetics. Put HBB upstream (or as a dedicated slag line) when flame dross is the bottleneck.',
      },
    ],
    faqs: [
      {
        q: 'Is HBB only for pure flame cutting?',
        a: 'No. Many shops run laser pierce then flame cut, or plasma/flame hybrids. If bottom slag or thick dross remains, HBB is still the right first station.',
      },
      {
        q: 'Do I still need wet dust collection?',
        a: 'Yes for belt finishing — especially carbon steel and any aluminum mix. Hammer knock-off reduces slag volume but belts still generate abrasive dust.',
      },
      {
        q: 'Magnetic or vacuum table on HBB?',
        a: 'Flame-cut carbon steel often runs on magnetic tables. If you also process stainless or non-ferrous after slag removal, plan vacuum or a dual-line layout.',
      },
    ],
  },
  {
    id: 'r',
    code: 'R',
    name: 'Rotary Brush Station',
    process: 'Rotary brushes',
    processSteps: ['Edge-rounding / brush unit'],
    summary:
      'Brush-first platform for edge rounding and surface conditioning when you do not need a full dual-belt deburring line — or when brushes complement an upstream belt machine.',
    bestFor: [
      'Edge rounding focus (target R ≤ 1 mm)',
      'Complementary brush processing after belts',
      'Shops that already clear burrs elsewhere',
      'Pilot / lower-throughput rounding cells',
    ],
    notIdealFor: [
      'Standing in for dual-belt heavy deburring alone',
      'Flame-cut slag knock-off',
      'Large laser dross that needs 40/80 belt pairs first',
    ],
    industries: ['Sheet metal finishing', 'Secondary edge cells', 'Laser shops with existing belt capacity'],
    widths: [1000, 1300],
    image: '/products/1000R.jpg',
    processImage: '/products/1000R-process.jpg',
    models: [
      { model: '1000R', image: '/products/1000R.jpg' },
      { model: '1300R', image: '/products/1300R.jpg' },
    ],
    detail: [
      'R is the rotary-brush configuration when the process story is edge quality — not primary heavy deburring. Brush packs (commonly 80# / 120# / 180#) apply a controlled radius while lightly conditioning the face.',
      'Many buyers use R as a second cell after an existing belt machine, or as a compact line when parts arrive with light burrs already reduced. Station count still scales with working width so coverage stays even across the part.',
    ],
    compareWith: [
      {
        series: 'BBR',
        note: 'BBR = two belts then brushes in one machine for larger laser burrs. Pick R when belts are already handled or burrs are light enough for brushes alone.',
      },
      {
        series: 'BRB',
        note: 'BRB includes a finishing belt after rounding for cosmetic faces. R is brush-centric; add belts only if the face still needs dressing.',
      },
      {
        series: 'BB',
        note: 'BB clears burrs/oxide without a dedicated rounding station. Use R (or BBR/BRB) when a defined edge radius is required.',
      },
    ],
    faqs: [
      {
        q: 'Can R replace BB or BBR?',
        a: 'Only if burrs are already small. Brushes round and condition; they are not a substitute for aggressive belt stock removal on tall laser dross.',
      },
      {
        q: 'What edge radius should I expect?',
        a: 'With grouped abrasive flap sets, the usual target is R ≤ 1 mm. Exact radius depends on brush grit, pressure, feed, and part thickness — dialed in during runoff.',
      },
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
