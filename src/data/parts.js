// The campus, layer by layer: what each layer is, who owns it, who pays for it and how
// long it lasts. Wording and figures come from the source notes; the name after a
// figure is the source those notes cite.

// top to bottom, the way the layers lift apart
export const PART_ORDER = ['shell', 'net', 'racks', 'cooling', 'gear', 'onsite', 'grid', 'land'];

export const SCALE = 'The parcel is about 920 metres across. One hall is 81 by 122 metres.';

export const PARTS = {
  shell: {
    label: 'The building',
    sub: 'A low warehouse',
    title: 'The building',
    what: 'A steel frame, wall panels and a roof. Structurally it is simpler than a high-rise.',
    body: [
      'This part goes up fast. What is slow, and costly, is everything that goes in and around it: electrical work alone is 45% to 70% of construction cost.',
      'The floor has to carry about 1.5 tonnes per rack.',
    ],
    facts: [
      ['Owned by', 'The project company, which is the landlord'],
      ['Paid for with', 'Equity, a construction loan, then bonds'],
      ['Building, power and cooling together', 'about $11.3M per MW, 2026 average'],
    ],
    src: 'Global Data Center Hub; HPE; JLL',
    who: ['dpr', 'turner', 'holder', 'mortenson'],
    whoLabel: 'Who builds it',
  },
  net: {
    label: 'The network',
    sub: 'Fiber in, fiber between racks',
    title: 'The network',
    what: 'Fiber from the outside world meets the site’s own in one room. From there it runs over every row.',
    body: [
      'There are two networks. Inside a rack, copper joins 72 GPUs into one machine. Between racks, optical fiber runs through switches to join them into a cluster.',
      'Every optical link needs a laser, and the lasers are in short supply.',
    ],
    facts: [
      ['Owned by', 'The tenant, with the chips'],
      ['Inside the rack', 'Nvidia’s NVLink, on copper'],
      ['Between racks', 'InfiniBand or Ethernet, on fiber'],
    ],
    src: 'Lenovo; TrendForce',
    who: ['arista', 'broadcom', 'nvidia', 'celestica'],
    whoLabel: 'Who makes the switches',
  },
  racks: {
    label: 'Chips and servers',
    sub: 'The tenant’s, not the landlord’s',
    title: 'Chips and servers',
    what: 'About 740 racks, each holding 72 GPUs. This is what the building exists to power and cool.',
    body: [
      'It is 77% of the bill, and usually someone else’s. The tenant buys the racks and installs them. The landlord owns the shell, the power and the cooling.',
      'The clocks do not match. Chips age out in about five years. The power gear under them lasts thirty.',
    ],
    facts: [
      ['Owned by', 'The tenant, or a company that leases them to it'],
      ['Paid for with', 'The tenant’s cash, or a loan against the chips'],
      ['Lasts', 'about 5 years'],
      ['One rack draws', '135 kW'],
    ],
    src: 'Lenovo; Van Nieuwerburgh, Columbia',
    who: ['nvidia', 'foxconn', 'quanta', 'supermicro', 'dell'],
    whoLabel: 'Who makes them',
  },
  cooling: {
    label: 'Cooling plant',
    sub: 'Every watt in comes out as heat',
    title: 'Cooling plant',
    what: 'Chillers outdoors, a loop of water past every hall, and pump units inside that feed the racks.',
    body: [
      'A rack sends about 90% of its heat into liquid and 10% into the room’s air. That liquid runs in a sealed loop: it is filled once, and not used up.',
      'Water is only consumed outdoors, and only at sites that shed their heat by evaporation. The fights over water are about those.',
    ],
    facts: [
      ['Owned by', 'The landlord'],
      ['Heat carried off by liquid', 'about 90%'],
      ['One pump unit in a row serves', 'up to 8 racks'],
    ],
    src: 'Lenovo; Supermicro',
    who: ['vertiv', 'schneider', 'trane', 'carrier', 'nvent'],
    whoLabel: 'Who makes chillers and pump units',
  },
  gear: {
    label: 'Power gear',
    sub: 'Transformers, switchgear, backup',
    title: 'Power gear',
    what: 'A transformer steps the voltage down. Switchgear routes it and cuts it off if something shorts. Batteries and generators carry the hall through a power cut.',
    body: [
      'This is the slow part to buy. Quotes for transformers and switchgear run 52 to 150 weeks.',
      'It is also the part that keeps its value: power gear lasts 30 to 35 years, so debt secured on it is the safe kind.',
    ],
    facts: [
      ['Owned by', 'The landlord'],
      ['Lasts', '30 to 35 years'],
      ['Quoted wait', '52 to 150 weeks'],
    ],
    src: 'Terrapin; Van Nieuwerburgh, Columbia',
    who: ['schneider', 'eaton', 'vertiv', 'abb', 'siemens'],
    whoLabel: 'Who makes it',
  },
  onsite: {
    label: 'On-site power',
    sub: 'A gas plant of its own',
    title: 'On-site power',
    what: 'Engines or turbines burning gas from a pipeline, with batteries to steady them. Power without the wait for a grid connection.',
    body: [
      'It costs more per unit of energy than the grid, and that rarely decides it: the dearer power adds only a few cents to an hour of a GPU’s time.',
      'It can be bought, or rented. A power-as-a-service provider owns and runs the plant and sells electricity under a long contract, which keeps the plant off the developer’s books.',
    ],
    facts: [
      ['Owned by', 'The landlord, or a power company under contract'],
      ['Costs, at most', 'about $3,500 per kW'],
      ['Share of new US data centers from 2028', 'over half'],
    ],
    src: 'Dylan Patel, Dwarkesh Podcast; SemiAnalysis',
    who: ['gevernova', 'siemensenergy', 'caterpillar', 'wartsila', 'bloom'],
    whoLabel: 'Who makes the generators',
  },
  grid: {
    label: 'Grid connection',
    sub: 'A substation and a date',
    title: 'Grid connection',
    what: 'A substation that taps the high-voltage line, and the utility’s written promise of megawatts on a date.',
    body: [
      'The promise is the asset. A site is worth what its signed, dated utility agreement says, and lenders underwrite exactly that.',
      'At 100 MW nothing is borrowed: the project builds its own substation.',
    ],
    facts: [
      ['Owned by', 'The landlord, and beyond the fence the utility'],
      ['A connection in a primary market takes', 'over four years'],
      ['The highest-voltage transformers take', '4 to 5 years'],
    ],
    src: 'JLL; TrendForce; Lev',
    who: ['hitachi', 'siemensenergy', 'hyundaielectric', 'hyosung'],
    whoLabel: 'Who makes large transformers',
  },
  land: {
    label: 'The land',
    sub: 'About 130 acres, held by option',
    title: 'The land',
    what: 'A field beside a power line, a gas pipeline and a fiber route. The cheapest layer, and the first one secured.',
    body: [
      'The usual move is an option, not a purchase: a fee to hold the site for a year or two, with the right to buy at an agreed price.',
      'Some owners prefer a long ground lease, or a stake in the project.',
    ],
    facts: [
      ['Owned by', 'The project company, or leased from the landowner'],
      ['Secured with', 'An option'],
    ],
  },
};
