import { peek, phrase, figure, p, cap, big, rows, bars, list } from './peek.js';

// ---------------------------------------------------------------------------------
// Notes in the margin. A phrase or a figure in a step's card carries a dotted line;
// pointing at it (or tapping it) opens a small card beside the text with the detail
// behind it: the range, the named deals, the fine print. Nothing here is needed to
// follow the story. All of it was gathered on 28 November 2026.
// ---------------------------------------------------------------------------------

const S = {
  semi: (slug, name = 'SemiAnalysis') => [name, `https://newsletter.semianalysis.com/p/${slug}`],
  cbre: ['CBRE', 'https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026'],
  jll: ['JLL', 'https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers.html'],
  jllOutlook: ['JLL', 'https://www.jll.com/en-us/insights/market-outlook/data-center-outlook'],
  alantra: ['Alantra', 'https://www.alantra.com/wp-content/uploads/2025/01/Data-center-activity-2024-vF.pdf'],
  bclp: ['BCLP', 'https://www.bclplaw.com/en-US/events-insights-news/the-rise-of-strategic-joint-ventures-and-alternative-structures-in-data-centre-investment.html'],
  ifr: ['IFR', 'https://www.ifre.com/ifr-awards/2340435/the-metablue-owl-deal-broken-down-off-balance-sheet-gymnastics-24-years-after-enron'],
  brookings: ['Van Nieuwerburgh, Brookings', 'https://www.brookings.edu/wp-content/uploads/2026/09/4c_Van-Nieuwerburgh.pdf'],
  columbia: ['Van Nieuwerburgh, Columbia', 'https://business.columbia.edu/sites/default/files-efs/imce-uploads/Research/Research_Papers/Datacenters-Slide-deck%20v9.pdf'],
  wing: ['Wing', 'https://www.wing.vc/content/how-the-gpu-became-collateral'],
  epoch: ['Epoch AI', 'https://epoch.ai/data/ai-data-centers'],
  uptime: ['Uptime Institute', 'https://uptimeinstitute.com/tiers'],
  utilityDive: ['Utility Dive', 'https://www.utilitydive.com/news/5-year-waits-and-rising-costs-how-demand-is-redefining-the-gas-turbine-mar/'],
  powerEng: ['Power Engineering', 'https://www.power-eng.com/gas/data-center-power-crunch-lifts-engines-aeroderivatives-into-larger-role/'],
  trendforceInp: ['TrendForce', 'https://trendforce.com/news/2026/08/06/news-inp-shortage-emerges-as-ai-optical-interconnect-bottleneck/'],
  coreweave: ['CoreWeave', 'https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-Landmark-8-5-Billion-Financing-Facility-Achieving-First-Investment-Grade-Rated-GPU-backed-Financing/default.aspx'],
  crusoe: ['Crusoe', 'https://www.crusoe.ai/resources/newsroom/crusoe-blue-owl-capital-and-primary-digital-infrastructure-enter-joint-venture'],
  hut8: ['Hut 8', 'https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project'],
  microsoft: ['Microsoft', 'https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/'],
  rmi: ['RMI', 'https://rmi.org/app/uploads/dlm_uploads/2026/11/data_centers_and_ll_naruc_2026.pdf'],
};

