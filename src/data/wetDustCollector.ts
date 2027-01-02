/** Standalone auxiliary collector — kept out of seriesCards / SeriesId. */
export const wetDustCollector = {
  id: 'wet-dust-collector',
  path: '/products/wet-dust-collector',
  code: 'MB-075C',
  quoteValue: 'Wet Dust Collector (MB-075C)',
  quoteHref: '/products/?series=MB-075C#quote',
  name: 'MB-075C Wet Dust Collector',
  cardTitle: 'MB-075C Wet Dust Collector',
  image: '/products/mb-075c-wet-dust-collector.jpg',
  metaTitle: 'Wet Dust Collector for Metal Deburring Machines | MB-075C',
  metaDescription:
    'MB-075C wet dust collector for metal deburring machines: a 7.5 kW water cyclone wet dust collection system with 6,300 m³/h airflow. Request a quote.',
  cardSummary:
    'The MB-075C is a wet dust collector for metal dust from carbon steel, stainless steel, and aluminum deburring. It is a water cyclone wet dust collection system with a 7.5 kW fan, 6,300 m³/h air handling capacity, and 99.99% filtration efficiency at 0.3 μm. A plug-and-play aviation power connector simplifies installation.',
  heroIntro:
    'The MB-075C is a wet dust collector for sheet metal deburring machines. This water cyclone wet dust collection system captures metal dust in water, with a 7.5 kW fan, 6,300 m³/h air handling capacity, and 99.99% filtration efficiency at 0.3 μm.',
  summary:
    'The MB-075C is a wet dust collector for sheet metal deburring machines. This water cyclone wet dust collection system captures metal dust in water, with a 7.5 kW fan, 6,300 m³/h air handling capacity, and 99.99% filtration efficiency at 0.3 μm.',
  keySpecs: [
    { label: 'Fan Motor Power', value: '7.5 kW' },
    { label: 'Air Handling Capacity', value: '6,300 m³/h' },
    { label: 'Filtration Efficiency', value: '99.99% (0.3 μm)' },
    { label: 'Water Injection Capacity', value: '350 L' },
  ],
  specs: [
    { label: 'Model', value: 'MB-075C' },
    { label: 'Fan Motor Power', value: '7.5 kW' },
    { label: 'Air Handling Capacity', value: '6,300 m³/h' },
    { label: 'Total Pressure', value: '2,300 Pa' },
    { label: 'Operating Voltage', value: '380V' },
    { label: 'Operating Frequency', value: '50Hz / 60Hz' },
    { label: 'Filtration Efficiency', value: '99.99%' },
    { label: 'Filtration Accuracy', value: '0.3 μm' },
    { label: 'Inlet Size (Height from Ground)', value: 'Φ250 mm (750 mm)' },
    { label: 'Water Injection Capacity', value: '350 L' },
    { label: 'Operating Noise Level', value: '75 ± 5 dB(A)' },
    { label: 'Equipment Dimensions (L × W × H)', value: '1.3 × 1.2 × 1.82 m' },
    { label: 'Machine Weight', value: '480 ± 10 kg' },
  ],
  whyWet:
    'Sheet metal deburring produces grinding dust and sparks. Coarse metal dust can load dry cartridge filters quickly. A wet dust collector uses water as the collection medium, so captured metal particles settle in the water instead of building up on a dry filter.',
  workingPrincipleIntro: 'This wet dust extraction unit separates dust in three stages:',
  workingPrinciple: [
    {
      title: 'Primary Water-Surface Impact',
      text: 'Dust-laden air enters the intake chamber and is directed down onto the water surface. Heavier metal particles settle into the water.',
    },
    {
      title: 'S-Channel Centrifugal Wet Scrubbing',
      text: 'Finer particles accelerate through the S-shaped converging-diverging channel between the upper and lower impeller vanes and strike the water surface, generating spray, foam, and fine mist. Sudden changes in direction create centrifugal force that throws dust toward the outer wall, where it is captured in the water.',
    },
    {
      title: 'Demisting and Sludge Discharge',
      text: 'Air slows as it enters the demisting chamber. Baffle plates separate water droplets and remaining dust, which fall back into the water. The 7.5 kW fan exhausts the cleaned air. Settled sludge is discharged periodically or continuously through the sludge drain valve.',
    },
  ],
  aluminumCopy:
    'Shops that deburr aluminum, as well as mixed carbon steel, stainless steel, and aluminum, often review how metal dust is collected. Fine aluminum dust is a combustible metal dust, so buyers commonly consider spark control and dust safety, along with the rules that apply at their own site. In this wet dust collector, dust is captured in water. Whether a given installation meets local requirements should be confirmed by the buyer against the regulations that apply to the process.',
  installHighlights: [
    {
      title: 'Plug-and-Play Aviation Power Connector',
      text: 'A quick-connect aviation plug simplifies the electrical connection beside the deburring machine.',
    },
    {
      title: 'Φ250 mm Inlet',
      text: 'The inlet is 250 mm in diameter and positioned 750 mm above floor level, for ducting from a sheet metal deburring line.',
    },
    {
      title: 'Sludge Drain Valve',
      text: 'Settled sludge is discharged periodically or continuously through the sludge drain valve.',
    },
  ],
} as const

export const wetDustCollectorQuoteAliases = [
  wetDustCollector.quoteValue,
  wetDustCollector.code,
  wetDustCollector.id,
  'Wet Dust Collector',
  'wet dust collector',
] as const

export const euchioDeburringCategoryUrl =
  'https://www.euchio.com/product-category/deburring-and-surface-treatment/'
