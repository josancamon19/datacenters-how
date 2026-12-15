import { peek, phrase, figure, p, cap, big, rows as figures, pairs, bars, cols, list } from './peek.js';

// a table of figures, unless what is on the right is a sentence: then it is set as text
const rows = (items) => (items.some(([, value]) => value.length > 30) ? pairs(items) : figures(items));

// ---------------------------------------------------------------------------------
// Notes in the margin. A phrase or a figure in a step's card carries a dotted line;
// pointing at it (or tapping it) opens a small card beside the text with the detail
// behind it: the range, the named deals, the fine print. Nothing here is needed to
// follow the story. Gathered on 28 November 2026, and added to on 15 December.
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
  queues: ['Berkeley Lab', 'https://emp.lbl.gov/queues'],
  buildOption: ['Build', 'https://build.inc/insights/data-center-land-option-agreement-power-validation'],
  foley: ['Foley', 'https://www.foley.com/insights/publications/2026/05/data-center-development-series-series-introduction-transaction-structuring/'],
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
  // ---------- the hunt ----------
  ['search', 'new power plants get connected quickly', () => ({
    title: 'What makes a market worth the hunt',
    body: [
      rows([
        ['A new power plant, from request to running, if finished in 2025', '61 months'],
        ['The same, ten years earlier', '36 months'],
      ]),
      p('That is the national middle, and regions differ by years. Where plants connect fast, a utility can promise energy sooner. Better still is a grid that already sends power out: the plants exist, and want a buyer nearby.'),
      cap('Grid operators publish their queues, and how much power each state sends out or brings in. Developers weigh power first, then price, land, fiber, water, taxes and the odds of approval.'),
    ],
    src: [S.queues, ['Berkeley Lab', 'https://eta-publications.lbl.gov/sites/default/files/2026-10/eif_webinar_siting_v2.pdf']],
  })],
  ['search', 'Software estimates', () => ({
    title: 'Tools for the first pass',
    body: [
      list([
        ['Screening software', 'paid', 'Enverus, for one, tracks how much power each of 43,000 substations could give up, and the land around it.'],
        ['The utility’s own team', 'free', 'Dominion’s will look at a site and sketch a preliminary plan to power it, then put what it can serve in a letter.'],
        ['Certified sites', 'free', 'Utilities keep lists of land they have already vetted. Entergy certifies sites across Mississippi, Arkansas and Louisiana.'],
      ]),
      cap('None of it is a promise. Only a study the utility is paid for, and the agreement after it, count.'),
    ],
    src: [['Enverus', 'https://www.enverus.com/segments/data-center/'], ['Dominion Energy', 'https://www.dominionenergy.com/Virginia/Large-Business-Services/Data-Center-Requests'], ['Site Selection', 'https://siteselection.com/2026-top-utilities-feeling-the-surge/']],
  })],
  ['search', 'Sites pitched to one investor', () => ({
    title: 'Who brings the sites',
    body: [
      rows([
        ['Farmers and families', 'Land near a line, and a hope'],
        ['Solar and wind developers', 'Land, and a place in a grid queue already'],
        ['Bitcoin miners', 'A working connection, and a business that pays less than this one'],
        ['Land companies', 'Sites bought early and worked up, to sell with power'],
      ]),
      cap('One investor in data centers hears of 10 to 15 such sites a week. Of 150 to 175 looked at over 18 months, fewer than one in twenty reached construction. The usual reasons: no power in writing, or zoning that never came.'),
    ],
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
  ['find', '50 to 100 acres', () => ({
    title: 'How much land the largest took',
    body: [
      rows([
        ['Vantage’s Frontier, Texas: 1.4 GW', '1,200 acres'],
        ['Amazon’s Rainier, Indiana: 2.2 GW', '1,200 acres'],
        ['Microsoft’s Fairwater, Atlanta', '85 acres'],
        ['xAI’s Colossus 2, Memphis', 'a warehouse and 100 acres'],
      ]),
      cap('The first two work out at half an acre to an acre a megawatt. The last two show how little a site can do with, if it must.'),
    ],
    src: [['Vantage', 'https://vantage-dc.com/data-center-locations/north-america/shackelford-county-tx'], ['Data Center Frontier', 'https://www.datacenterfrontier.com/machine-learning/article/55299331/amazons-project-rainier-sets-new-standard-for-ai-supercomputing-at-scale'], S.semi('xais-colossus-2-first-gigawatt-datacenter')],
  })],
  ['find', '125 MW', () => ({
    title: 'From the chips up to the site',
    body: [
      rows([
        ['72 GPUs, at 1.4 kW each', 'about 100 kW'],
        ['One rack, with its processors and switches', '135 kW'],
        ['Cooling and losses, as allowed for here', 'a quarter on top'],
      ]),
      cap('So 100 MW of racks is about 125 MW at the fence. The newest liquid-cooled designs claim less: 10% to 15% on top.'),
    ],
    src: [['Lenovo', 'https://lenovopress.lenovo.com/lp2357'], ['Nvidia', 'https://developer.nvidia.com/blog/inside-nvidia-blackwell-ultra-the-chip-powering-the-ai-factory-era'], S.semi('elon-is-doing-it-again-spacex-will')],
  })],
  ['find', '25 million cubic feet a day', () => ({
    title: 'Gas has to be promised, not just near',
    body: [
      p('One Texas campus, Nexus Hubbard, has 150 million cubic feet a day under contract from its pipeline company: enough for about 750 MW.'),
      p('Its air permit application covers 5,230 MW, seven times that. A pipeline on the map is not gas you can burn. What counts is how much the pipeline company will commit.'),
      cap('The 25 million cubic feet here is arithmetic on that contract.'),
    ],
    src: [S.semi('what-is-so-hard-about-behind-the')],
  })],
  // ---------- 03 audit ----------
  ['audit', 'The power is real', () => ({
    title: 'A lease lost to a late connection',
    body: [
      p('In 2026 Microsoft walked away from a 50 MW lease at Nscale’s site at Loughton, near London, after the grid connection was reportedly delayed into the 2030s.'),
      p('The tenant had the best credit rating there is. Without power on a date, that did not help.'),
    ],
    src: [['InvestorPlace', 'https://investorplace.com/hypergrowthinvesting/2026/10/microsofts-23040-chip-data-center-stalled-on-a-power-problem/'], ['The Next Web', 'https://thenextweb.com/news/microsoft-rejects-nscale-texas-option']],
  })],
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
    title: 'Filled once, or used up?',
    body: [
      p('Both are true, of different water. The liquid that runs past the chips is in a sealed loop: filled once, and not used up.'),
      p('What can use water is the last step, outdoors, where the heat is shed to the air. Dry coolers use none. Coolers that wet themselves on hot days do.'),
      rows([
        ['xAI’s Colossus 2: coolers running wet', '30% of the time'],
        ['Water it evaporates in a year, at 400 MW', '267 million gallons'],
        ['Its whole water footprint, set beside one burger chain’s restaurants', 'about 2.5 of them'],
      ]),
      cap('SemiAnalysis’s estimate. xAI is building a plant to run it on recycled wastewater.'),
    ],
    src: [S.semi('from-tokens-to-burgers-a-water-footprint')],
  })],
  // ---------- 04 the option ----------
  ['option', 'Many utilities will not study a site', () => ({
    title: 'What the words mean',
    body: [
      rows([
        ['Site control', 'An option, a lease or a deed: proof the land is yours to build on. Utilities ask for it before they study a load'],
        ['Entitled', 'Zoned for a data center, with its permits in hand'],
        ['Powered land', 'Land with a signed utility agreement: megawatts, on a date'],
        ['Shovel-ready', 'All three. Building can start'],
      ]),
      cap('Texas tested exactly this in 2026. Its audit of 362 projects waiting for the grid struck out 18 of them, 11 GW in all, for gaps in site control, equipment orders, customer contracts or financial security.'),
    ],
    src: [['Latitude Media', 'https://latitudemedia.com/news/four-questions-coming-out-of-texas-batch-zero-audit'], ['Texas Scorecard', 'https://texasscorecard.com/state/ercot-clears-344-large-load-projects-disqualifies-18-in-data-center-audit/']],
  })],
  ['option', '$250,000 for 18 months', () => ({
    title: 'What a good option says',
    body: [
      rows([
        ['How long', 'As long as the slowest check takes. That is the utility’s, not the title search'],
        ['Extensions', 'At the buyer’s choice, each for a set fee'],
        ['Assignment', 'The right to hand the option on to whoever ends up building'],
        ['If it lapses', 'The owner keeps the fee, and the developer has lost what the checks cost too'],
      ]),
      cap('The $250,000 is one investor’s example, for about 100 acres. The checks themselves, with consultants, a zoning case and the utility’s study, run to a few million more, paid in cash: nobody lends against this stage.'),
    ],
    src: [S.buildOption],
  })],
  ['option', 'sell the site on with power', () => ({
    title: 'Powered land, as a business',
    body: [
      rows([
        ['Farmland in Northern Virginia, bought for', '$1 million'],
        ['Spent in all, on zoning, power and water', '$5 million'],
        ['Sold to a data center company for', '$60 million'],
      ]),
      p('One investor’s example. Most such bets fail, so the money is spread over many sites in the hope that two or three pay like this.'),
      cap('Buyers accept the price because land is about 1% of what gets built on it, and the years of waiting are already spent.'),
    ],
  })],
  ['option', 'Rent the land for decades', () => ({
    title: 'A ground lease, and its catch',
    body: [
      p('In September 2026 Zone Frontier leased 4,077 acres round a substation in Potter County, Texas, for 30 years with two ten-year extensions. Rent on each part starts only when building does, and the lease carries an option to buy.'),
      p('The catch: a hyperscaler will often require its landlord to own the ground outright, so that trouble with the ground lease cannot reach the building.'),
    ],
    src: [['W.Media', 'https://w.media/zone-frontier-leases-land-for-up-to-500-mw-texas-data-center-campus/'], S.foley],
  })],
  ['option', 'Pay the owner a fee', () => ({
    title: 'Who the owner usually is',
    body: [
      rows([
        ['A retired power plant', 'A utility, or an independent power producer'],
        ['A closed factory, smelter or mill', 'The industrial company, or whoever bought it after it shut'],
        ['A crypto mine', 'The mining company. Many are converting to AI'],
        ['Land already assembled with power', 'A developer or fund that means to sell or lease it'],
        ['Raw land', 'Farmers and families, sometimes a government'],
      ]),
      cap('The county’s property records name the owner of any parcel.'),
    ],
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
  ['paper', 'Only the third buys the energy', () => ({
    title: 'A pipe is not water',
    body: [
      p('The construction agreement pays for the pipe: a substation and lines that could carry 100 MW to the site. It does not buy what flows through them.'),
      p('The energy is a second promise. Where the grid already makes more than it uses, that promise comes cheap. Where the utility must build new plants, at $3 million to $4 million a megawatt, it wants the customer to stand behind them.'),
      cap('Many projects die in this gap: the wires paid for, and no way to post the collateral without a tenant. So developers try to sign the tenant between the second paper and the third.'),
    ],
  })],
  ['paper', 'about $20 million', () => ({
    title: 'What the wires cost',
    body: [
      rows([
        ['A substation and its connection, a megawatt', '$100,000 to $200,000'],
        ['At 100 MW', 'about $20 million'],
        ['At 300 MW', 'up to $60 million'],
        ['Collateral, if new power plants are needed', 'about ten times that'],
      ]),
      cap('One developer’s rules of thumb. The cost rises with the voltage of the line, and most of it is due at signing. A site studied for 300 MW can sign for 100. The utility builds its side itself, and rarely lets a customer hurry it.'),
    ],
  })],
  ['paper', 'a promise to pay for most of the power', () => ({
    title: 'What a utility now asks',
    body: [
      rows([
        ['Who', 'New data centers above 25 MW'],
        ['Must pay for', 'At least 85% of the capacity they asked for, used or not'],
        ['For how long', 'Up to 12 years, with up to four to ramp up'],
        ['If they leave early', 'An exit fee'],
      ]),
      cap('AEP Ohio’s terms, approved by the state in July 2025, so that other customers are not left paying for plants built for a data center that never came.'),
    ],
    src: [['POWER', 'https://www.powermag.com/regulator-approves-aep-ohios-landmark-data-center-tariff/']],
  })],
  ['paper', 'Texas asks at least $100,000 for the study', () => ({
    title: 'The rules changed three times in 2026',
    body: [
      list([
        ['Texas', 'paused', 'In August the governor ordered an audit of every data center in the grid queue. It reported in December: 344 projects passed and 18 were struck out. New large connections are still on hold.'],
        ['The mid-Atlantic', 'said no', 'On 9 October federal regulators rejected most of the PJM grid’s plan, including a way to connect sooner in exchange for accepting cuts.'],
        ['The central states', 'said yes', 'The Southwest Power Pool now offers large customers up to seven years of power that can be interrupted, while they wait for a firm connection.'],
      ]),
      cap('The Texas rule proposed for loads of 75 MW and up also asks a fee of $50,000 a megawatt that is not refunded.'),
    ],
    src: [['Latitude Media', 'https://latitudemedia.com/news/four-questions-coming-out-of-texas-batch-zero-audit'], ['Utility Dive', 'https://www.utilitydive.com/news/ferc-pjm-large-load-interconnection-iras-byonc/832716/'], ['Greenberg Traurig', 'https://www.gtlaw.com/es/insights/2026/3/texas-senate-bill-6-update-what-data-centers-large-load-customers-should-know-about-proposed-interconnection-standards']],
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
  ['permits', 'Even off the grid', () => ({
    title: 'With no wire to the grid at all',
    body: [
      p('Making power for your own use on your own land is generally allowed without the utility’s consent. There are three catches.'),
      rows([
        ['Selling any of it', 'Makes you a regulated power producer'],
        ['Wanting the grid as a backstop', 'Is still a connection, so you are back in the queue'],
        ['A few states', 'Give the local utility the sole right to serve customers'],
      ]),
    ],
  })],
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
  ['parties', 'Spend the early money', () => ({
    title: 'What is at risk without a tenant',
    body: [
      rows([
        ['At 100 MW', '$55 million to $110 million'],
        ['One 25 MW phase', '$14 million to $28 million'],
        ['The option and the utility’s study', 'a few million'],
        ['Collateral, where the utility must build power plants', 'up to $200 million more'],
      ]),
      cap('The first two lines are arithmetic on SemiAnalysis’s 5% to 10%, taking project capital to mean the building. The last is one developer’s estimate. Only the option and the study are priced in millions. Everything after needs an infrastructure fund.'),
    ],
    src: [S.semi('datacenters-2027-the-year-of-acceleration')],
  })],
  ['parties', 'Real deals', () => ({
    title: 'More deals of the same shape',
    body: [
      list([
        ['Saline, Michigan', 'Related Digital', 'For Oracle and OpenAI. Blackstone put in about $2 billion; $14 billion of bonds at 7.5%, most of them bought by PIMCO.'],
        ['El Paso, Texas', 'Meta', '1 GW. BlackRock owns 80%, Meta 20%, with over $12 billion of bonds.'],
        ['Lake Mariner, New York', 'TeraWulf', 'A bitcoin mine leased to Fluidstack for $6.7 billion. Google stands behind $3.2 billion of the rent.'],
        ['Ward County, Texas', 'Nscale', 'For Microsoft. JPMorgan led a loan of up to $1.85 billion against the chips.'],
        ['Chips for Anthropic', 'Apollo, Blackstone', '$35 billion to buy Google’s chips and lease them to the lab.'],
      ]),
      cap('The pattern holds: a developer with a site, a fund or bond buyers with the money, and a tenant whose credit, or whose backer’s, the lenders are really lending against.'),
    ],
    src: [['The Next Web', 'https://thenextweb.com/news/oracle-data-centre-16-billion-financing-stargate'], ['Quartz', 'https://qz.com/blackrock-meta-texas-data-center-bonds-072126'], ['Nscale', 'https://www.nscale.com/press-releases/nscale-3-billion-delayed-draw-term-loans'], ['The Paypers', 'https://thepaypers.com/fintech/news/apollo-and-blackstone-close-usd-35-billion-chip-financing-deal-for-anthropic']],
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
  ['lease', 'about $100 to $150', () => ({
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
  ['lease', 'One tenant', () => ({
    title: 'Who the tenant is',
    body: [
      list([
        ['A hyperscaler', 'most often', 'Microsoft, Google, Amazon, Oracle, Meta. The signer lenders like best. It brings its own chips.'],
        ['A neocloud', 'often', 'CoreWeave, Fluidstack, Lambda, Nscale. It owns the chips and sells computing, and signs on the strength of its own contract with a lab.'],
        ['A lab itself', 'rarely', 'OpenAI and Anthropic mostly rent through the first two.'],
      ]),
      cap('Digital Realty and Equinix are not tenants. They are landlords, doing the developer’s job at scale.'),
    ],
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
  // ---------- 11 the bill ----------
  ['bill', 'Chips and servers, per MW', () => ({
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
  ['bill', 'A different party usually pays for them', () => ({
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
  ['loan', 'Borrowed for Meta’s Hyperion campus', () => ({
    title: 'How Meta did it, off its books',
    body: [
      rows([
        ['Who owns the campus', 'A separate company: Blue Owl’s funds 80%, Meta 20%'],
        ['What that company borrowed', '$27 billion of the $30 billion, in bonds to 2049 at 6.58%'],
        ['What that costs', 'At least a point more than Meta pays on its own debt'],
        ['Meta’s lease', 'Four years at a time. It can hand back some or all at each renewal'],
        ['Its promise', 'A capped payment if it leaves within 16 years and the campus is worth too little'],
        ['The cushion', 'Rent covers the debt payments 1.12 times'],
      ]),
      cap('Because renewing is not counted as probable, most of the obligation stays off Meta’s books. The clocks do not match: chips age out in five years, the tenant can leave every four, the debt runs twenty-three.'),
    ],
    src: [S.brookings, ['Meta', 'https://about.fb.com/news/2025/10/meta-blue-owl-capital-develop-hyperion-data-center/'], S.ifr],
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
  ['gear', 'orders the slow parts itself', () => ({
    title: 'Where it is made',
    body: [
      list([
        ['Large gas turbines', 'Greenville, South Carolina', 'GE Vernova’s main plant. Siemens Energy and Mitsubishi are the other two makers.'],
        ['Gas engines', 'Norway, Finland, Austria', 'Bergen, Wärtsilä and Jenbacher. Crusoe has about 750 MW on order from Bergen.'],
        ['The largest transformers', 'South Korea, Europe', 'LS Electric is shipping $312 million of them to one American data center through 2029.'],
        ['Fuel cells', 'California', 'Bloom Energy, doubling its factory to 2 GW a year.'],
      ]),
      cap('New American plants are coming: Hitachi’s for transformers in Virginia in 2028, Siemens Energy’s in North Carolina, Eaton’s for switchgear in Nebraska.'),
    ],
    src: [S.powerEng, ['Reuters', 'https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots'], ['TechRepublic', 'https://www.techrepublic.com/article/news-crusoe-boom-turbine-deal/']],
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
  ['howbuild', '12,000', () => ({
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
  ['howbuild', '4,500', () => ({
    title: 'How much modular the electricians call for',
    body: [
      p('Built the usual way, the six busiest states would want about 131,000 electricians at the peak of 2027.'),
      bars([
        ['Wanted', 131000, 'in 2027', '131,000'],
        ['To be had', 62000, 'with those who travel in', '62,000'],
      ]),
      rows([
        ['Texas: wanted, and to be had', '58,000 and 26,000'],
        ['Virginia', '24,000 and 11,000'],
        ['Ohio', '15,000 and 7,000'],
      ]),
      p('A fully modular hall needs about 85% fewer hours from licensed electricians. For the trade to go round, about 60% of that work would have to be built that way.'),
      cap('The 60% is arithmetic on SemiAnalysis’s chart, whose figures are read off by eye. Higher wages draw in more electricians too.'),
    ],
    src: [S.semi('the-wild-wild-west-of-lego-datacenters')],
  })],
  ['howbuild', '31%', () => ({
    title: 'How much is modular',
    body: [
      cols([
        ['2022', 5.6, '5.6%'],
        ['2023', 6.3, '6.3%'],
        ['2024', 8.4, '8.4%'],
        ['2025', 12, '12%'],
        ['2026', 21, '21%', true],
        ['2027', 29, '29%', true],
        ['2028', 31, '31%', true],
      ]),
      rows([
        ['Modular capacity running, end of 2025', 'about 8 GW'],
        ['By the end of 2028', '61.5 GW'],
        ['Added in each of 2027 and 2028', 'over 20 GW'],
      ]),
      cap('Its share of all data center capacity running at the end of each year. From 2026 it is a forecast, made in July 2026. A building counts if its structure, its walls or its power and cooling plant came from a factory, so few are modular all through.'),
    ],
    src: [S.semi('the-wild-wild-west-of-lego-datacenters')],
  })],
  ['howbuild', 'Crusoe makes its own modules in Colorado', () => ({
    title: 'Who is betting on modular',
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
  ['build', 'Electricians are what runs short', () => ({
    title: 'Short of electricians, so they cost more',
    body: [
      rows([
        ['Electricians’ share of all hours on a build', '30% to 40%'],
        ['Skilled workers the United States is short of in 2027', '288,000'],
        ['Workers on site at Abilene, at its peak', 'over 9,000'],
        ['What Crusoe raised wages by to get them', '30%'],
        ['What labor has added to the cost of a megawatt', '20% to 30%'],
      ]),
      p('Dylan Patel of SemiAnalysis expects electricians’ wages to double or triple again. His point is that labor raises the cost of the build-out. It does not cap it.'),
      cap('The other answer is to need fewer of them on site: see the step before this one.'),
    ],
    src: [S.semi('the-wild-wild-west-of-lego-datacenters'), S.semi('what-is-so-hard-about-behind-the'), ['Dwarkesh Podcast', 'https://www.dwarkesh.com/p/dylan-patel']],
  })],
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
  ['chips', 'Nvidia decides who gets its chips', () => ({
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
  ['chips', 'A neocloud', () => ({
    title: 'Landlord, or neocloud',
    body: [
      p('Who owns the chips decides what kind of company this is.'),
      rows([
        ['A landlord owns', 'The powered building. Its tenant brings the chips'],
        ['A neocloud owns', 'The chips too, and sells computing'],
        ['Capital for each megawatt', 'About $11 million, against two to four times that'],
        ['The customer signs', 'A 10 to 15 year lease, against a compute contract of a few years'],
        ['What it depends on', 'The delivery date. For a neocloud, also chip supply, usage and renewal'],
      ]),
    ],
    src: [S.wing],
  })],
  ['chips', 'sells computing by the hour', () => ({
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
  ['chips', 'From 2027 it turns round', () => ({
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
  ['on', 'Speed here separates one operator from another', () => ({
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
  ['on', 'The five-year market rate for a megawatt', () => ({
    title: 'A year in the tenant’s books',
    body: [
      cap('The same 100 MW, rented out as computing on five-year contracts'),
      rows([
        ['Takes in', '$1.2 billion to $1.6 billion'],
        ['Rent to the landlord', '$144 million'],
        ['Electricity, for about 125 MW drawn from the grid', '$60 million to $125 million'],
        ['The chips, written off over five years', '$750 million'],
        ['Left, before interest and staff', '$180 million to $650 million'],
      ]),
      cap('Arithmetic on SemiAnalysis’s market rate and chip cost, this page’s rent, and what large customers pay the grid. The chips are the cost that matters: write them off over three years, not five, and the low case is a loss.'),
    ],
    src: [S.semi('elon-is-doing-it-again-spacex-will'), S.semi('ai-value-capture-the-shift-to-model'), S.rmi],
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
  ['split', 'The developer’s share of the profit', () => ({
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

// Labels in the picture can carry a note too: what the thing is, why it is there, and
// what it costs as far as anyone has said. Keyed by scene and label.
const part = (title, what, why, figures, src) => () => ({ title, body: [p(what), why ? p(why) : null, figures ? rows(figures) : null], src });
const TAG_NOTES = {
  'campus:slab': part('The slab', 'A thick concrete floor at ground level. There is no basement: the digging is shallow.', 'It has to carry about 1.5 tonnes for every rack.', null, [['HPE', 'https://www.hpe.com/int/en/collaterals/collateral.a50009224enw.html']]),
  'campus:frame': part(
    'The shell',
    'A steel frame, closed in with wall panels made in a factory, then a roof.',
    'This is the quick, cheap part. At Abilene each building took 672 panels and was weather-tight in under eight weeks.',
    [
      ['The whole building, with power and cooling', 'about $11.3 million a MW'],
      ['Of which electrical work', '45% to 70%'],
    ],
    [S.semi('the-wild-wild-west-of-lego-datacenters'), S.jllOutlook]
  ),
  'campus:sub': part(
    'The substation',
    'Where the site meets the grid. It takes power off the high-voltage line and steps it down to a voltage the site can handle.',
    'At 100 MW nothing can be borrowed: the project builds its own.',
    [
      ['Grid and substation work, on one estimate', 'about $2 million a MW'],
      ['Its largest transformers take', '4 to 5 years'],
    ],
    [S.brookings]
  ),
  'campus:tx': part(
    'Transformers',
    'Two coils of copper round an iron core, with no moving parts. Thousands of volts go in and a few hundred come out.',
    'Each hall has its own, to step the site’s voltage down to what the racks’ power shelves take.',
    [
      ['Quoted wait', '52 to 150 weeks'],
      ['One order of the largest kind, for one American data center', '$312 million'],
    ],
    [['Terrapin', 'https://terrapincg.com/news/switchgear-transformer-generator-lead-times-2026'], ['Reuters', 'https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots']]
  ),
  'campus:sw': part(
    'Switchgear',
    'The industrial version of a home breaker panel. It routes power to each row of racks and lets one section be shut off for repair.',
    'If something shorts, it cuts the power at once. It does not change the voltage.',
    [
      ['All the electrical gear together', '$3.7 million to $4.0 million a MW'],
      ['Quoted wait', '1 to 2 years'],
    ],
    [S.semi('inside-the-800vdc-revolution-part')]
  ),
  'campus:gen': part(
    'Backup generators',
    'Engines that start when the grid fails. Batteries carry the hall for the seconds they need to pick up the load.',
    'A choice, not a law. Some of the largest AI halls leave them out and spend the money on more racks.',
    [
      ['The battery system', 'about $1.2 million a MW'],
      ['Quoted wait for generators', '70 to 90 weeks'],
    ],
    [S.semi('inside-the-800vdc-revolution-part'), S.microsoft]
  ),
  'campus:ch': part(
    'Chillers',
    'They take the heat out of the building’s water and shed it to the air outside.',
    'Every watt that goes into a chip comes out as heat, so the cooling is sized to the power: 25 MW in, 25 MW of heat out.',
    [
      ['A full cooling package', '$0.6 million to $0.7 million a MW'],
      ['Liquid cooling for one rack', 'about $50,000'],
      ['Quoted wait', '12 to 18 months'],
    ],
    [S.semi('the-wild-wild-west-of-lego-datacenters'), ['Tom’s Hardware', 'https://www.tomshardware.com/pc-components/cooling/cooling-system-for-a-single-nvidia-blackwell-ultra-nvl72-rack-costs-a-staggering-usd50-000-set-to-increase-to-usd56-000-with-next-generation-nvl144-racks']]
  ),
  'campus:main': part('The water main', 'A loop of water between the chillers outside and the pump units in the hall, which pass the cold on to the racks.', 'It is sealed. It is filled once, and the water is not used up.', null, null),
  'campus:rows': part(
    'The racks',
    'What the building is for: 72 GPUs to a rack, about 185 racks to a 25 MW hall.',
    'They are the tenant’s, not the landlord’s, and the larger part of the bill.',
    [
      ['One rack of the current generation', '$4.0 million to $4.3 million'],
      ['One of the next', 'about $7.8 million'],
    ],
    [['PC Gamer', 'https://pcgamer.com/hardware/a-single-nvidia-vera-rubin-rack-is-estimated-to-cost-usd7-803-148-with-over-usd2-million-of-that-figure-spent-on-memory-alone']]
  ),
  'campus:a': part(
    'Route A: a substation',
    'A substation of the project’s own, tapping the utility’s high-voltage line.',
    'The cheapest power there is, once the utility agrees and its own upgrades are built.',
    [
      ['The wait in a primary market', 'over 4 years'],
      ['What large customers pay the grid', '$55 to $115 a MWh'],
    ],
    [S.jllOutlook, S.rmi]
  ),
  'campus:b': part(
    'Route B: a gas plant',
    'A row of gas engines or small turbines, fed from the pipeline. With no grid behind them, a site fits spares.',
    'Power in about two years, not four or more.',
    [
      ['Gas engines', '$1,700 to $2,000 a kW'],
      ['At most, all in', 'about $3,500 a kW'],
      ['Power from it', '$100 to $165 a MWh'],
    ],
    [S.semi('how-ai-labs-are-solving-the-power'), ['Dwarkesh Podcast', 'https://www.dwarkesh.com/p/dylan-patel']]
  ),
  'usmap:abilene': part(
    'Abilene, Texas',
    'Eight buildings on a campus that Crusoe built, Oracle rents and OpenAI uses.',
    'The first two were running 15 months after ground was broken.',
    [
      ['Planned power', '1.2 GW'],
      ['Paid for by', 'A $15 billion venture, with $9.4 billion of JPMorgan loans'],
    ],
    [S.crusoe, S.epoch]
  ),
  'usmap:elpaso': part('El Paso, Texas', 'Meta’s next campus, due to start running in 2028.', null, [['Planned power', '1 GW'], ['Owned by', 'BlackRock 80%, Meta 20%'], ['Paid for with', 'Over $12 billion of bonds']], [['The Next Web', 'https://thenextweb.com/news/blackrock-12bn-meta-el-paso-data-centre-debt']]),
  'usmap:hyperion': part(
    'Richland Parish, Louisiana',
    'Meta’s Hyperion campus. Nine buildings are planned for the first 2 GW, and in July 2026 Meta raised the plan to 5 GW.',
    null,
    [
      ['Planned power', '2 GW by 2030, then 5 GW'],
      ['Owned by', 'Blue Owl 80%, Meta 20%'],
      ['Paid for with', '$27.3 billion of bonds'],
    ],
    [S.epoch, S.ifr]
  ),
  'usmap:memphis': part(
    'Memphis, Tennessee',
    'xAI’s Colossus 2. Its first cluster was running 233 days after the land was cleared.',
    'It makes its own power: 41 gas turbines, across the state line in Mississippi.',
    [['Running by October 2026', 'about 1.2 GW of chips']],
    [S.epoch, S.semi('what-is-so-hard-about-behind-the')]
  ),
  'usmap:rainier': part('New Carlisle, Indiana', 'Amazon’s Project Rainier, built for Anthropic on 1,200 acres, with about 30 buildings planned.', null, [['Planned power', '2.2 GW'], ['Running by October 2026', 'about 0.9 GW']], [S.epoch]),
  'campus:bat': part('Batteries', 'Racks training a model swing their power draw in a fraction of a second, thousands of them together.', 'Engines cannot follow that. Batteries take the swings, and carry the site while a spare engine starts.', null, [S.semi('what-is-so-hard-about-behind-the')]),
};
/** The note for a label in the picture, if it has one. */
export const tagNote = (id) => TAG_NOTES[id] || null;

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
