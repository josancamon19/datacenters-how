// Real deals, set out by who sat in which seat. Each is seated at the table in the
// step that introduces the six parties: pick one and its names go on the place cards.
// A seat is left out where nobody has reported who filled it.
//
// seats   what the card's list says for each seat
// extra   a party outside the six seats that the deal turned on
// cards   the short name that goes on the place card in the picture

export const SEATS = [
  ['landowner', 'Landowner'],
  ['developer', 'Developer'],
  ['partner', 'Equity partner'],
  ['tenant', 'Tenant'],
  ['lender', 'Lender'],
  ['builder', 'Builders'],
];

export const DEALS = [
  {
    id: 'abilene',
    tab: 'Abilene',
    name: 'Abilene, Texas: 1.2 GW, for OpenAI',
    seats: {
      landowner: 'Lancium, which also manages the power',
      developer: 'Crusoe',
      partner: 'Blue Owl and Primary Digital',
      tenant: 'Oracle, renting it on to OpenAI',
      lender: 'JPMorgan: $9.4 billion of loans',
      builder: 'Crusoe, which builds its own',
    },
    cards: { landowner: 'Lancium', developer: 'Crusoe', partner: 'Blue Owl', tenant: 'Oracle', lender: 'JPMorgan', builder: 'Crusoe' },
    src: 'Crusoe; Bloomberg',
  },
  {
    id: 'hyperion',
    tab: 'Hyperion',
    name: 'Hyperion, Louisiana: 2 GW at first, for Meta',
    seats: {
      developer: 'Meta itself',
      partner: 'Blue Owl, which owns 80%',
      tenant: 'Meta, on four-year terms it can walk from',
      lender: 'Bond buyers: $27.3 billion at 6.58%, to 2049',
    },
    cards: { developer: 'Meta', partner: 'Blue Owl', tenant: 'Meta', lender: 'Morgan Stanley', bonds: 'PIMCO, BlackRock' },
    src: 'Meta; IFR; Van Nieuwerburgh, Brookings',
  },
  {
    id: 'riverbend',
    tab: 'River Bend',
    name: 'River Bend, Louisiana: 245 MW, for Anthropic',
    seats: {
      developer: 'Hut 8, a former bitcoin miner',
      tenant: 'Fluidstack, renting it on to Anthropic',
      lender: 'Bond buyers: $3.25 billion at 6.19%',
    },
    extra: [['Backstop', 'Google, which guarantees the rent']],
    cards: { developer: 'Hut 8', tenant: 'Fluidstack', lender: 'Goldman Sachs' },
    src: 'Hut 8; Data Center Dynamics',
  },
  {
    id: 'polaris',
    tab: 'Polaris Forge',
    name: 'Polaris Forge, North Dakota: 400 MW, for CoreWeave',
    seats: {
      developer: 'Applied Digital, once a host for bitcoin miners',
      partner: 'Macquarie: $5 billion, at 12.75% plus 15% of it',
      tenant: 'CoreWeave: about $11 billion over 15 years',
    },
    cards: { developer: 'Applied Digital', partner: 'Macquarie', tenant: 'CoreWeave' },
    src: 'Applied Digital',
  },
  {
    id: 'frontier',
    tab: 'Frontier',
    name: 'Frontier, Texas: 1.4 GW, for OpenAI',
    seats: {
      developer: 'Vantage',
      tenant: 'Oracle, renting it on to OpenAI',
      lender: 'JPMorgan and MUFG: $38 billion, with a sister site',
      builder: 'Among them Jenbacher: over 500 gas engines',
    },
    cards: { developer: 'Vantage', tenant: 'Oracle', lender: 'JPMorgan, MUFG', builder: 'Jenbacher' },
    src: 'Vantage; Bloomberg; SemiAnalysis',
  },
  {
    id: 'childress',
    tab: 'Childress',
    name: 'Childress, Texas: 750 MW, for Microsoft',
    seats: {
      landowner: 'IREN',
      developer: 'IREN, once a bitcoin miner. It owns the chips too',
      tenant: 'Microsoft: $9.7 billion over five years, 20% up front',
    },
    cards: { landowner: 'IREN', developer: 'IREN', tenant: 'Microsoft' },
    src: 'IREN',
  },
];
