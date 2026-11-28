// What the long steps say while they are scrolled: one line for each thing the picture
// shows, keyed by step and then by the phase the scene reports. A pair is [headline,
// sentence]; a function is handed the scene's readout and returns the pair.

export const READOUTS = {
  routes: {
    plan: ['The plan, on the ground', 'Four halls of 25 MW. Now for where the power comes from.'],
    grid: ['Route A: the grid', 'Build a substation and tap the line. The cheapest power there is, after a long wait.'],
    own: ['Route B: make it yourself', 'A row of gas engines and a bank of batteries. Faster, and dearer.'],
    both: ['Often both', 'Gas first, as a bridge. The grid later.'],
  },
  bill: {
    building: ['$1.13 billion', 'The building, with its power and cooling gear. 113 blocks.'],
    chips: ['$2.8 billion more', 'The racks of chips and servers that go inside it.'],
    both: ['About $4 billion', 'All in. Seven-tenths of it is not the building.'],
  },
  lease: {
    sign: ['Signed', 'A long lease from one tenant. No rent yet.'],
    rent: (r) => [`Year ${r.year}: $${r.rent} million`, 'Rent starts at $144 million a year and rises 3% a year.'],
    total: ['$2.7 billion', 'Fifteen years of rent, from one signature. More than twice what the building costs.'],
  },
  loan: {
    cost: ['$1.13 billion to find', 'The building, before a single chip.'],
    debt: ['$735 million: the loan', '65% of the cost, lent against the lease. It is paid back first.'],
    equity: ['$376 million: the equity partner', 'An infrastructure fund. Its money goes in before the lender’s does.'],
    dev: ['$20 million: the developer', '5% of the equity. The rest of what it brings is the site.'],
  },
  howbuild: {
    start: ['Month 0', 'Both break ground on the same day. One yellow dot is about ten workers.'],
    f0: (r) => [`Month ${r.month}: ground works`, 'The same for both: clearing, trenching, slabs. In the factory, the modules are already being built.'],
    f1: (r) => [`Month ${r.month}: shells`, 'A frame and walls. Both go up fast.'],
    f2: (r) => [`Month ${r.month}: fit-out`, 'One hall is filled piece by piece. The other takes finished modules off trucks.'],
    f3: (r) => [`Month ${r.month}: one is being tested`, 'The factory-built hall is being commissioned. The other is still being fitted out.'],
    ahead: (r) => [`Month ${r.month}: one is live`, 'The factory-built hall is earning rent. The other has months to go.'],
    done: ['Month 22: both are live', 'Eight months apart, for the same hall.'],
  },
  build: {
    start: ['Ground broken', 'The plan is still on the ground.'],
    work: ['1 of 5: site work', 'Clear and level the land. Trench for power, water and fiber. Pour the slabs. The digging is shallow: no basement.'],
    shell: ['2 of 5: the shell', 'A steel frame, wall panels, a roof. This goes up fast.'],
    power: ['3 of 5: the power yard', 'The substation, then transformers, switchgear, batteries and generators.'],
    cool: ['4 of 5: the cooling plant', 'Chillers outdoors, large pipes into the building, pump units feeding the racks.'],
    fit: ['5 of 5: fit-out', 'Cabling and piping to every rack position. Then the racks. The roof is lifted here only so you can see in.'],
    test: ['Commissioning', 'A test at full load, before anyone pays rent.'],
  },
  phases: {
    live1: ['25 MW live', 'Hall 1 of 4 is handed over. Rent: $36 million a year.'],
    live2: ['50 MW live', 'Hall 2 of 4 is handed over. Rent: $72 million a year.'],
    live3: ['75 MW live', 'Hall 3 of 4 is handed over. Rent: $108 million a year.'],
    live4: ['100 MW live', 'All four halls are handed over. Rent: $144 million a year.'],
  },
  tiers: {
    path: ['From grid to rack', 'High voltage in. A transformer steps it down, switchgear routes it, batteries smooth it, and the rack takes it to under one volt at the chip.'],
    t1: ['Tier I', 'One path, and no spares.'],
    t1f: ['Tier I: the transformer is out for repair', 'With one path and no spare, the racks go dark until it is back.'],
    t2: ['Tier II', 'Still one path, with a spare for each part that can be spared.'],
    t2f: ['Tier II: a battery unit fails', 'The spare picks up its load. The racks stay on.'],
    t3: ['Tier III', 'A second path, standing by.'],
    t3f: ['Tier III: the transformer is out for repair', 'Power takes the second path. Any one part can be serviced with the racks running.'],
    t4: ['Tier IV', 'Two paths, both live, each able to carry everything.'],
    t4f: ['Tier IV: the switchgear fails without warning', 'Nothing changes. One fault cannot take the racks down.'],
    ai: ['Some AI halls build less', 'No generators, and a single feed. The saving buys more racks.'],
  },
  racks: {
    empty: ['A row with a gap in it', 'Power, coolant and fiber are already overhead, waiting.'],
    roll: ['A rack arrives', 'Built and tested at the factory: 72 GPUs, about 1.5 tonnes.'],
    power: ['Power', 'About 50 volts DC on a metal bar down the back of the rack.'],
    cool: ['Coolant', 'A cold plate on every chip. Cool liquid in, warm liquid out.'],
    net: ['The network', 'Copper inside the rack. Light between racks.'],
  },
  on: {
    load: ['Run at full load', 'The landlord proves the power and cooling before handing over.'],
    burn: ['Burn-in', 'The tenant runs every GPU flat out, and swaps the ones that fail.'],
    live: ['Live', 'The hall passes. Rent starts today.'],
  },
  split: {
    cost: ['It cost $1.13 billion', 'Loan at the bottom, equity on top.'],
    value: ['Leased, it is worth $2.22 billion', '$144 million a year of rent, sold at a 6.5% yield. The gap is $1.09 billion.'],
    lender: ['The lender: $735 million back', 'Paid first, with its interest. None of the gap is the lender’s.'],
    partner: ['The equity partner: 3.2 times its money', '$376 million in. Its money back, 9% a year, and four-fifths of what is left.'],
    dev: ['The developer: about $250 million', 'On $20 million of its own cash. About $200 million of that is the promote.'],
  },
};