/** step id, the words (or the label of a figure) the note hangs on, and what it says. */
const NOTES = [
  // ---------- 01 the market ----------
  ['market', 'had 10.8 MW left to lease', () => ({
    title: 'A market with no room',
    body: [
      rows([
        ['Empty space in the main US markets, first half of 2026', '1.4%'],
        ['Capacity under construction that already has a tenant', '80.4%'],
        ['Rents for 10 MW and up, in a year', 'up 6.7%'],
      ]),
      cap('Lenders now lend almost only against buildings that are leased before they are built.'),
    ],
    src: [S.cbre],
  })],
  // ---------- 02 find ----------
  ['find', 'old industrial site', () => ({
    title: 'Sites that had power already',
    body: [
      list([
        ['Memphis, Tennessee', 'xAI', 'A disused factory, turned into the first Colossus cluster in 122 days.'],
        ['Lake Mariner, New York', 'TeraWulf', 'A bitcoin mine, now leased to Fluidstack for $6.7 billion over ten years.'],
        ['Childress, Texas', 'IREN', 'A bitcoin mine of 750 MW, now building for Microsoft on a $9.7 billion contract.'],
        ['Ellendale, North Dakota', 'Applied Digital', 'A mining host turned landlord: 400 MW leased to CoreWeave for about $11 billion.'],
      ]),
    ],
    src: [S.semi('elon-is-doing-it-again-spacex-will'), ['Yahoo Finance', 'https://finance.yahoo.com/news/iren-signs-microsoft-9-7-132523930.html']],
  })],
  // ---------- 03 audit ----------
  ['audit', 'The community will not fight it', () => ({
    title: 'How much is really being stopped',
    body: [
      rows([
        ['Local moratoriums in the United States', 'more than 300'],
        ['Planned capacity inside their boundaries', 'about 20 GW'],
        ['Capacity actually delayed', '1.5 GW'],
        ['Ballot measures on 3 November 2026', '40 of 41 against'],
      ]),
      cap('SemiAnalysis’s count, September 2026: the bans are many, and mostly where little was planned. The votes came after it.'),
    ],
    src: [S.semi('everyone-says-datacenter-moratoriums'), ['Industrial Info', 'https://www.industrialinfo.com/iirenergy/industry-news/article/data-center-ballot-measures-pass-by-wide-margins-in-dozens-of-communities--364689']],
  })],
  ['audit', 'Water and cooling', () => ({
    title: 'How much water',
    body: [
      big('346 million gallons a year', 'is what xAI’s Colossus 2 uses at 400 MW, by SemiAnalysis’s estimate.'),
      p('It sets that beside the water behind the burgers sold by two and a half In-N-Out restaurants. The sealed loop to the chips uses none up: the water goes where heat is dumped outdoors by evaporation.'),
    ],
    src: [S.semi('from-tokens-to-burgers-a-water-footprint')],
  })],
  // ---------- 05 the power paper ----------
  ['paper', 'about 474 GW of requests', () => ({
    title: 'A queue far larger than the grid',
    body: [
      bars([
        ['Asking to connect', 474, 'in Texas', '474 GW'],
        ['The most Texas has ever drawn', 85, 'at once', '85 GW'],
        ['Approved', 1, 'in twelve months', 'about 1 GW'],
      ]),
      cap('Most requests are placeholders. Of 410 GW in the queue in April 2026, SemiAnalysis judged 311 GW to be phantom: the same project filed in several places.'),
    ],
    src: [['POWER', 'https://www.powermag.com/texas-audit-could-delay-49-8-gw-of-data-center-load-cost-projects-up-to-15-billion/'], S.semi('stop-saying-half-of-2026-us-datacenter'), S.semi('how-ai-labs-are-solving-the-power')],
  })],
  ['paper', 'over four years on average', () => ({
    title: 'How long the grid takes',
    body: [
      rows([
        ['A connection in a primary market, on average', 'over 4 years'],
        ['In several US metros', '7 to 10 years'],
        ['A new power plant, from request to running', 'about 5 years'],
        ['Firm capacity the US grid adds a year', 'about 15 GW'],
        ['US data center capacity due in 2027', '38 GW'],
      ]),
      cap('The last two lines are why so many sites now make their own power.'),
    ],
    src: [S.jllOutlook, S.semi('us-grid-constraints-towards-40gw'), S.semi('stop-saying-half-of-2026-us-datacenter')],
  })],
  // ---------- 06 grid, or your own ----------
  ['routes', 'gas first, as a bridge', () => ({
    title: 'Ways to make your own power',
    body: [
      rows([
        ['Gas engines', '$1,700 to $2,000 a kW. Running about 20 months after the order'],
        ['Rebuilt jet-engine turbines', '$1,700 to $2,000 a kW. About 15 months'],
        ['New jet-derived turbines', 'About 40 months'],
        ['Large gas turbines', '$1,500 to $1,800 a kW. Over 5 years'],
        ['Fuel cells', '$3,000 to $4,000 a kW. As little as 90 days'],
        ['Solar and wind', 'Only when the weather allows. Batteries store power, they do not make it'],
        ['Nuclear, geothermal, hydro', 'Steady, but later, or only in certain places'],
      ]),
      cap('The first five burn gas. Prices are SemiAnalysis’s, from December 2025.'),
    ],
    src: [S.semi('how-ai-labs-are-solving-the-power'), S.powerEng, S.utilityDive],
  })],
  ['routes', 'over half of new American data centers', () => ({
    title: 'On-site power becomes the default',
    body: [
      rows([
        ['Generating equipment on firm order for US data centers', '75 GW'],
        ['Running on site-made power by the end of 2026', 'about 3 GW'],
        ['Generation built for one 1.4 GW campus in Texas', '2.3 GW'],
      ]),
      p('With no grid behind it, a site needs spare engines. That Texas campus, for OpenAI and Oracle, is fitting over five hundred gas engines: two-thirds more capacity than its racks will draw.'),
    ],
    src: [S.semi('what-is-so-hard-about-behind-the'), S.semi('us-grid-constraints-towards-40gw')],
  })],
  ['routes', '$100 to $165', () => ({
    title: 'Dearer, and it rarely decides it',
    body: [
      p('Power from your own gas plant costs up to twice what a large customer pays the grid. Against what the chips earn, it is small.'),
      rows([
        ['A plant for 1 GW, with no grid connection', 'about $5 billion'],
        ['Inference revenue that pays it back', '20 days'],
        ['Extra cost of on-site power per GPU-hour', 'a few cents'],
      ]),
    ],
    src: [S.rmi, S.semi('what-is-so-hard-about-behind-the'), ['Dwarkesh Podcast', 'https://www.dwarkesh.com/p/dylan-patel']],
  })],
  // ---------- 07 permits ----------
  ['permits', 'The state: an air permit', () => ({
    title: 'The line at 250 tons',
    body: [
      p('A plant that emits 250 tons of nitrogen oxides a year falls under the federal government’s strictest review. Clean gas engines reach that at about 259 MW.'),
      p('Oracle’s Project Jupiter, in New Mexico, asked for a cap of 248.90 tons, and had to redesign around fuel cells to stay under it.'),
      cap('In September 2026 Texas stopped issuing new air permits to data centers while it audits them.'),
    ],
    src: [S.semi('what-is-so-hard-about-behind-the'), S.semi('the-datacenter-backlash-goes-bipartisan')],
  })],
  // ---------- 08 the parties ----------
  ['parties', 'Everyone else brings money', () => ({
    title: 'What each brings, and gets',
    body: [
      rows([
        ['Developer', 'Brings the site, the power and the permits. Gets a fee, a small share, and the promote'],
        ['Equity partner', 'Brings the risky early money. Gets most of the ownership'],
        ['Tenant', 'Brings a long lease, its credit, and usually its own chips. Gets capacity on a date'],
        ['Lender', 'Brings most of the build cost, once the lease is signed. Gets interest, paid first'],
        ['Builders', 'Bring the building. Get their margins'],
        ['Landowner', 'Brings the site. Gets a price, a rent or a stake'],
      ]),
    ],
  })],
  ['parties', 'the lender’s arrives fifth', () => ({
    title: 'Why money moves before a tenant signs',
    body: [
      p('It is chicken and egg. A tenant only signs when it believes power will arrive on a date, and that belief costs deposits and design work. The equity partner breaks the loop, and is paid well for it.'),
      p('The simplest version skips nearly all of this: sell the powered, permitted site to a larger developer.'),
    ],
  })],
  ['parties', 'Spent before a tenant signs', () => ({
    title: 'What is at risk without a tenant',
    body: [
      rows([
        ['At 100 MW', '$55 million to $110 million'],
        ['One 25 MW phase', '$14 million to $28 million'],
        ['The option and the utility’s study', 'a few million'],
      ]),
      cap('Arithmetic on SemiAnalysis’s 5% to 10%, taking project capital to mean the building. Only the first two steps are priced in millions. Everything after needs an infrastructure fund.'),
    ],
    src: [S.semi('datacenters-2027-the-year-of-acceleration')],
  })],
  // ---------- 09 the lease ----------
  ['lease', 'what a lender will lend against', () => ({
    title: 'The tenant’s credit rating',
    body: [
      rows([
        ['Microsoft', 'Aaa / AAA'],
        ['Alphabet', 'Aa2 / AA+'],
        ['Amazon', 'A1 / AA'],
        ['Meta', 'Aa3 / AA−, outlook negative'],
        ['Oracle', 'Baa2 / BBB−: one step above junk'],
        ['CoreWeave', 'Ba3 / B+: junk'],
        ['Anthropic', 'BB+ from one small agency'],
        ['OpenAI, Nebius, Crusoe, Fluidstack', 'not rated'],
      ]),
      cap('Moody’s, then S&P, in November 2026. S&P cut Oracle in July and turned negative on Meta in October, both over what they are spending on AI.'),
    ],
    src: [['Fortune', 'https://fortune.com/2026/09/18/sp-kept-oracle-investment-grade-its-own-numbers-dont-support-that-call/'], ['Business Today', 'https://www.businesstoday.com.my/2026/10/31/meta-faces-negative-rating-outlook-as-ai-investments-mount/']],
  })],
  ['lease', 'about $100 to $150 a kilowatt a month', () => ({
    title: 'Leases that were signed',
    body: [
      list([
        ['Applied Digital to CoreWeave', '400 MW', 'About $11 billion over roughly 15 years, in North Dakota.'],
        ['Hut 8 to Fluidstack', '245 MW', '$7.0 billion over 15 years in Louisiana, for Anthropic, with Google standing behind the rent.'],
        ['TeraWulf to Fluidstack', '168 MW', 'About $9.5 billion over 25 years, in Texas.'],
        ['Hut 8 to Nvidia', '352 MW, twice', '$9.8 billion each over 15 years: about $155 a kilowatt a month.'],
      ]),
      cap('The last rate is arithmetic on the reported totals.'),
    ],
    src: [['Data Center Dynamics', 'https://www.datacenterdynamics.com/en/news/hut-8-signs-245mw-capacity-deal-with-fluidstack-as-part-of-multi-gigawatt-partnership-with-anthropic'], S.semi('nvidias-backstop-universe-heads-i')],
  })],
  ['lease', '10 to 15 years', () => ({
    title: 'Read the firm term, not the headline',
    body: [
      rows([
        ['AI leases, firm', '4 to 6 years'],
        ['Traditional leases', '10 to 15 years'],
        ['Pre-leases, as SemiAnalysis describes them', '15 to 20 years'],
      ]),
      p('All three can be true. Meta’s lease on its Hyperion campus is a four-year first term, with options to extend to 2049. It can hand back some or all of the campus at each renewal.'),
    ],
    src: [S.columbia, S.semi('datacenters-2027-the-year-of-acceleration'), ['Meta', 'https://about.fb.com/news/2025/10/meta-blue-owl-capital-develop-hyperion-data-center/']],
  })],
  // ---------- 10 landlord or neocloud ----------
  ['models', 'A landlord owns the powered building', () => ({
    title: 'Who is who, on two real sites',
    body: [
      cap('Abilene, Texas: 1.2 GW'),
      rows([
        ['Lancium', 'owns the land, manages the power'],
        ['Crusoe', 'designs, builds and operates'],
        ['Blue Owl, Primary Digital', 'fund it and co-own it'],
        ['JPMorgan', 'lent $2.3 billion, then $7.1 billion'],
        ['Oracle', 'the tenant'],
        ['OpenAI', 'Oracle’s customer'],
      ]),
      cap('River Bend, Louisiana: 245 MW'),
      rows([
        ['Hut 8', 'builds and owns'],
        ['Fluidstack', 'the tenant: installs and runs the chips'],
        ['Anthropic', 'Fluidstack’s customer'],
        ['Google', 'guarantees the rent'],
      ]),
    ],
    src: [S.crusoe, ['Bloomberg', 'https://www.bloomberg.com/news/articles/2025-05-22/jpmorgan-leads-7-1-billion-loan-for-blue-owl-tied-data-center'], S.hut8],
  })],
  ['models', 'A neocloud owns the chips too', () => ({
    title: 'Five neoclouds, five starting points',
    body: [
      list([
        ['CoreWeave', 'chips first', 'Owns GPUs and mostly leases its buildings. 1.7 GW live, 4.6 GW contracted, and $35 billion of debt.'],
        ['Crusoe', 'power first', 'Began by generating electricity at oil fields. Builds its own campuses and its own power gear. Over 6 GW contracted.'],
        ['Fluidstack', 'the tenant in the middle', 'Leases powered buildings from others and runs the chips for a lab, with Google behind its rent.'],
        ['Nebius', 'built abroad', 'Out of Yandex’s Dutch parent. Over 4 GW contracted, much of it for Microsoft and Meta.'],
        ['Nscale', 'the caution', 'Microsoft walked from its UK site over grid delay, then declined to expand in Texas.'],
      ]),
    ],
    src: [['Baxtel', 'https://baxtel.com/news/coreweave-tops-1-7gw-active-power-as-backlog-reaches-132-5b'], ['SiliconANGLE', 'https://siliconangle.com/2026/09/17/ai-data-center-builder-crusoe-valued-at-30-9b-in-3-9b-round/'], ['The Next Web', 'https://thenextweb.com/news/microsoft-rejects-nscale-texas-option']],
  })],
  ['models', 'sells computing', () => ({
    title: 'How well they run what they sell',
    body: [
      p('SemiAnalysis tests GPU clouds and ranks them. Its September 2026 list:'),
      rows([
        ['Platinum', 'CoreWeave, Nebius'],
        ['Gold', 'Google Cloud, Oracle'],
        ['Silver', 'Lambda, Microsoft Azure, Firmus, TensorWave, GMI'],
        ['Bronze', 'Amazon, Together, Crusoe and seven more'],
      ]),
      cap('Crusoe fell two tiers in a year. Building fast and running a cloud well are different skills.'),
    ],
    src: [S.semi('clustermax-30-the-industry-standard')],
  })],
  // ---------- 11 the bill ----------
  ['bill', 'Building, power and cooling, per MW', () => ({
    title: 'Inside the building’s bill',
    body: [
      rows([
        ['Electrical gear, per MW', '$3.7 million to $4.0 million'],
        ['Of which the battery system', '$1.2 million'],
        ['The same megawatt built in China', 'under $3 million'],
      ]),
      cap('And what goes inside: SemiAnalysis puts the servers at about $37 million a megawatt. One rack of Nvidia’s next generation is estimated at $7.8 million.'),
    ],
    src: [S.semi('inside-the-800vdc-revolution-part'), S.semi('we-visited-chinas-stargate-in-inner'), S.semi('ai-value-capture-the-shift-to-model')],
  })],
  ['bill', 'a different party usually pays for them', () => ({
    title: 'Who owns what, and for how long',
    body: [
      rows([
        ['Land, grid connection, building, power and cooling', 'The landlord. Power gear lasts 30 to 35 years'],
        ['Chips and servers', 'The tenant, or a company that leases them to it. About 5 years'],
        ['The lease', 'Firm for 4 to 6 years in AI. 10 to 15 traditionally'],
        ['The debt', 'On Meta’s Hyperion campus, 24 years'],
      ]),
      cap('The clocks do not match. Chips age out in five years, the tenant can leave every four, and the debt runs to 2049.'),
    ],
    src: [S.columbia, S.brookings],
  })],
  // ---------- 12 the loan ----------
  ['loan', '60% to 80% of the building’s cost', () => ({
    title: 'What a lender offers, by tenant',
    body: [
      rows([
        ['Leased to a top-rated tenant', 'Up to 85% of cost, at about 2 points over the benchmark rate'],
        ['Leased to a weaker one', '70% to 80%, and 2 to 3 points dearer'],
        ['From private credit, not a bank', 'A further 1.5 to 2 points'],
        ['The usual term', '4 years, with two one-year extensions'],
      ]),
    ],
    src: [S.jll, ['White & Case', 'https://debtexplorer.whitecase.com/explorer/charticle/print/3696377'], ['Bloomberg', 'https://www.bloomberg.com/news/articles/2025-09-04/banks-ready-38-billion-of-debt-for-data-centers-tied-to-oracle']],
  })],
  ['loan', 'Lenders check three things', () => ({
    title: 'Loans that were made',
    body: [
      list([
        ['Hyperion, Louisiana', '$27.3 billion', 'Bonds at 6.58% to 2049, rated A+ on Meta’s lease. PIMCO bought about $18 billion of them. Blue Owl owns 80%, Meta 20%.'],
        ['Frontier and Lighthouse', '$38 billion', 'Two campuses Vantage is building for Oracle and OpenAI. Led by JPMorgan and MUFG, at about 2.5 points over the benchmark.'],
        ['Abilene, Texas', '$9.4 billion', 'Two JPMorgan construction loans, inside a $15 billion venture of Crusoe, Blue Owl and Primary Digital.'],
        ['Saline, Michigan', '$14 billion', 'Bonds at 7.5% to 2045 for a campus Oracle will lease. PIMCO took about $10 billion.'],
      ]),
    ],
    src: [S.ifr, ['Bloomberg', 'https://www.bloomberg.com/news/articles/2025-09-04/banks-ready-38-billion-of-debt-for-data-centers-tied-to-oracle'], S.crusoe, ['The Next Web', 'https://thenextweb.com/news/oracle-data-centre-16-billion-financing-stargate']],
  })],
  // ---------- 13 the slow parts ----------
  ['gear', 'Transformers and switchgear, quoted', () => ({
    title: 'The waits, in 2026',
    body: [
      bars([
        ['Large gas turbines', 62, '', 'over 5 years'],
        ['The largest transformers', 48, '', 'up to 4 years'],
        ['Jet-derived turbines', 40, '', '40 months'],
        ['Gas engines', 24, '', 'up to 2 years'],
        ['Switchgear', 21, '', '1 to 2 years'],
        ['Backup generators', 18, '', '70 to 90 weeks'],
        ['Chillers', 15, '', '12 to 18 months'],
        ['Fuel cells', 3, '', '90 days'],
      ]),
      cap('Before the pandemic, switchgear took about 24 weeks.'),
    ],
    src: [S.utilityDive, ['Reuters', 'https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots'], ['Pipeline & Gas Journal', 'https://pgjonline.com/news/2026/september/dash-for-small-gas-turbines-set-to-impact-data-center-costs']],
  })],
  ['gear', 'a place in a factory’s queue', () => ({
    title: 'How long the queues are',
    body: [
      rows([
        ['GE Vernova', '122 GW of turbines ordered or reserved, and slots sold for 2032'],
        ['Siemens Energy', 'About 60 GW. Booked out to 2028'],
        ['Mitsubishi', '35 GW of large turbines on order'],
        ['Caterpillar', 'Large engines booked to 2029'],
      ]),
      cap('All four are adding factories in the United States, as are the transformer makers. Most open between 2026 and 2028.'),
    ],
    src: [['GE Vernova', 'https://www.sec.gov/Archives/edgar/data/0001996810/000199681026000162/gev3q2026form8-k10282026.pdf'], ['S&P Global', 'https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/063026-siemens-energy-lifts-global-gas-turbine-outlook-on-data-center-demand'], ['Baxtel', 'https://baxtel.com/news/caterpillar-ramps-engine-and-turbine-output-as-data-center-orders-reach-2029']],
  })],
  // ---------- 14 on site, or in a factory ----------
  ['howbuild', '18 to 24 months', () => ({
    title: 'Faster still',
    body: [
      list([
        ['Tents', 'Meta', 'Eight of them stood at its Prometheus site in Ohio about nine months after it was announced. The first permanent buildings there took two to three years.'],
        ['An old building', 'xAI', 'Its first Colossus cluster went into a disused factory in Memphis in 122 days.'],
        ['A bitcoin mine', 'many', 'Mines already have the power. TeraWulf, Cipher, IREN and Core Scientific are all converting theirs.'],
      ]),
      cap('The 18 to 24 months does not count permits: another 12 to 13 months, and they cannot overlap.'),
    ],
    src: [S.semi('the-wild-wild-west-of-lego-datacenters'), S.semi('elon-is-doing-it-again-spacex-will')],
  })],
  ['howbuild', 'about 12,000 hours of skilled labor', () => ({
    title: 'The hours, and who works them',
    body: [
      bars([
        ['Built on site', 12000, 'hours a megawatt', '12,000'],
        ['From a factory', 4500, 'hours a megawatt', '4,500'],
      ]),
      rows([
        ['A 50 MW hall, fitted out on site', '600,000 hours, 300 workers at the peak'],
        ['Electricians’ share of all hours', '30% to 40%'],
        ['Workers at Abilene at its peak', 'over 9,000'],
      ]),
      cap('Crusoe raised wages 30% to keep them. The trade takes four to five years to learn.'),
    ],
    src: [S.semi('the-wild-wild-west-of-lego-datacenters')],
  })],
  ['howbuild', 'finished modules', () => ({
    title: 'Who builds this way',
    body: [
      list([
        ['Crusoe', 'Spark', 'Whole small data centers from a 352,000 square foot factory in Colorado, delivered in as little as three months.'],
        ['Amazon', 'Houdini', 'Factory-built sections that cut the fitting of a data hall from 15 weeks to two or three.'],
        ['Fluidstack', '', 'Prefabricated modules, aiming to build a site in about six months.'],
        ['Meta', 'tents', 'Not modules, but the same wish: a shell that takes weeks, not years.'],
      ]),
      cap('SemiAnalysis tracks 61 GW of modular capacity across more than a thousand sites.'),
    ],
    src: [S.semi('the-wild-wild-west-of-lego-datacenters'), ['Crusoe', 'https://crusoe.ai/resources/newsroom/crusoe-announces-new-manufacturing-facility-to-produce-modular-ai-factories'], ['SiliconANGLE', 'https://siliconangle.com/2026/07/21/ai-data-center-builder-fluidstack-raises-830m-7-5b-valuation/']],
  })],
  // ---------- 15 the build ----------
  ['build', 'Each hall at Crusoe’s Abilene campus', () => ({
    title: 'How fast the fastest were',
    body: [
      bars([
        ['A usual build', 21, 'ground to ready', '18 to 24 months'],
        ['Abilene', 15, 'first two buildings', '15 months'],
        ['Galaxy, Inner Mongolia', 10.5, '120 MW', '10 to 11 months'],
        ['Colossus 2', 7.7, 'land to first cluster', '233 days'],
        ['Colossus 1', 4, 'in an old factory', '122 days'],
      ]),
      cap('The Chinese site had 3,000 to 4,000 workers on it: three to five times an American one of its size.'),
    ],
    src: [S.epoch, S.semi('we-visited-chinas-stargate-in-inner'), S.semi('the-wild-wild-west-of-lego-datacenters')],
  })],
  // ---------- 16 tiers ----------
  ['tiers', 'graded in four tiers', () => ({
    title: 'The four tiers',
    body: [
      rows([
        ['Tier I', 'Basic. Must shut down for repairs. About 29 hours a year'],
        ['Tier II', 'Spare parts, one path. About 22 hours'],
        ['Tier III', 'Any part can be serviced while running. About 1.6 hours'],
        ['Tier IV', 'Any single fault is survived. About 26 minutes'],
      ]),
      cap('The hours are the ones always quoted. The Uptime Institute, which sets the tiers, says they are no longer considered relevant. On cost, one estimate has Tier III at 15% to 25% over Tier II.'),
    ],
    src: [S.uptime, ['TechTarget', 'https://www.techtarget.com/searchdatacenter/tip/What-data-center-Tier-levels-can-and-cannot-tell-you-about-uptime']],
  })],
  ['tiers', 'less backup than the top tiers ask for', () => ({
    title: 'What the largest AI halls built',
    body: [
      list([
        ['Microsoft', 'Fairwater', 'No generators, no battery rooms and a single feed to its GPUs. It leans on a strong grid, and calls it four nines of uptime at the cost of three.'],
        ['Crusoe', 'Abilene', 'The gas turbines that powered the site before the grid arrived are its backup. No diesel.'],
        ['Meta', 'Prometheus', 'Batteries in the racks and on the site. A tracker found three small diesel generators.'],
      ]),
      cap('It is not the rule. 97% of American data centers still have a conventional battery system.'),
    ],
    src: [S.microsoft, ['Crusoe', 'https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center'], S.epoch, S.semi('inside-the-800vdc-revolution-part')],
  })],
  // ---------- 17 phases ----------
  ['phases', 'tested at full load', () => ({
    title: 'Five levels of testing',
    body: [
      rows([
        ['1', 'Each machine is tested at its factory'],
        ['2', 'Checked again when it arrives and is installed'],
        ['3', 'Switched on, alone'],
        ['4', 'Each system run under load'],
        ['5', 'Everything together, with failures staged: the grid lost, a generator down, the cooling cut'],
      ]),
      cap('The racks are not there yet. Heaters called load banks stand in for them, drawing the same power and making the same heat.'),
    ],
    src: [['JLL', 'https://www.jll.com/en-de/guides/do-you-know-the-seven-stages-of-data-center-commissioning']],
  })],
  // ---------- 18 chips ----------
  ['chips', 'Nvidia decides who gets supply', () => ({
    title: 'What is known about the line',
    body: [
      p('Nvidia publishes no rule. Its chief executive has said only: “We allocate fairly.”'),
      rows([
        ['Racks the five largest American buyers took in 2025', 'about 70%'],
        ['What Nvidia has itself committed to suppliers', '$390 billion'],
        ['Racks to be built in 2026', '65,000 to 70,000'],
        ['One rack of the newest generation, estimated', '$7.8 million'],
      ]),
      cap('It has booked one server maker’s entire factory through 2026.'),
    ],
    src: [['Fortune', 'https://fortune.com/2024/02/21/nvidia-earnings-ceo-jensen-huang-gpu-demand-supply-allocate-fairly/'], ['Futurum', 'https://futurumgroup.com/?p=98250'], ['Tom’s Hardware', 'https://www.tomshardware.com/desktops/servers/nvidia-books-entire-server-plant-capacity-through-2026-pushing-out-other-potential-customers-to-build-blackwell-and-rubin-ai-servers']],
  })],
  ['chips', 'the customer behind the contract', () => ({
    title: 'One borrower, four prices',
    body: [
      cap('What CoreWeave pays over the benchmark rate, by whose contract backs the loan'),
      bars([
        ['Meta', 2.25, '', '2.25 points'],
        ['OpenAI', 4.0, '', '4.00'],
        ['Two below investment grade', 4.5, '', '4.50'],
        ['Unrated customers', 5.5, '', '5.50'],
      ]),
      rows([
        ['A chip loan covers', '70% to 80% of the chips’ cost'],
        ['Customers prepay', '15% to 25%. On a one-year rental, up to all of it'],
      ]),
      cap('Its own unsecured bonds cost about 10%. The Meta-backed loan is fixed at 5.9%.'),
    ],
    src: [S.coreweave, S.wing, S.semi('nvidia-gpu-debt-backstop-unleashes')],
  })],
  ['chips', 'it is chips and memory', () => ({
    title: 'What ran short, and when',
    body: [
      rows([
        ['March 2026', '“Power is no longer the binding constraint; accelerator silicon supply is”'],
        ['July', 'Financing'],
        ['October', 'Power “broadly solved”. Memory and the most advanced chips bind'],
      ]),
      cap('SemiAnalysis’s reading through the year. AI takes just under 60% of TSMC’s most advanced output in 2026, and 86% in 2027.'),
    ],
    src: [S.semi('the-great-ai-silicon-shortage'), S.semi('datacenters-2027-the-year-of-acceleration')],
  })],
  // ---------- 19 racks ----------
  ['racks', 'the lasers are short', () => ({
    title: 'What the network takes',
    body: [
      rows([
        ['Optical modules for a cluster of 18,000 GPUs', 'about 46,000'],
        ['Lasers in each', 'four or eight'],
        ['The network’s share of a cluster’s cost', 'about 15%'],
        ['Lumentum’s laser output', 'sold through 2027'],
        ['The wait for fiber cable', 'up to a year'],
      ]),
      cap('The largest buyers lock supply years ahead. Meta’s agreement with Corning, for fiber, is worth up to $6 billion.'),
    ],
    src: [S.semi('co-packaged-optics-cpo-book-scaling'), S.trendforceInp, ['Tom’s Hardware', 'https://www.tomshardware.com/tech-industry/ai-data-centers-are-consuming-fiber-optic-cable-faster-than-suppliers-can-make-it']],
  })],
  // ---------- 20 switched on ----------
  ['on', 'every GPU is burned in', () => ({
    title: 'Bringing a cluster up',
    body: [
      rows([
        ['To bring up one rack of 72 GPUs', '9 hours to several days'],
        ['GPUs CoreWeave brings into service', 'about 10,000 a week'],
        ['Kinds of failure Nvidia documents for one GPU', '172'],
      ]),
      cap('On one 54-day run on older chips, Meta counted 419 GPU server failures.'),
    ],
    src: [S.semi('clustermax-30-the-industry-standard')],
  })],
  ['on', 'What a megawatt has to earn a year', () => ({
    title: 'What it has to earn',
    body: [
      p('One economist priced the American build-out to 2032 at $10.3 trillion. For a 10% return it must take in about $3.7 trillion a year by then.'),
      rows([
        ['That, per GPU, per hour, at 80% use', 'about $6.90'],
        ['What a GPU rents for on a five-year contract', '$4.50 to $4.60'],
        ['What it costs its owner to run', 'about $2.69'],
      ]),
      cap('The first is the test. The second and third are SemiAnalysis’s figures for Nvidia’s current chip. The two may be measured on different bases.'),
    ],
    src: [S.brookings, S.semi('nvidias-backstop-universe-heads-i'), S.semi('ai-value-capture-the-shift-to-model')],
  })],
  // ---------- 21 who makes the money ----------
  ['split', 'worth more than it cost to build', () => ({
    title: 'What real deals look like',
    body: [
      rows([
        ['Yearly rent as a share of cost, sector estimate', '8% to 10%'],
        ['Digital Realty expects, on what it is building', '11.4%'],
        ['The yield buyers accept', '5.5% to 7%'],
        ['Blackstone, buying 13 buildings leased to Amazon', '7.0%'],
      ]),
      cap('This page’s example earns 12.7% on cost and sells at 6.5%: generous on the first count. That is why its gap is so wide.'),
    ],
    src: [['RCLCO', 'https://www.rclco.com/publication/data-center-pipeline-boom-or-bubble/'], S.alantra, ['Pulse 2.0', 'https://pulse2.com/blackstone-digital-infrastructure-trust-announces-5-billion-aws-data-center-transaction']],
  })],
  ['split', 'called the promote', () => ({
    title: 'The usual terms',
    body: [
      rows([
        ['Development fee', '4% to 5% of the build cost'],
        ['What the fund must earn before the developer’s bonus', '8% to 12% a year'],
        ['The bonus share, the promote', 'about 20% of what is left'],
        ['What the operator usually owns', '20% to 25%'],
      ]),
      cap('In the largest deals the split is simpler: Blue Owl 80%, Meta 20%, at Hyperion. BlackRock 80%, Meta 20%, at El Paso.'),
    ],
    src: [S.alantra, S.bclp],
  })],
  ['split', 'Equity partner: $376 million in', () => ({
    title: 'The split, line by line',
    body: [
      rows([
        ['Sold for', '$2,215 million'],
        ['The loan, repaid', '$735 million'],
        ['The equity’s own money back', '$396 million'],
        ['9% a year on it, for two years', '$74 million'],
        ['Left over', '$1,010 million'],
        ['The developer’s 20% promote', '$202 million'],
        ['The rest, by ownership: 95% and 5%', '$768 million and $40 million'],
      ]),
      cap('So the partner takes about $840 million of profit, and the developer about $250 million.'),
    ],
  })],
  ['split', 'the developer makes $31 million', () => ({
    title: 'What could go wrong',
    body: [
      rows([
        ['Hyperion’s bonds, at their low in 2026', '91 cents on the dollar'],
        ['Data center bonds sold this year that are rated junk', '$37 billion of $80 billion'],
        ['Capacity SemiAnalysis sees at risk of standing surplus by the end of 2028', 'about 10 GW'],
      ]),
      p('If demand falls short, a hyperscaler moves work back into buildings it owns. Leased sites empty first, and the loss lands on the landlord and its lenders.'),
    ],
    src: [['Forbes', 'https://www.forbes.com/sites/giacomotognini/2026/10/16/why-debt-laden-neoclouds-could-become-a-trillion-dollar-wework-20/'], S.semi('datacenters-2027-the-year-of-acceleration'), S.brookings],
  })],
];

export function initPeeks() {
  const missed = [];
  for (const [step, words, make] of NOTES) {
    const root = document.getElementById(`step-${step}`);
    const target = figure(root, words) || phrase(root, words);
    if (target) peek(target, make);
    else missed.push(`${step}: ${words}`);
  }
  if (import.meta.env.DEV && missed.length) console.warn('Notes with nothing to hang on:', missed);
  return { count: NOTES.length - missed.length, missed };
}
