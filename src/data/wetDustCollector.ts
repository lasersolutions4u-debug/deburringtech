/** Standalone auxiliary collector — kept out of seriesCards / SeriesId. */
export const wetDustCollector = {
  id: 'wet-dust-collector',
  path: '/products/wet-dust-collector',
  code: 'MB-075C',
  quoteValue: 'Wet Dust Collector (MB-075C)',
  name: 'Water Cyclone Wet Dust Collector',
  image: '/products/mb-075c-wet-dust-collector.jpg',
  summary:
    'MB-075C water cyclone wet dust collector for metal deburring lines. 7.5 kW fan, 6,300 m³/h air handling, 99.99% filtration at 0.3 μm, and a 350 L water tank.',
  keySpecs: [
    { label: 'Fan motor', value: '7.5 kW' },
    { label: 'Air handling', value: '6,300 m³/h' },
    { label: 'Filtration', value: '99.99% @ 0.3 μm' },
    { label: 'Water tank', value: '350 L' },
  ],
  specs: [
    { label: 'Fan motor power', value: '7.5 kW' },
    { label: 'Air handling capacity', value: '6,300 m³/h' },
    { label: 'Total pressure', value: '2,300 Pa' },
    { label: 'Operating voltage', value: '380V' },
    { label: 'Operating frequency', value: '50Hz / 60Hz' },
    { label: 'Filtration efficiency', value: '99.99%' },
    { label: 'Filtration accuracy', value: '0.3 μm' },
    { label: 'Inlet size', value: 'Φ250 mm (inlet height from ground: 750 mm)' },
    { label: 'Water injection capacity', value: '350 L' },
    { label: 'Operating noise level', value: '75 ± 5 dB(A)' },
    { label: 'Dimensions (L × W × H)', value: '1.3 × 1.2 × 1.82 m' },
    { label: 'Overall machine weight', value: '480 ± 10 kg' },
  ],
  workingPrinciple: [
    'Dust-laden air enters the intake chamber and turns downward to impact the water surface, causing larger particles to settle directly into the water.',
    'Fine dust passes with the airflow through an S-shaped converging-diverging channel between upper and lower impeller vanes, accelerating against the water surface to generate dense water spray, foam, and fine mist. Sudden directional changes create centrifugal force that throws dust toward the outer wall for wet capture.',
    'In the demisting and separation chamber, airflow slows and baffle plates centrifugally separate water droplets and scrubbed dust back into the water tank. Cleaned air is drawn out by the fan, while sludge is discharged periodically or continuously through the sludge drain valve.',
  ],
  installHighlights: [
    'Aviation plug-and-play power cable connector.',
    'Pairs with EUCHIO belt and brush deburring lines as the wet dust collector.',
    'Send plant voltage and frequency with the quote if you need a build other than 380V.',
  ],
} as const

export const wetDustCollectorQuoteAliases = [
  wetDustCollector.quoteValue,
  wetDustCollector.code,
  wetDustCollector.id,
  'Wet Dust Collector',
  'wet dust collector',
] as const
