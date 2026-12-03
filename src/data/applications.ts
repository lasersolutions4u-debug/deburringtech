export const applications = [
  {
    id: 'laser',
    title: 'Laser blanking',
    recommend: 'BB, BBR',
    image: '/applications/laser.jpg',
    copy: 'High volume, moderate burrs, cost-efficient processing. Dual belts clear dross; BBR adds edge rounding when chamfer is specified.',
  },
  {
    id: 'cabinets',
    title: 'Electrical cabinets',
    recommend: 'BBP, BRB',
    image: '/applications/cabinets.jpg',
    copy: 'Door skins, side panels, and mounting plates need clean edges and even grain. Brush stations keep cosmetic faces scratch-safe for switchgear and PLC enclosures.',
  },
  {
    id: 'elevator',
    title: 'Elevator cladding',
    recommend: 'BBP, BRP',
    image: '/applications/elevator.jpg',
    copy: 'Cabin walls, doors, and cover panels demand uniform stainless drawing. Deburr first, then brush-draw so reflections stay consistent across large flat sheets.',
  },
  {
    id: 'machinery',
    title: 'Construction & agri machinery',
    recommend: 'BB, BBR, HBB',
    image: '/applications/machinery.jpg',
    copy: 'Thick plate, flame-cut brackets, and structural blanks for excavators, loaders, and farm equipment — clear slag and burrs before weld or paint.',
  },
  {
    id: 'components',
    title: 'Mechanical components',
    recommend: 'BB, BBR, BRB',
    image: '/applications/components.jpg',
    copy: 'Gears, brackets, and laser-cut blanks for machine assemblies. Remove dross and sharp edges so parts seat cleanly before assembly, coating, or heat treatment.',
  },
  {
    id: 'flame',
    title: 'Flame & hybrid cutting',
    recommend: 'HBB',
    image: '/applications/flame.jpg',
    copy: 'Bottom slag and heavy dross that used to need a hammer. The hammer-disk station knocks slag automatically before belt finishing.',
  },
] as const
