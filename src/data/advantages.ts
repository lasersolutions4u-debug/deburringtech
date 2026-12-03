export type Advantage = {
  id: string
  number: string
  title: string
  summary: string
  image: string
  points: string[]
}

/** Sourced from “Advantages and Selling Points (Beautified).pptx” */
export const advantages: Advantage[] = [
  {
    id: 'quality',
    number: '01',
    title: 'Precision build, fast install',
    summary:
      'Mortise-and-tenon machine bed for long-term accuracy, plus plug-and-play site connections so your team can start without guesswork.',
    image: '/selling/machine-studio-1000bbr.jpg',
    points: [
      'Mortise-and-tenon bed — high precision, resists long-term deformation',
      'On site: connect main power, air line, and dust duct — then start',
      'Suction fan / wet collector cables use aviation plugs — plug and play',
    ],
  },
  {
    id: 'safety',
    number: '02',
    title: 'Safe operation, fewer failures',
    summary:
      'Infeed/outfeed protection and plant-air monitoring stop expensive crashes before they start.',
    image: '/selling/infeed-safety.jpg',
    points: [
      'Emergency stops at both infeed and outfeed',
      'Standard pressure alarm — protects against low plant air',
      'Door protection — opening the door stops the machine',
      'Infeed thickness detection — blocks operator stacking errors',
    ],
  },
  {
    id: 'protection',
    number: '03',
    title: 'Upgraded protection, longer life',
    summary:
      'Dust covers on moving parts and exposed cables cut dust-related faults and maintenance visits.',
    image: '/selling/dust-bellows-protection.jpg',
    points: [
      'Dust covers on mechanical moving parts',
      'Protected exposed cable runs',
      'Lower dust-ingress fault rate in long duty cycles',
    ],
  },
  {
    id: 'consumables',
    number: '04',
    title: 'ODM parts, worry-free duty',
    summary:
      'Factory-standard silicon carbide abrasives and thick conveyor belts benchmarked against top global lines.',
    image: '/selling/abrasive-surface.jpg',
    points: [
      'Silicon carbide (black-sand) belts — longer life, first-tier domestic abrasive',
      '10 mm custom conveyor belt — benchmarked against Timesavers-class systems',
    ],
  },
  {
    id: 'servo',
    number: '05',
    title: 'Servo platform, closed loop',
    summary:
      'High-precision servo lift with repeat positioning down to 0.01 mm for stable machining accuracy.',
    image: '/selling/servo-drive-chain.jpg',
    points: [
      'Servo motor + reducer table drive',
      'Repeat positioning accuracy up to 0.01 mm',
      'Supports abrasive wear compensation from the HMI',
    ],
  },
  {
    id: 'alarms',
    number: '06',
    title: 'Alarms you can act on',
    summary:
      'Comprehensive alarms and live motor data keep operators ahead of faults — plus anti-ejection hardware at both ends.',
    image: '/selling/pressure-alarm.jpg',
    points: [
      'Alarms: door open, belt tension, belt deviation, low pressure, motor overload…',
      'Live display of motor current, voltage, and frequency',
      'Anti-ejection rollers and metal baffles at inlet/outlet',
      'Explosion-proof window materials and safe-voltage LED lighting',
    ],
  },
  {
    id: 'hmi',
    number: '07',
    title: 'Precise touch control',
    summary:
      'Self-developed visualization with one-key start/stop on a 10-inch PLC panel — intuitive parameters and coded fault prompts.',
    image: '/details/euchio-10-inch-plc-touchscreen-hmi.jpg',
    points: [
      '10-inch HD touch HMI, PLC-centralized control',
      'Self-check, safety protection, and alarm functions',
      'Faults shown as PLC codes + plain-language prompts',
      'Real-time operating data for faster troubleshooting',
    ],
  },
  {
    id: 'electrical',
    number: '08',
    title: 'EU-oriented electrics',
    summary:
      'Sealed cabinets, phase-sequence protection, VFDs on asynchronous motors, and order-specific numbered wiring for service.',
    image: '/selling/electrical-cabinet.jpg',
    points: [
      'Water/dust-resistant cabinet layout slows component ageing',
      'Phase-sequence protector for first power-up safety',
      'Inverters standard on asynchronous motors',
      'Order-specific manual + electrical drawings; every wire numbered',
    ],
  },
  {
    id: 'hardware',
    number: '09',
    title: 'Heavy feet, stainless fasteners',
    summary:
      'Lathe-turned large-diameter feet with spherical washers keep the frame stable; high-strength stainless bolts and durable PVC labels.',
    image: '/selling/machine-feet.jpg',
    points: [
      'Large-diameter turned feet with spherical washers',
      'High-strength stainless steel fasteners throughout',
      'High-adhesion PVC labels that resist peel-off',
    ],
  },
  {
    id: 'rollers',
    number: '10',
    title: 'Built for long service life',
    summary:
      'Ground conveyor platforms and heavy seamless roller tubes with custom rubber — installed by crane, not by hand.',
    image: '/selling/conveyor-rollers.jpg',
    points: [
      'Platform surfaces ground for consistent height',
      'Seamless roller tubes with wall thickness > 12 mm',
      'Custom rubber rollers to technical requirements',
      'Chrome-plated / heavy conveyor roller construction',
    ],
  },
]

export const brandComponents = [
  { part: 'PLC', brand: 'Siemens' },
  { part: 'Inverter / VFD', brand: 'Inovance' },
  { part: 'Touch screen', brand: 'Siemens' },
  { part: 'Belt-deviation sensor', brand: 'Banner (USA)' },
  { part: 'Solenoid valve', brand: 'AirTAC (Taiwan)' },
  { part: 'Bearing', brand: 'NSK' },
  { part: 'Circuit breaker', brand: 'Schneider' },
  { part: 'Platform lift motor', brand: 'Inovance' },
  { part: 'Intermediate relay', brand: 'Omron' },
] as const

export const installHighlights = [
  {
    title: 'Aviation quick connectors',
    image: '/selling/aviation-connectors.jpg',
    copy: 'Dust-collector and blower power use aviation plugs for faster, safer site wiring.',
  },
  {
    title: 'Wet dust removal',
    image: '/selling/wet-dust-collector.jpg',
    copy: 'Wet collectors handle coarse deburring dust better than dry cartridges — and are preferred for aluminum.',
  },
  {
    title: 'Vacuum adsorption',
    image: '/selling/vacuum-dust-system.jpg',
    copy: 'Vacuum tables hold stainless, aluminum, and copper as well as carbon steel.',
  },
] as const

export const beforeAfter = [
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

export const detailGallery = [
  {
    src: '/selling/aviation-connectors.jpg',
    caption: 'Aviation quick connectors',
  },
  {
    src: '/selling/precision-adjustment.jpg',
    caption: 'Precision station adjustment',
  },
  {
    src: '/selling/electrical-cabinet.jpg',
    caption: 'CE-oriented electrical cabinet',
  },
  {
    src: '/selling/infeed-safety.jpg',
    caption: 'Infeed safety & thickness guidance',
  },
  {
    src: '/details/euchio-10-inch-plc-touchscreen-hmi.jpg',
    caption: '10-inch PLC touch HMI',
  },
  {
    src: '/selling/dust-bellows-protection.jpg',
    caption: 'Dust bellows cable protection',
  },
] as const
