export const faqs = [
  {
    q: 'What is the real difference between BRB and BBR?',
    a: 'B = abrasive belt, R = edge-rounding brushes. BRB is belt → round → belt — best for smaller burrs with high surface demands (stainless, aluminum, copper; precision / semiconductor). BBR is belt → belt → round — better for larger burrs on carbon steel laser blanking; light brush marks may remain on the face.',
  },
  {
    q: 'Magnetic or vacuum table — which should I choose?',
    a: 'Magnetic tables are simpler and hold ferrous plate only. Vacuum tables hold aluminum, copper, stainless, and carbon steel. Standard vacuum pitch is 25 mm; denser grids are available for very small parts. If budget allows, vacuum is the more universal choice.',
  },
  {
    q: 'What thickness and minimum part size do you support?',
    a: 'Standard machines process about 0.8–80 mm thickness with minimum solid-plate size ≥ 50 × 50 mm. Special sizes can be engineered to order.',
  },
  {
    q: 'When do you recommend a wet dust collector?',
    a: 'Deburring dust is coarser than laser fume and clogs dry cartridge filters quickly. A wet collector (e.g. 7.5 kW) rinses clean and is strongly preferred — especially for aluminum, where explosion-safe wet collection is required.',
  },
  {
    q: 'What abrasive belts ship as standard?',
    a: 'Factory standard is silicon carbide. Typical belt life is roughly 80–120 hours depending on burr size and duty. Grit pairs are matched to the job (e.g. 40/80 heavy, 80/120 laser, 120/180 precision, 300/600 polish).',
  },
  {
    q: 'How is edge radius controlled?',
    a: 'Brush stations use grouped abrasive flap sets (commonly 80# / 120# / 180#). Station count scales with working width (e.g. 800 mm ≈ 2 rows / 4 groups; 1000 mm ≈ 3 rows / 6 groups). Target radius is typically R ≤ 1 mm.',
  },
  {
    q: 'Can the machine process 3D formed parts?',
    a: 'These systems are designed for flat plate. Highly three-dimensional or warped parts are not suitable without a custom process review.',
  },
  {
    q: 'How accurate is table height control?',
    a: 'The servo-driven table uses a precision lift bushing design with repeatability down to 0.01 mm, so abrasive wear compensation can be dialed in from the HMI.',
  },
] as const
