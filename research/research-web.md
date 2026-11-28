# Web research: how an AI data center gets made (compiled 28 Nov 2026)

Conventions: one fact per bullet, figure + date it applies to + link. "[secondary]" = trade blog, aggregator or tracker rather than a primary document; verify before quoting. "Not confirmed" = searched, no reliable source found. Dates in brackets are the source's publication date.

---

## A. Data center tiers

**What Uptime's Tiers require**
- Tier I: basic capacity; single path, no redundancy for maintenance; the site must "shut down completely for preventive maintenance and repairs". [Uptime Institute, tiers page, accessed Nov 2026](https://uptimeinstitute.com/tiers)
- Tier II: adds redundant capacity components (generators, UPS modules, chillers, fuel tanks, i.e. N+1 components) but still one distribution path; an unexpected shutdown still takes the site down. [Uptime Institute](https://uptimeinstitute.com/tiers)
- Tier III: "concurrently maintainable": redundant components plus redundant distribution paths, so any component can be taken offline for maintenance without affecting IT. [Uptime Institute](https://uptimeinstitute.com/tiers)
- Tier IV: "fault tolerant": several independent, physically isolated systems; a single equipment failure or path interruption does not affect IT; requires continuous cooling (in practice 2N / 2(N+1)). [Uptime Institute](https://uptimeinstitute.com/tiers)
- Uptime's own page gives no N/2N notation, no availability percentages and no cost figures; the N, N+1, 2N shorthand is industry usage layered on top. [Uptime Institute](https://uptimeinstitute.com/tiers)

**Availability percentages (widely quoted, not endorsed by Uptime)**
- Commonly quoted: Tier I 99.671% (about 28.8 h downtime/yr); Tier II 99.741% (about 22 h); Tier III 99.982% (about 1.6 h); Tier IV 99.995% (about 26 min). [TechTarget, undated explainer](https://www.techtarget.com/searchdatacenter/tip/What-data-center-Tier-levels-can-and-cannot-tell-you-about-uptime)
- Some sources give Tier II as 99.749% instead of 99.741%; both circulate. [TechTarget](https://www.techtarget.com/searchdatacenter/tip/What-data-center-Tier-levels-can-and-cannot-tell-you-about-uptime)
- Uptime says "there is not a direct relationship between any number of 'nines' and a Tier level"; it once published "expected" availability per Tier but "this is no longer considered relevant". [Uptime Journal, Andy Lawrence, 28 Oct 2019](https://journal.uptimeinstitute.com/?p=6064)
- The numbers came from assumed outage counts, e.g. Tier III = no planned outages, 1 failure per 2.5 years at 4 hours each, which gives about 99.98%. [7x24 Exchange magazine, Spring 2015](https://7x24exchange.org/spring15_/7x24Spring2015Magazinefx/files2fx/assets/basic-html/page-35.html)

**What each Tier adds to cost**
- Uptime's historical cost model (late 2000s, dated): Tier I $11,500/kW, Tier II $12,500/kW, Tier III $23,000/kW, Tier IV $25,000/kW of redundant UPS capacity, plus $300/sq ft of computer room. [365 Data Centers citing Uptime, undated; secondary](https://365datacenters.com/data-center-colocation-build-vs-buy/)
- 2026 rule of thumb: Tier III costs 15-25% more than Tier II; Tier IV 25-40% more than Tier III (page is internally inconsistent on the second figure). [iRecruit citing Terrapin CG, 18 May 2026, updated 28 Oct 2026; secondary](https://www.irecruit.co/insights/data-center-construction-cost-per-mw-2026-benchmarks-owners)
- Same source's table: Tier II about $8-10M/MW, Tier III $10-12M/MW, Tier IV $12-15M/MW, AI-optimised $15-20M+/MW (construction only, excludes land and IT). [iRecruit, Oct 2026; secondary](https://www.irecruit.co/insights/data-center-construction-cost-per-mw-2026-benchmarks-owners)
- Another secondary figure: Tier IV costs about 40% more than Tier III and "nearly double" Tier II. [TrueLook, 16 Dec 2025; secondary](https://www.truelook.com/blog/data-center-construction-costs)

**What big AI training campuses actually build**
- Microsoft Fairwater (Atlanta): chosen for resilient grid power, "capable of achieving 4x9 availability at 3x9 cost"; Microsoft forgoes "on-site generation, UPS systems and dual-corded distribution" for the GPU fleet. [Microsoft blog, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Fairwater racks run about 140 kW per rack, 1,360 kW per row; on-site energy storage is used to mask power oscillations from large training jobs. [Microsoft blog, 12 Nov 2025](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)
- Crusoe Abilene (Stargate): on-site GE Vernova gas turbines serve as backup for the data halls "rather than traditional, higher-emission diesel generators". [Crusoe blog, 5 Aug 2025](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center)
- Meta's tent-style AI halls: prefabricated power and cooling modules and on-site substations "instead of conventional roofed halls with redundant diesel backup". [Notebookcheck summarising SemiAnalysis, Jul 2025; secondary](https://www.notebookcheck.net/Meta-plans-AI-cluster-that-s-almost-the-size-of-Manhattan.1059399.0.html)
- Meta Prometheus (Ohio) nuance: Meta describes rack-level battery backup units, capacitor trays and facility battery storage; its own write-up does not mention generators. [Engineering at Meta, 19 Oct 2026](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)
- Independent tracker saw battery backup and three small diesel generators at one Prometheus site, so "no traditional diesel fleet" is the accurate reading, not "no backup at all". [Epoch AI directory, 2026](https://epoch.ai/data/ai-data-centers/directory/meta-prometheus)
- Uptime survey: 30% of 519 owner/operators run AI training; redundancy chosen ranges from concurrently maintainable up to 2N+1 (the split was not retrievable). [Uptime AI Infrastructure Survey 2025 summary](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2025.AITraining.3Pager.pdf)
- Counter-trend: rapid swings in AI power demand are wearing out batteries, generators and cooling faster than expected. [Bloomberg via Insurance Journal, 12 Aug 2026](https://www.insurancejournal.com/news/international/2026/08/12/881044.htm)
- Not confirmed: any large AI training campus holding a formal Uptime Tier certificate; none of Abilene, Fairwater, Colossus, Hyperion or Rainier was found with one.

---

## B. Tenant credit ratings (as of late Nov 2026)

- Microsoft: Aaa (Moody's) / AAA (S&P), as shown on its roughly $25B bond priced 29 Oct 2026; outlooks not stated in the source, no change reported in 2026. [FourWeekMBA summary of term sheet, Nov 2026; secondary](https://fourweekmba.com/ai-microsoft-oracle-google-price-41-7b-of-bonds-in-five-days/)
- Alphabet: Aa2 (Moody's) / AA+ (S&P); unchanged in 2026. [FinanceBuzz, Jul 2026; secondary](https://financebuzz.com/news/moodys-alphabet-ai-spending-credit-quality) and [Hut 8 release citing AA+/Aa2, 30 Apr 2026](https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project)
- Alphabet: S&P expects AA+ to stay stable unless debt/EBITDA reaches 1x (it holds more cash than debt). [iTiger summarising S&P, Aug-Sep 2026; secondary](https://www.itiger.com/news/1145150869)
- Amazon: A1 (Moody's), affirmed with outlook moved to stable on 20 Feb 2026. [Let's Data Science, Feb 2026; secondary](https://letsdatascience.com/news/amazon-affirms-a1-rating-despite-200b-investment-95271bcb)
- Amazon: AA (S&P; outlook not confirmed) and AA- stable (Fitch). [Fortune, 8 Jul 2026 (article swaps the agency names)](https://fortune.com/2026/07/08/amazons-25-billion-surprise-bond-sale-dangled-extra-yield-to-lure-in-buyers/) and [The DESK, 5 Aug 2026](https://www.fi-desk.com/amazon-issues-bumper-debt-offering/)
- Meta: AA- (S&P), outlook cut to negative from stable on 30 Oct 2026; S&P sees free operating cash flow deficits of $39B in 2026 and $71B in 2027. [Business Today, 31 Oct 2026](https://www.businesstoday.com.my/2026/10/31/meta-faces-negative-rating-outlook-as-ai-investments-mount/)
- Meta: Aa3 stable (Moody's) as listed in a summary of its Nov 2026 bond term sheet ("Aa3/Stable", "AA-/Negative"). [FourWeekMBA, Nov 2026; secondary, page not re-fetched](https://fourweekmba.com/ai-five-hyperscaler-bond-deals-raise-66-9b-oracle-pays-8-65/)
- Oracle: S&P cut to BBB- (from BBB) on 9 Jul 2026, outlook stable; one notch above junk; short-term rating cut A-2 to A-3. [The Next Web, Jul 2026](https://thenextweb.com/news/oracle-sp-downgrade-ai-spending-junk-risk)
- Oracle: Moody's Baa2, negative outlook; Fitch BBB; Oracle 10-year bonds yield about 6.5%, closer to BB levels. [Fortune, 18 Sep 2026](https://fortune.com/2026/09/18/sp-kept-oracle-investment-grade-its-own-numbers-dont-support-that-call/)
- CoreWeave: Moody's Ba3 corporate family rating, stable (assigned May 2025; still Ba3 in Moody's Jul 2026 sector note). [Investing.com, May 2025](https://ng.investing.com/news/stock-market-news/coreweave-gets-ba3-cfr-from-moodys-15bn-senior-unsecured-notes-rated-b1-93CH-1927888) and [Mitrade, 25 Jul 2026](https://www.mitrade.com/insights/news/live-news/article-3-1933869-20260725)
- CoreWeave: S&P B+ issuer rating (May 2025); later revised to positive outlook (date not confirmed); Fitch BB-, positive (May 2025). [Investing.com, May 2025](https://ng.investing.com/news/stock-market-news/coreweave-receives-b-issuer-credit-rating-at-sp-15-billion-debt-rated-b-93CH-1927651) and [Fitch via Investing.com](https://ng.investing.com/news/stock-market-news/fitch-awards-firsttime-bb-rating-to-coreweave-15-billion-senior-notes-included-93CH-1927332)
- CoreWeave 2026 change: its contract-backed loans now rate far above the company: DDTL 4.0 is A3 (Moody's) / A (low) (DBRS), the first investment-grade GPU-backed loan. [CoreWeave release, 30 Mar 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-Landmark-8-5-Billion-Financing-Facility-Achieving-First-Investment-Grade-Rated-GPU-backed-Financing/default.aspx)
- Nebius: no S&P, Moody's or Fitch issuer rating found; its $4.3B (Mar 2026) and $5.75B (Aug 2026) convertibles were sold unrated under Rule 144A. Treat as unrated; not confirmed. [Nebius release, 24 Aug 2026](https://nebius.com/newsroom/nebius-group-announces-closing-of-private-offering-of-convertible-senior-notes-with-aggregate-gross-proceeds-of-approximately-5-75-billion)
- Crusoe: no public rating found (unrated; not confirmed).
- Lambda: no corporate rating found; its $926M term loan B is rated Baa2 by Moody's (Aug 2026). [Lambda, 27 Aug 2026](https://lambda.ai/blog/lambda-closes-926-million-senior-secured-term-loan-b-facility)
- Nscale: no corporate rating found; its two US delayed-draw loans carry investment-grade ratings with stable outlooks (Ward County listed as Moody's Baa1 by a tracker). [Nscale, 31 Aug 2026](https://www.nscale.com/press-releases/nscale-3-billion-delayed-draw-term-loans) and [AM Compute tracker, 10 Oct 2026; secondary](https://www.amcompute.com/rated-gpu-financings)
- Fluidstack: unrated; debt on sites it leases is rated on Google's backstop, e.g. Hut 8 River Bend notes BBB- (S&P, positive) / BBB- (Fitch, stable). [Hut 8 release, 30 Apr 2026](https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project)
- OpenAI: no public rating; Goldman Sachs and Morgan Stanley asked the three agencies to treat OpenAI and Anthropic as investment grade at IPO; agencies have not agreed. [Semafor, 8 Sep 2026](https://www.semafor.com/article/09/08/2026/openai-and-anthropic-eye-credit-ratings-ahead-of-ipos)
- Anthropic: BB+ (stable) from KBRA, assigned June 2026 and first reported Oct 2026 (FT); no Moody's/S&P/Fitch rating; no debt on its own balance sheet at 30 Jun 2026. [Finance Monthly, Oct 2026](https://www.finance-monthly.com/anthropic-secures-top-junk-credit-rating-as-ai-borrowing-comes-under-scrutiny/)
- Sector view: S&P expects negative free operating cash flow at all six largest hyperscalers in 2026 and 2027. [S&P Global Ratings, 27 Aug 2026](https://press.spglobal.com/2026-08-27-AI-Infrastructure-Investment-To-Exceed-1-3-Trillion-By-2027,-S-P-Global-Ratings-Says)

---

## C. Who lends (2025-2026), with one or more named deals each

**League tables**
- JPMorgan ranked first among US banks in data center project finance in 2025 with $6.72B; the five US bulge-bracket banks lent about $13.3B, up from about $0.6B in 2024. [ION Analytics/Infralogic, early 2026](https://ionanalytics.com/insights/infralogic/data-center-boom-sees-explosion-in-bulge-bracket-project-finance/)
- SMBC topped the inaugural US digital infrastructure loans league table for 2025. [TMT Finance release, 11 Feb 2026](https://tools.prnewswire.com/en-us/live/20813/release/20260211EN84889)
- Morgan Stanley underwrote the most data center financing in 1H 2026, followed by Citigroup and JPMorgan; developers raised $794B between 3Q 2025 and 1H 2026. [BloombergNEF, 2026](https://about.bnef.com/insights/data-centers/ai-data-center-build-advances-at-full-speed-five-things-to-know/)
- Bank loans to data centers averaged about $1.2B per committed loan in 2025. [S&P Global Market Intelligence, Feb 2026](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/02/banks-meeting-data-center-demand-with-billions-in-credit-facilities-bonds)
- A ranked list of "15 lenders leading the $1.3T data center debt surge" exists but is paywalled; the list itself was not retrieved. [Bisnow, 18 Aug 2026](https://www.bisnow.com/news/national/data-center-capital-markets/these-15-companies-leading-trillion-dollar-data-center-lending-boom)

**JPMorgan**
- Abilene phase 1 (Crusoe / Blue Owl / Primary Digital; Oracle lease for OpenAI): $2.3B construction loan for the first 206 MW, Jan 2025. [Bloomberg, 22 Jan 2025](https://www.bloomberg.com/news/articles/2025-01-22/jpmorgan-lends-2-3-billion-for-blue-owl-tied-oracle-data-center)
- Abilene phase 2: $7.1B construction loan led by JPMorgan, May 2025; secured on the campus and the Oracle lease. Spread and tenor: not confirmed. [Bloomberg, 22 May 2025](https://www.bloomberg.com/news/articles/2025-05-22/jpmorgan-leads-7-1-billion-loan-for-blue-owl-tied-data-center)
- Abilene totals: $15B joint venture for 1.2 GW; $11.6B of debt and equity for phase 2. [Crusoe release, 21 May 2025](https://www.crusoe.ai/resources/newsroom/crusoe-blue-owl-capital-and-primary-digital-infrastructure-enter-joint-venture) and [Bisnow, May 2025](https://www.bisnow.com/news/national/data-center/primary-digital-infrastructure-emerges-as-key-player-in-texas-stargate-data-center-campus-129519)
- Nscale Ward County, Texas: lead-left arranger on a senior secured delayed-draw loan of up to $1.85B for GB300 and VR200 systems, about 275 MW IT. [Nscale, 31 Aug 2026](https://www.nscale.com/press-releases/nscale-3-billion-delayed-draw-term-loans)

**JPMorgan + MUFG**
- Vantage Frontier (Texas) and Lighthouse (Wisconsin), leased to Oracle for OpenAI: about $38B in two senior secured loans, $23.25B Texas + $14.75B Wisconsin. [Bloomberg via Investing.com, Sep 2025](https://ng.investing.com/news/stock-market-news/oracle-data-centers-in-wisconsin-and-texas-to-receive-38-billion-debt--bloomberg-93CH-2093051)
- Vantage pricing talk: about 2.5 points over the benchmark; four-year maturity with two one-year extensions. [Bloomberg, 4 Sep 2025](https://www.bloomberg.com/news/articles/2025-09-04/banks-ready-38-billion-of-debt-for-data-centers-tied-to-oracle)
- By Apr 2026 nearly all of the $38B had been syndicated (under $1B left), some sold to non-banks at a discount. [AI Weekly summarising Bloomberg, Apr 2026; secondary](https://aiweekly.co/alerts/banks-still-working-off-oracles-38b-ai-data-center-loan)

**Morgan Stanley**
- Meta Hyperion (Louisiana): arranged $27.3B of 6.581% senior secured amortising bonds due May 2049 for SPV Beignet Investor, rated A+ (S&P), priced 16 Oct 2025 at Treasuries + 225 bp, plus $2.5B equity. [IFR, late 2025](https://www.ifre.com/ifr-awards/2340435/the-metablue-owl-deal-broken-down-off-balance-sheet-gymnastics-24-years-after-enron)
- TeraWulf (Lake Mariner, New York; Fluidstack tenant, Google backstop): sole bookrunner on $3.2B of 7.750% senior secured notes due Oct 2030, priced at par 16 Oct 2025. [TeraWulf release](https://investors.terawulf.com/news-events/press-releases/detail/119/terawulf-inc-announces-pricing-of-3-2-billion-of-senior/)
- TeraWulf/Fluidstack JV (Abernathy, Texas): $1.3B of 7.250% senior secured notes due 2030 (Flash Compute LLC). [Paul, Weiss, Dec 2025](https://www.paulweiss.com/insights/client-news/terawulf-joint-venture-completes-senior-secured-notes-offering)
- Cipher (Barber Lake, Texas; Fluidstack tenant, Google backstop): $1.4B of 7.125% senior secured notes due Nov 2030, priced at par Nov 2025, plus $333M add-on; Cipher gives a completion guarantee. [Cipher release via Finviz, 5 Nov 2025](https://finviz.com/news/220065/cipher-mining-inc-announces-pricing-of-14-billion-of-senior-secured-notes)
- Lambda: lead-left on a $926M senior secured term loan B, SOFR + 3.00%, issued at 99.5, fully amortising to 31 Dec 2030, Moody's Baa2; secured on GPU servers and the offtake cash flows. [Lambda, 27 Aug 2026](https://lambda.ai/blog/lambda-closes-926-million-senior-secured-term-loan-b-facility)

**Morgan Stanley + JPMorgan**
- Meta El Paso (1 GW, online 2028): arranging more than $12B of bonds for Project Sopaipilla Holdings (BlackRock 80%, Meta 20%). [The Next Web, 22 Jul 2026](https://thenextweb.com/news/blackrock-12bn-meta-el-paso-data-centre-debt)
- El Paso yield reported above 7%, about 0.4 points more than Hyperion; one report says 7.5%. Final size ($12.3-12.5B) and coupon not confirmed. [Proximo, Jul 2026](https://www.proximoinfra.com/news/79202/BlackRock-Meta-prep-12-3bn-Texas-DC-project-bond) and [IBTimes, 2026; secondary](https://www.ibtimes.co.uk/meta-blackrock-ai-data-centre-deal-1811227)

**MUFG**
- Co-structuring agent and joint bookrunner (with Morgan Stanley) on CoreWeave's DDTL 4.0, with Goldman Sachs and JPMorgan as coordinating lead arrangers. [Yahoo Finance, 31 Mar 2026; secondary](https://finance.yahoo.com/markets/stocks/articles/coreweave-shares-rise-8-5b-153600720.html)
- Joint bookrunner on Lambda's $926M term loan B (Citizens, Crédit Agricole and Wells Fargo as documentation agents). [Lambda, 27 Aug 2026](https://lambda.ai/blog/lambda-closes-926-million-senior-secured-term-loan-b-facility)

**SMBC, BNP Paribas, Goldman Sachs, MUFG**
- Project Jupiter (STACK / BorderPlex, New Mexico; Oracle for OpenAI): administrative agents on a roughly $18B project loan from about 20 banks. [Bloomberg, 7 Nov 2025](https://www.bloomberg.com/news/articles/2025-11-07/banks-lend-18-billion-for-oracle-tied-data-center-in-new-mexico)
- Jupiter loans later reported marked to 89-91 cents on the dollar in syndication. [Finimize, 2026; secondary](https://finimize.com/content/oracles-18-billion-new-mexico-data-center-loans-hit-a-speed-bump)
- SMBC: left lead arranger on $2.9B of senior secured facilities for Rowan's 300 MW Temple, Texas campus. [White & Case, undated](https://www.whitecase.com/news/press-release/white-case-advises-smbc-group-rowans-us29-billion-financing-turnkey-hyperscale)

**Goldman Sachs**
- Nscale Madison, North Carolina: lead-left on a delayed-draw loan of up to $1.2B (Aug 2026). [Nscale, 31 Aug 2026](https://www.nscale.com/press-releases/nscale-3-billion-delayed-draw-term-loans)
- Hut 8 River Bend (Louisiana; Fluidstack tenant for Anthropic; Google backstop): with JPMorgan and Morgan Stanley, $3.25B of 6.192% fully amortising senior secured notes due 2042, BBB-/BBB-, closed 30 Apr 2026. [Hut 8 release](https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project)

**Bank of America**
- Related Digital, Saline Township, Michigan (Oracle for OpenAI): structuring agent on about $14B of fixed-rate bonds, 7.5% coupon priced at 98.75, due 2045, within a $16B package. [The Next Web, Apr 2026](https://thenextweb.com/news/oracle-data-centre-16-billion-financing-stargate)

**Citi**
- Nebius: $3.5B 364-day loan facility at Term SOFR + 2.75% to build data centers and buy GPUs. [The Next Web, 2026](https://thenextweb.com/news/nebius-loan-citi-3-5-billion-gpus-data-centres)

**PIMCO**
- Hyperion: anchor buyer of about $18B of the $27.3B bonds; BlackRock took about $3B. [The Real Deal, 22 Oct 2025](https://therealdeal.com/national/2025/10/22/pimco-rakes-in-2b-windfall-on-metas-data-center-debt)
- Michigan/Oracle: took roughly $10B of the $14B bonds. [The Next Web, Apr 2026](https://thenextweb.com/news/oracle-data-centre-16-billion-financing-stargate)
- Nscale: led, with Blue Owl and LuminArx, a $1.4B GPU-backed delayed-draw loan (signed 12 Feb 2026) for Norway, Portugal, Iceland and UK deployments. [Nscale, 31 Aug 2026](https://www.nscale.com/press-releases/nscale-3-billion-delayed-draw-term-loans)

**Blue Owl**
- Hyperion: owns 80% of the joint venture, Meta 20%. [Bisnow, Oct 2025](https://www.bisnow.com/news/national/data-center-capital-markets/meta-pushes-its-largest-data-center-project-off-its-books-with-27b-joint-venture-131490)
- Abilene: equity partner with Crusoe and Primary Digital in the $15B JV. [Crusoe, 21 May 2025](https://www.crusoe.ai/resources/newsroom/crusoe-blue-owl-capital-and-primary-digital-infrastructure-enter-joint-venture)

**Apollo**
- Anthropic chip financing: led (with Blackstone) a $35B debt package closed about 5-8 Jun 2026; vehicle buys Google TPU racks and leases them to Anthropic; three tranches, Broadcom backstops the senior ones. [The Paypers, Jun 2026](https://thepaypers.com/fintech/news/apollo-and-blackstone-close-usd-35-billion-chip-financing-deal-for-anthropic) and [Quartz, 9 Jun 2026](https://qz.com/broadcom-apollo-blackstone-ai-infrastructure-platform-060926)
- About $4.4B of the junior Anthropic debt was rated BB+ by KBRA and sold at roughly 8.5% yield. [AI Weekly summarising FT, Oct 2026; secondary](https://aiweekly.co/alerts/anthropic-landed-bb-kbra-rating-in-june-ahead-of-35b-apollo-deal)
- xAI: original plan (Oct 2025) was a $20B SPV, about $7.5B equity (Valor-led, Nvidia up to $2B) and up to $12.5B debt (Apollo, Diameter); SPV buys Nvidia GPUs and leases them to xAI for five years; secured on the chips. [Bloomberg via Yahoo, Oct 2025](https://finance.yahoo.com/news/elon-musk-xai-raise-20-124933356.html)
- xAI follow-on: about $3.4-3.5B Apollo-led loan to Valor Compute Infrastructure for a $5.4B GPU purchase and five-year lease. [The Information via Yahoo, 2026](https://finance.yahoo.com/news/apollo-xai-near-3-4-141209518.html)
- SpaceX (which now owns xAI): binding commitment for about $40B of GPU leases from an Apollo-managed entity, leases starting 1H 2027. Rates not disclosed. [TechCrunch, 26 Oct 2026](https://techcrunch.com/2026/10/26/spacex-locks-in-40b-gpu-financing-deal-with-apollo/)

**Blackstone**
- CoreWeave DDTL 4.0: anchor lender (Blackstone Credit & Insurance). $8.5B ($7.5B at first), SOFR + 2.25% floating / about 5.9% fixed, matures Mar 2032, secured on all assets of CoreWeave Compute Acquisition Co. VIII and a customer contract. [CoreWeave release, 30 Mar 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-Landmark-8-5-Billion-Financing-Facility-Achieving-First-Investment-Grade-Rated-GPU-backed-Financing/default.aspx)
- The DDTL 4.0 contract is with Meta, worth at least $19B. [Bloomberg, 31 Mar 2026](https://www.bloomberg.com/news/articles/2026-03-31/coreweave-crwv-raises-8-5-billion-gpu-loan-backed-by-meta-deal)
- Michigan/Oracle campus: Blackstone funds put in about $2B of equity alongside Related Digital. [Related/Blackstone release via Bank of America, 24 Apr 2026](https://newsroom.bankofamerica.com/content/newsroom/press-releases/2026/04/related-digital-announces-financing-for--16-billion-oracle-data-.html)

**Blackstone + Magnetar**
- CoreWeave's 2024 facility: $7.5B led by Blackstone with Magnetar as co-lead (17 May 2024). Rate and maturity not confirmed. [Blackstone release, May 2024](https://www.blackstone.com/news/press/coreweave-secures-7-5-billion-debt-financing-facility-led-by-blackstone-and-magnetar/)

**CoreWeave's other delayed-draw term loans**
- DDTL 3.0: $2.6B, SOFR + 4.00%, matures 21 Aug 2030, tied to its OpenAI contract, led by Morgan Stanley and MUFG. [CoreWeave release, 31 Jul 2025](https://investors.coreweave.com/news/news-details/2025/CoreWeave-Closes-2-6-Billion-Secured-Debt-Financing-Facility-Strengthening-Market-Position-as-AI-Cloud-Leader/default.aspx)
- DDTL 5.0: $3.1B at SOFR + 4.50%, Ba2/BB+, two non-investment-grade customers. [CoreWeave release, 18 May 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-3-1-Billion-Loan-Facility-Expanding-Access-to-Public-Markets-for-GPU-Backed-Financing/default.aspx)
- DDTL 5.5: $2.6B at SOFR + 5.50%, matures 1 Sep 2031, Ba2 (Moody's) / BB+ (Fitch); capacity for Anthropic, Jane Street, Hudson River Trading. [CoreWeave release, Aug 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Closes-2-6-Billion-Loan-Facility-Expanding-Financing-Flexibility-for-AI-Infrastructure/default.aspx) and [The Energy Mag, 11 Aug 2026](https://theenergymag.com/news/2026-08-11/coreweave-ai-2-6-billion-wider-spread/)
- The spread tells the story: same borrower pays SOFR + 2.25% when Meta is the customer and SOFR + 5.50% when customers are unrated. (Derived from the three bullets above.)

**BlackRock**
- Meta El Paso: 80% owner of the bond issuer (see Morgan Stanley + JPMorgan above); also bought about $3B of Hyperion bonds. [Quartz, 21 Jul 2026](https://qz.com/blackrock-meta-texas-data-center-bonds-072126)
- With GIP, MGX and AIP: bought Aligned Data Centers at about $40B enterprise value, closed Jul 2026. [DCD, Jul 2026](https://www.datacenterdynamics.com/en/news/mgx-aip-and-blackrocks-gip-complete-40bn-acquisition-of-aligned-data-centers/)

**Brookfield**
- Crusoe: $750M credit facility from Brookfield's infrastructure debt platform. [Bisnow, 2025](https://www.bisnow.com/news/national/data-center/brookfield-crusoe-750m-financing-ai-factories-data-centers-129756)
- 5C Group: led $605M of new debt (Aug 2026). [5C release via Finviz, Aug 2026](https://finviz.com/news/380009/5c-secures-more-than-usd-14-billion-to-power-north-americas-ai-infrastructure)

**Ares**
- Vantage: $2.4B of debt financing, partly for Oracle/OpenAI-linked infrastructure. [Bloomberg, 10 Feb 2026](https://www.bloomberg.com/news/articles/2026-02-10/ares-lands-2-4-billion-loan-deal-for-vantage-data-centers)

**Eagle Point (private credit, mezzanine)**
- Nexus Data Centers, Hubbard, Texas (Anthropic anchor tenant): about $1.3B junior loan inside a roughly $16B package led by Morgan Stanley; Google guarantees the senior debt. [The Next Web summarising Bloomberg, Aug 2026](https://thenextweb.com/news/eagle-point-nexus-anthropic-texas-data-center-loan)

**Macquarie (preferred equity)**
- Applied Digital: $5.0B perpetual preferred facility at 12.75% dividend plus 15% of the HPC unit's common equity; minimum 1.80x return on redemption. [Applied Digital release, 2025](https://www.nasdaq.com/press-release/applied-digital-agrees-build-partnership-macquarie-asset-management-funding-50)

**Other named deals worth having**
- Nebius: $775M senior secured term loan at one-month Term SOFR + 2.5%, matures 31 Oct 2030, secured on deployed GPUs and an investment-grade customer contract (Jul 2026); lenders not named. [Zacks, Jul 2026](https://www.zacks.com/stock/news/2957068/can-nebius-775m-debt-facility-accelerate-its-global-ai-expansion)
- Nebius convertibles: $4.3B (1.25% 2031 and 2.625% 2033, Mar 2026) and $5.75B (0.50% 2030 and 4.50% 2034, Aug 2026). [Nebius, 24 Aug 2026](https://nebius.com/newsroom/nebius-group-announces-closing-of-private-offering-of-convertible-senior-notes-with-aggregate-gross-proceeds-of-approximately-5-75-billion)
- Lambda: about $1B of short-dated private debt arranged by JPMorgan to buy GPUs that Microsoft will lease. [DCD, Aug 2026](https://www.datacenterdynamics.com/en/news/lambda-secures-1bn-private-debt-to-purchase-nvidia-gpus-report/)
- IREN: $3.65B GPU financing against its Microsoft contract, SOFR + 2.25% delayed-draw loan and 5.96% fixed private placement, rated A (Fitch) / A (low) (DBRS). [AM Compute tracker, 10 Oct 2026; secondary](https://www.amcompute.com/rated-gpu-financings)
- Hut 8 Beacon Point (Texas): $4.25B of 6.129% notes, Moody's Baa2, on a 15-year lease (Jun 2026). [AM Compute tracker; secondary](https://www.amcompute.com/rated-gpu-financings)
- QTS (Blackstone): $3.25B term loans on 12 leased data centers (493.5 MW), rated A+ by KBRA, JPMorgan agent. [Latham & Watkins, 30 Jul 2026](https://www.lw.com/en/news/2026/07/latham-advises-on-qts-upsized-data-center-financing)
- DataBank: $2B construction loan for three pre-leased buildings at Red Oak, Texas. [The Real Deal, 22 Apr 2026](https://therealdeal.com/texas/2026/04/22/databank-snaps-up-2b-construction-loan-for-data-center-build/)
- Google's backstops of Fluidstack leases: $3.2B to TeraWulf, $1.73B to Cipher, about $1.3B to the Abernathy JV, plus River Bend. [Cipher release, 20 Nov 2025](https://www.nasdaq.com/press-release/cipher-mining-signs-additional-56-mw-10-year-ai-hosting-agreement-fluidstack-2025-11) and [The Block, Oct 2025](https://www.theblock.co/amp/post/376561/terawulf-expands-ai-push-9-5-billion-usd-google-backed-fluidstack-joint-venture-stock-jumps)
- Nvidia as credit support: up to $105B of guarantees for SB Energy's Ohio campus leased to OpenAI; total guarantee exposure about $118B at Oct 2026. [Futurum, 19 Nov 2026](https://futurumgroup.com/?p=98250)
- Apollo, BlackRock, Blackstone, Brookfield, Goldman and KKR agreed with Nvidia to raise more than $500B, mostly debt with compute as collateral. [Bisnow, Aug 2026](https://www.bisnow.com/news/national/data-center-capital-markets/biggest-wall-street-firms-plan-500b-financing-nvidia-ai-build-out)
- Market mood: Hyperion's 2049 bonds traded around 91 cents at one point in 2026. [Finimize, 2026; secondary, undated](https://finimize.com/content/metas-beignet-bonds-are-testing-ais-off-balance-sheet-boom)

---

## D. The developer's economics

**Fees, promote, hurdle, split (best single source)**
- Example JV terms for hyperscaler development: development management fee about 4-5% of total capex. [Alantra, 2024 Data Centre M&A Review, p.5, Jan 2025](https://www.alantra.com/wp-content/uploads/2025/01/Data-center-activity-2024-vF.pdf)
- Ongoing management fee 3-4.5% of revenue (excluding power); sales commission 3-5% of total contract value. [Alantra, Jan 2025](https://www.alantra.com/wp-content/uploads/2025/01/Data-center-activity-2024-vF.pdf)
- Preferred return: hurdle for the financial investor of 10-12%, depending on target IRR. [Alantra, Jan 2025](https://www.alantra.com/wp-content/uploads/2025/01/Data-center-activity-2024-vF.pdf)
- Ownership: "typically, the operator will own 20-25% of the project but may vary greatly"; construction cost guarantees are unusual, overrun risk is shared. [Alantra, Jan 2025](https://www.alantra.com/wp-content/uploads/2025/01/Data-center-activity-2024-vF.pdf)
- Development yield 7.5-8.5% for a 15-year triple-net lease to a major hyperscaler; exit cap rate 5-7%. [Alantra, Jan 2025](https://www.alantra.com/wp-content/uploads/2025/01/Data-center-activity-2024-vF.pdf)
- Waterfall: return capital first, then a preferred return "e.g., an 8-10% IRR", then the developer's promote, "e.g., 20%" of remaining profit; forced-sale date often 7-10 years in. [BCLP, 3 Mar 2026](https://www.bclplaw.com/en-US/events-insights-news/the-rise-of-strategic-joint-ventures-and-alternative-structures-in-data-centre-investment.html)
- Governance: AI-infra JVs are usually majority capital partner / minority operator, as in Blackstone-Digital Realty and Blue Owl-Meta. [Ankura, May 2026](https://jvalchemist.ankura.com/wp-content/uploads/2026/05/Ankura-The-JV-Advantage-in-AI-Infrastructure.pdf)

**Equity splits in named deals**
- Meta Hyperion: Blue Owl 80% / Meta 20%. [Bisnow, Oct 2025](https://www.bisnow.com/news/national/data-center-capital-markets/meta-pushes-its-largest-data-center-project-off-its-books-with-27b-joint-venture-131490)
- Meta El Paso: BlackRock 80% / Meta 20%. [Quartz, 21 Jul 2026](https://qz.com/blackrock-meta-texas-data-center-bonds-072126)
- TeraWulf / Fluidstack Abernathy JV: TeraWulf 51%, 168 MW, 25-year lease worth about $9.5B. [The Block, Oct 2025](https://www.theblock.co/amp/post/376561/terawulf-expands-ai-push-9-5-billion-usd-google-backed-fluidstack-joint-venture-stock-jumps)
- Applied Digital / Macquarie: Applied keeps 85% of the HPC unit's common; Macquarie gets 15% plus the 12.75% preferred. [Applied Digital release, 2025](https://www.nasdaq.com/press-release/applied-digital-agrees-build-partnership-macquarie-asset-management-funding-50)
- AWS / Blackstone BXDC: Blackstone 75.1%, AWS keeps about 25% and leases back. [Pulse 2.0, Nov 2026](https://pulse2.com/blackstone-digital-infrastructure-trust-announces-5-billion-aws-data-center-transaction)

**Loan-to-cost and spreads for pre-leased builds**
- Top-credit hyperscaler leases: up to 85% loan-to-cost at low-200s bp spreads. [JLL North America Data Center Report Midyear 2026, 11 Aug 2026](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers.html)
- Non-credit tenants: 70-80% loan-to-cost, spreads 200-300 bp wider than investment-grade construction loans. [JLL, 11 Aug 2026](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers.html)
- Hut 8 River Bend: project finance expected to cover up to 85% of cost (Google-backstopped lease). [DCD, Dec 2025](https://www.datacenterdynamics.com/en/news/hut-8-signs-245mw-capacity-deal-with-fluidstack-as-part-of-multi-gigawatt-partnership-with-anthropic)
- Banks quoted 60-90% loan-to-value on a build-to-suit hyperscale platform raise. [Alantra, p.14, Jan 2025](https://www.alantra.com/wp-content/uploads/2025/01/Data-center-activity-2024-vF.pdf)
- Private credit prices about 150-200 bp above bank construction debt. [White & Case Debt Explorer, 2026](https://debtexplorer.whitecase.com/explorer/charticle/print/3696377)
- Typical bank tenor seen in the mega-deals: four years plus two one-year extensions (construction then mini-perm). [Bloomberg, 4 Sep 2025](https://www.bloomberg.com/news/articles/2025-09-04/banks-ready-38-billion-of-debt-for-data-centers-tied-to-oracle)
- 80.4% of capacity under construction in primary US markets was pre-leased in H1 2026 (74.3% a year earlier); lenders lend almost only against pre-leases. [CBRE H1 2026, 27 Aug 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)

**Yield on cost and exit cap rate**
- Sector-wide assumption: yield on cost 8-10%, valuation cap rates 5.5-6.5%, construction $10-12M/MW. [RCLCO, 17 Feb 2026](https://www.rclco.com/publication/data-center-pipeline-boom-or-bubble/)
- Digital Realty: 1.2 GW under construction, $16.5B pipeline, 61% pre-leased, 11.4% average expected yield (Q1 2026); 11.9% the quarter before. [Digital Realty Q1 2026 call, 23 Apr 2026](https://www.fool.com/earnings/call-transcripts/2026/04/23/digital-realty-dlr-q1-2026-earnings-transcript/)
- Hard 2026 comparable: Blackstone's BXDC buying 75% of 13 new AWS powered shells (647 MW) at $5.0B gross value and a 7.0% initial cap rate; 12-year triple-net lease, 2.75% annual escalator; about $2.5B of non-recourse mortgage debt. [Pulse 2.0, announced 16 Nov 2026](https://pulse2.com/blackstone-digital-infrastructure-trust-announces-5-billion-aws-data-center-transaction) and [Finimize, Nov 2026](https://finimize.com/content/blackstones-new-data-center-reit-starts-with-a-5-billion-aws-deal)
- Class A data center cap rates ran 100-150 bp above the 10-year Treasury (H2 2025). CBRE's H1 2026 edition gives no cap rate figure. [CBRE H2 2025](https://www.cbre.com/insights/books/north-america-data-center-trends-h2-2025)
- So the developer's spread is roughly 150-450 bp: build at an 8-10% yield, sell at 5.5-7%. (Derived from RCLCO, Alantra and BXDC figures above.)
- Only $1.7B of data center investment sales closed in H1 2026, against $4.9B of single-asset CMBS: owners refinance more than they sell. [CBRE H1 2026, 27 Aug 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)

**Cost base**
- Shell for AI workloads $8-14M/MW; $21-31M/MW including GPUs and servers; physical and electrical infrastructure is 30-50% of total. [Cleary Gottlieb, 9 Sep 2026](https://www.clearygottlieb.com/news-and-insights/publication-listing/financing-the-data-center-boom)
- JLL forecast: average global build cost up 6% to $11.3M/MW in 2026 (shell and core only). [JLL 2026 Global Data Center Outlook](https://www.jll.com/en-us/insights/market-outlook/data-center-outlook.html)
- Rents: 3-10 MW deals up 8.3% in H1 2026; 10 MW+ up 6.7%; primary-market vacancy 1.4%. [CBRE H1 2026, 27 Aug 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)
- Not confirmed: a 2026 broker figure for the typical promote percentage (the only numbers are BCLP's illustrative 20% and Alantra's 20-25% operator stake).

---

## E. Who does what

**Crusoe (Denver)**
- Role: finds or co-develops sites, designs, builds and operates; "vertically integrated", makes its own electrical gear in Colorado, Oklahoma and Louisiana; also sells GPU cloud (Crusoe Cloud). [Crusoe, 9 Jun 2026](https://www.crusoe.ai/resources/newsroom/crusoes-contracted-ai-infrastructure-capacity-approaches-5-gigawatts-across-data-centers-and-cloud)
- At Abilene, Lancium owns the land and manages power; Crusoe designs, builds and operates; Blue Owl and Primary Digital fund and co-own; Oracle is the tenant; OpenAI is Oracle's customer. [Sacra, 2026; secondary](https://sacra.com/c/crusoe/) and [Crusoe JV release, 21 May 2025](https://www.crusoe.ai/resources/newsroom/crusoe-blue-owl-capital-and-primary-digital-infrastructure-enter-joint-venture)
- Abilene flagship: 1.2 GW, eight buildings, about 4M sq ft; construction began Jun 2024; first two buildings live 30 Sep 2025. [Crusoe, 30 Sep 2025](https://crusoe.ai/resources/newsroom/crusoe-announces-flagship-abilene-data-center-is-live)
- Second Abilene campus: 900 MW for Microsoft (announced 27 Mar 2026), taking Abilene to 2.1 GW; OpenAI had backed away from the expansion. [Bloomberg, 27 Mar 2026](https://www.bloomberg.com/news/articles/2026-03-27/microsoft-rents-data-center-project-developed-for-oracle-openai)
- Scale: 4.9 GW contracted (Jun 2026), more than 6 GW by Sep 2026; pipeline over 40 GW; more than $140B of contracted revenue. [SiliconANGLE, 17 Sep 2026](https://siliconangle.com/2026/09/17/ai-data-center-builder-crusoe-valued-at-30-9b-in-3-9b-round/)
- Money: $3.9B Series F at $30.9B valuation (Atreides, Mubadala, Valor; Nvidia participating), Sep 2026. [SiliconANGLE, 17 Sep 2026](https://siliconangle.com/2026/09/17/ai-data-center-builder-crusoe-valued-at-30-9b-in-3-9b-round/)
- Other sites: a Childress, Texas campus with Lancium (1.4 GW per the DCD headline; another summary says 1 GW; Jul 2026); a Texas campus for Google; one in Missouri. [DCD, Jul 2026](https://www.datacenterdynamics.com/en/news/crusoe-to-develop-14gw-data-center-campus-in-childress-texas/)
- Wyoming (1.8 GW, with Tallgrass): paused in Jun 2026 at the customer's request; on 6 Nov 2026 Crusoe said Google had acquired the site. [Bloomberg, 9 Jun 2026](https://news.bloomberglaw.com/artificial-intelligence/crusoe-touts-5-gigawatts-of-data-centers-pauses-wyoming-site) and [Crusoe, 6 Nov 2026](https://www.crusoe.ai/resources/newsroom/crusoe-wyoming-data-center-campus-update)
- Power: ordered 13 ProEnergy PE6000 aeroderivative sets (650 MW) in Apr 2026 for delivery by summer 2027. [Power Engineering, 16 Apr 2026](https://www.power-eng.com/gas/data-center-power-crunch-lifts-engines-aeroderivatives-into-larger-role/)

**Fluidstack (London)**
- Role: the tenant-operator in the middle. It leases powered shells from developers (TeraWulf, Cipher, Hut 8), installs and runs the compute for an AI lab, and its rent is backstopped by Google. [Hut 8 release, Dec 2025](https://www.barchart.com/story/news/36663417/hut-8-announces-ai-infrastructure-partnership-with-anthropic-and-fluidstack)
- Anthropic named Fluidstack to build and operate custom data centers under its $50B US plan (Nov 2025), first sites in Texas and New York, online in 2026. [Yahoo Finance, Nov 2025](https://finance.yahoo.com/news/anthropic-announces-50-billion-data-155247322.html)
- TeraWulf (Lake Mariner, NY): two 10-year hosting agreements worth $6.7B; Google backstop $3.2B. [Sacra, 2026; secondary](https://sacra.com/c/fluidstack)
- TeraWulf/Fluidstack Abernathy, Texas JV: 168 MW critical IT (240 MW gross), 25-year lease about $9.5B, TeraWulf 51%, delivery 2H 2026. [The Block, Oct 2025](https://www.theblock.co/amp/post/376561/terawulf-expands-ai-push-9-5-billion-usd-google-backed-fluidstack-joint-venture-stock-jumps)
- Cipher Barber Lake, Texas: 168 MW then the full 300 MW site, 10-year lease, about $3.8B contracted; Google backstop $1.73B and warrants for about 5.4% of Cipher. [Cipher, 20 Nov 2025](https://www.nasdaq.com/press-release/cipher-mining-signs-additional-56-mw-10-year-ai-hosting-agreement-fluidstack-2025-11)
- Hut 8 River Bend, Louisiana: 245 MW IT (330 MW utility), 15-year lease worth $7.0B, up to $17.7B with renewals; for Anthropic; first halls early 2027. [DCD, Dec 2025](https://www.datacenterdynamics.com/en/news/hut-8-signs-245mw-capacity-deal-with-fluidstack-as-part-of-multi-gigawatt-partnership-with-anthropic)
- Money: $830M Series A at $7.5B (Jan 2026, disclosed Jul 2026); then about $1.5B led by Jane Street at $18B (reported Aug-Sep 2026, not confirmed by the company). [SiliconANGLE, 21 Jul 2026](https://siliconangle.com/2026/07/21/ai-data-center-builder-fluidstack-raises-830m-7-5b-valuation/) and [Dealroom, 2026; secondary](https://dealroom.co/news/157101-fluidstack-raises-1-5b-led-by-jane-street-valuation-quadruples-to-18b-in/)
- Now also building: prefabricated modules, target build time about six months. [SiliconANGLE, 21 Jul 2026](https://siliconangle.com/2026/07/21/ai-data-center-builder-fluidstack-raises-830m-7-5b-valuation/)
- Not confirmed: current status of Fluidstack's 1 GW France project.

**CoreWeave**
- Role: GPU cloud; mostly leases shells from developers (e.g. Applied Digital) and owns the chips, financed by contract-backed loans. Owned-versus-leased split not confirmed.
- Scale at 30 Sep 2026: over 1.7 GW active, over 4.6 GW contracted, $132.5B revenue backlog; 2026 capex guide $37-39B; Q3 revenue $3.66B. [Baxtel, Nov 2026](https://baxtel.com/news/coreweave-tops-1-7gw-active-power-as-backlog-reaches-132-5b) and [Pulse 2.0, Nov 2026](https://pulse2.com/coreweave-record-q3-revenue-reaches-3-66-billion-as-backlog-grows-to-132-5-billion/)

**Nebius**
- Role: GPU cloud that increasingly builds its own sites, plus colocation; customers include Microsoft and Meta, over $40B contracted with investment-grade customers. [The Next Web, 2026](https://thenextweb.com/news/nebius-loan-citi-3-5-billion-gpus-data-centres)
- Q3 2026: revenue $981M; more than 4 GW contracted power, 5 GW target for year-end; 2026 capex about $27B; part of its New Jersey capacity for Microsoft slips to Q2 2027. [StockAnalysis, 12 Nov 2026](https://stockanalysis.com/news/nebius-q3-2026-earnings/) and [Blockspace, Nov 2026](https://blockspace.media/insight/nebius-cuts-2026-revenue-outlook/)

**Lambda**
- Role: GPU cloud, leases data center space (15 US sites), owns chips; customers include Microsoft (multibillion deal, Nov 2025) and Nvidia itself (about 18,000 GPUs leased back, $1.5B over four years). [TechCrunch, 3 Nov 2025](https://www.techcrunch.com/2025/11/03/lambda-inks-multi-billion-dollar-ai-infrastructure-deal-with-microsoft/) and [The Next Web, 20 May 2026](https://thenextweb.com/news/lambda-hudson-river-trading-cloud-deal-nvidia-chips)

**Nscale (London)**
- Role: GPU cloud and developer; Microsoft deal for about 200,000 GB300 GPUs (Oct 2025): about 104,000 at a 240 MW Texas campus leased from Ionic Digital, 52,000 in Narvik (JV with Aker), 12,600 in Sines. [TechCrunch, 15 Oct 2025](https://techcrunch.com/2025/10/15/nscale-inks-massive-ai-infrastructure-deal-with-microsoft/)
- 2026: Microsoft declined the option to expand Texas and pulled out of Loughton, UK over grid delay; Nscale filed for an IPO in Sep 2026. [The Next Web citing FT, Nov 2026](https://thenextweb.com/news/microsoft-rejects-nscale-texas-option)
- Monarch campus, West Virginia: 2 GW of Caterpillar gas engines ordered. [Power Engineering, 16 Apr 2026](https://www.power-eng.com/gas/data-center-power-crunch-lifts-engines-aeroderivatives-into-larger-role/)

**IREN**
- Role: owns land, grid connection and buildings and now the GPUs too; ex-bitcoin miner. $9.7B five-year Microsoft contract with 20% prepayment (Nov 2025); 750 MW Childress campus. [Yahoo Finance, 3 Nov 2025](https://finance.yahoo.com/news/iren-signs-microsoft-9-7-132523930.html)
- Quarter to 30 Sep 2026: AI cloud revenue $200M; backlog $20.3B; Horizon 1 delivered to Microsoft; a new five-year contract at "about $22 million per megawatt" (basis as stated by IREN) with 90% of GPU capex prepaid by the customer. [IREN release, 5 Nov 2026](https://globenewswire.com/news-release/2026/11/05/3397020/0/en/iren-reports-q1-fy27-results.html)

**Applied Digital**
- Role: pure developer-landlord (builds and owns, tenant brings chips). Polaris Forge 1, North Dakota: 400 MW fully leased to CoreWeave, about $11B over roughly 15 years. [Yahoo Finance, 2025](https://finance.yahoo.com/markets/stocks/articles/applied-digital-signed-major-lease-130003686.html)
- Over 1 GW contracted across four campuses; $31B contracted baseline revenue (2026). [Finviz, 2026](https://finviz.com/news/356102/applied-digital-reaches-significant-milestone-surpassing-1-gw-of-contracted-capacity-with-us-based-high-investment-grade-hyperscaler-lease-at-fourth-campus-polaris-forge-3)

**Vantage Data Centers**
- Role: private developer-owner-operator. Frontier, Shackelford County, Texas: 1,200 acres, 10 buildings, 1.4 GW, more than $25B, first building 2H 2026; tenant Oracle for OpenAI. [Vantage site, 2026](https://vantage-dc.com/data-center-locations/north-america/shackelford-county-tx)

**Aligned Data Centers (Dallas)**
- Role: developer-owner-operator; 51 campuses, more than 6.4 GW operating and planned; sold for about $40B to AIP, MGX and BlackRock's GIP (closed Jul 2026), with $5B more growth capital. [DCD, Jul 2026](https://www.datacenterdynamics.com/en/news/mgx-aip-and-blackrocks-gip-complete-40bn-acquisition-of-aligned-data-centers/)

**QTS (Blackstone)**
- Role: developer-owner-operator for hyperscalers; more than 90 properties in 15 states, more than 5 GW under contract; funds itself through CMBS/ABS and rated term loans. [Commercial Search, 2026](https://www.commercialsearch.com/news/blackstones-qts-to-secure-870m-refi/)

**STACK Infrastructure**
- Role: developer-owner-operator. Project Jupiter (with BorderPlex), Santa Teresa, New Mexico: four buildings, about 2.2 GW projected, leased to Oracle for OpenAI; county issued breach notices in late 2026. [Epoch AI, 17 Apr 2026](https://epoch.ai/blog/openai-stargate-where-the-us-sites-stand) and [Albuquerque Journal, 2026](https://www.abqjournal.com/news/project-jupiter-in-potential-breach-of-county-agreement/3150559)

**Related Digital**
- Role: real-estate developer arm of Related Companies. Saline Township, Michigan: three single-storey buildings, more than 1 GW, $16B, Oracle tenant for OpenAI; construction began Feb 2026; Blackstone equity, PIMCO-anchored debt. [Related/Blackstone release, 24 Apr 2026](https://newsroom.bankofamerica.com/content/newsroom/press-releases/2026/04/related-digital-announces-financing-for--16-billion-oracle-data-.html)

---

## F. Long-wait equipment in 2026

Note: headquarters cities marked "(HQ, general knowledge)" were not re-verified against a source in this pass.

**Large power transformers**
- Wait: "up to four years" for some high-capacity units. [Reuters via Kitco, 11 May 2026](https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots)
- Survey averages: power transformers 128 weeks, generator step-up units 144 weeks (Wood Mackenzie Q2 2025). [EEPower, 2025](https://eepower.com/market-insights/transformer-supply-chain-woes-persist-as-energy-demand-grows/)
- Step-up transformer lead times passed 160 weeks in Q1 2026; high-voltage breakers 125 weeks in 2H 2025 (77 weeks in 2023). [Cybernews citing Wood Mackenzie, 2026; secondary](https://cybernews.com/tech/data-center-power-utilities-grid-equipment/)
- Demand for step-up transformers rose 274% from 2019 to 2025; prices up about 80% in five years. [Reuters via Kitco, 11 May 2026](https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots)
- Estimated 2026 shortfall: 15% for power transformers. [POWER magazine citing Wood Mackenzie, 2026](https://powermag.com/transformers-in-2026-shortage-scramble-or-self-inflicted-crisis/)
- Maker: Hitachi Energy (Zurich, Switzerland; HQ, general knowledge): $457M large-transformer plant in South Boston, Virginia, USA, online 2028; components plant in Alamo, Tennessee, mid-2027. [ENR, 2026](https://www.enr.com/articles/63252-hitachi-breaks-ground-on-457m-va-large-power-transformer-plant-expansion)
- Maker: Siemens Energy (Munich, Germany; HQ, general knowledge): new transformer factory in Charlotte, North Carolina, USA, due online in 2026; US spend raised to $421M. [Reuters via Kitco, 11 May 2026](https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots)
- Maker: Virginia Transformer (Roanoke, Virginia, USA): new plant in Muscle Shoals, Alabama, 1,100 jobs. [Governor of Alabama, May 2026](https://governor.alabama.gov/newsroom/2026/05/governor-ivey-announces-virginia-transformer-plant-will-bring-1100-jobs-to-northwest-alabama/)
- Importers filling the gap: LS Electric (South Korea), $312M of 525 kV units for a US data center, delivery 2027-2029; Astor Enerji (Turkey), $769M for 2026-2028. [Reuters via Kitco, 11 May 2026](https://www.kitco.com/news/off-the-wire/2026-05-11/us-power-transformer-buyers-scramble-imports-factory-slots)
- Not confirmed here: factory details for HD Hyundai Electric (Alabama) and Hyosung HICO (Memphis).

**Medium-voltage switchgear**
- Wait: 15 kV gear 52-80 weeks, 38 kV 78-104 weeks, against about 24 weeks before the pandemic; data-center-spec gear can reach two to three years. [IndustrialSage citing contractor data, 2026; secondary](https://www.industrialsage.com/switchgear-lead-times-2026/)
- Maker: Eaton (Dublin, Ireland; HQ, general knowledge): new medium-voltage switchgear plant in Bellevue, Nebraska, USA ($30M, production 1H 2027), part of a $500M US expansion; $242M+ plant in Arkansas. [Eaton release, 8 Apr 2026](https://www.businesswire.com/news/home/20260408952863/en/Eaton-Expands-Operations-in-Nebraska-with-New-Manufacturing-Facility-to-Meet-Increasing-Switchgear-Demand-Driven-by-AI-Data-Center-Boom)
- Maker: Siemens (Munich, Germany): $30M plant with Jabil in Prince George County, Virginia, USA, production from fall 2026. [pv magazine USA, 28 May 2026](https://pv-magazine-usa.com/2026/05/28/siemens-and-jabil-to-expand-electrical-equipment-manufacturing-in-virginia/)
- Maker: Schneider Electric (Rueil-Malmaison, France; HQ, general knowledge): new SF6-free 38 kV platform, orders from 2027, first deliveries 2028. [TechTarget, 2026](https://www.techtarget.com/it-infrastructure/news/366651545/Schneider-software-defined-switchgear-targets-AI-data-center-delays)
- Not confirmed: ABB's 2026 lead times or US factory moves.

**Backup diesel generators**
- Wait: industry norm 70-90 weeks; Generac claims 30-35 weeks for open sets and under 50 weeks packaged. [Data Center Frontier, 2025-2026](https://www.datacenterfrontier.com/energy/article/55281190/generac-sharpens-focus-on-data-center-power-with-scalable-diesel-and-natural-gas-generators)
- Other quoted ranges: 72-104 weeks. [Enki AI, 2026; secondary](https://enkiai.com/data-center/backup-generators-hyperscale-market/)
- Maker: Caterpillar (Irving, Texas, USA; HQ, general knowledge): record $78B backlog; large-engine orders booked to 2029; aims for nearly 3x 2024 large-engine capacity by 2030; adding assembly at Winston-Salem, North Carolina. [Baxtel on Q3 results, 5 Nov 2026](https://baxtel.com/news/caterpillar-ramps-engine-and-turbine-output-as-data-center-orders-reach-2029)
- Maker: Rolls-Royce Power Systems / mtu (Friedrichshafen, Germany; HQ, general knowledge): generator sets in Mankato, Minnesota, USA, capacity more than doubling to 4,000 Series 4000 sets a year. [Rolls-Royce, 2026](https://www.rolls-royce.com/media/press-releases/2026/09-07-2026-rr-cuts-ribbon-on-new-usd-24m-expansion-in-mankato-minnesota.aspx)
- Rolls-Royce mtu engines are built in Aiken, South Carolina, USA; $75M expansion due by Jul 2027. [Rolls-Royce, 15 Jul 2025](https://www.rolls-royce.com/media/press-releases/2025/15-07-2025-rr-increases-us-manufacturing-capabilities-in-south-carolina.aspx)
- Maker: Cummins (Columbus, Indiana, USA; HQ, general knowledge). Factory expansion details not confirmed.

**Large gas turbines**
- Wait: more than five years from order to delivery; a unit ordered today would on average start operating in 2031. [EPRI's Bobby Noble in Utility Dive, 23 Mar 2026](https://www.utilitydive.com/news/5-year-waits-and-rising-costs-how-demand-is-redefining-the-gas-turbine-mar/)
- Price: about $2,000/kW to $3,000/kW in six months. [Utility Dive, 23 Mar 2026](https://www.utilitydive.com/news/5-year-waits-and-rising-costs-how-demand-is-redefining-the-gas-turbine-mar/)
- Maker: GE Vernova (Cambridge, Massachusetts, USA; HQ, general knowledge): backlog plus slot reservations 122 GW at Q3 2026 (64 GW orders, 58 GW reservations), at least 130 GW expected by year-end. [GE Vernova 8-K, 28 Oct 2026](https://www.sec.gov/Archives/edgar/data/0001996810/000199681026000162/gev3q2026form8-k10282026.pdf) and [Turbomachinery, 29 Oct 2026](https://www.turbomachinerymag.com/view/ge-vernova-q3-2026-gas-power-backlog-122-gw-trench-acquisition)
- GE Vernova main plant: Greenville, South Carolina, USA ($160M expansion, finishing around end-2026). [Industrial Info, Apr 2026](https://www.industrialinfo.com/news/article/siemens-ge-vernova-increase-us-investment-to-meet-gas-turbine-power-demand--352984)
- GE Vernova output target: 20 GW a year by Q3 2026, 24 GW a year in 2028; it has already sold delivery slots for 2032. [GE Vernova Q2 2026 8-K](https://www.sec.gov/Archives/edgar/data/0001996810/000199681026000147/gev2q2026form8-k.pdf) and [Benzinga, Oct 2026](https://www.benzinga.com/node/62663687)
- Maker: Siemens Energy (Munich, Germany): about 60 GW backlog, booked out to fiscal 2028, 2029-2030 filling fast; US turbine site in Charlotte, North Carolina. [S&P Global, 30 Jun 2026](https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/063026-siemens-energy-lifts-global-gas-turbine-outlook-on-data-center-demand) and [Bisnow, 2026](https://www.bisnow.com/news/charlotte/industrial/siemens-energy-finalizes-421m-expansion-plans-in-north-carolina-133058)
- Maker: Mitsubishi Power (Mitsubishi Heavy Industries, Tokyo, Japan; HQ, general knowledge): 35 GW large-frame backlog; $490M expansion of Savannah Machinery Works, Georgia, USA (23 Oct 2026). [Power Engineering, Oct 2026](https://www.power-eng.com/gas/turbines/mitsubishi-power-gas-turbine-savannah-georgia/)

**Aeroderivative and small turbines**
- Wait: aeroderivatives about 40 months; small and medium frames about two years; large combined-cycle up to six years (Enverus). [Pipeline & Gas Journal, Sep 2026](https://pgjonline.com/news/2026/september/dash-for-small-gas-turbines-set-to-impact-data-center-costs)
- EPRI gives 18-36 months for smaller turbines. [Utility Dive, 23 Mar 2026](https://www.utilitydive.com/news/5-year-waits-and-rising-costs-how-demand-is-redefining-the-gas-turbine-mar/)
- Maker: ProEnergy (Sedalia, Missouri, USA) rebuilds jet-engine cores into 50 MW PE6000 sets; 13 units ordered by Crusoe Apr 2026, due summer 2027 (about 15 months). [Power Engineering, 16 Apr 2026](https://www.power-eng.com/gas/data-center-power-crunch-lifts-engines-aeroderivatives-into-larger-role/)
- Caterpillar (Solar Turbines): turbine orders extend into 2030; new capacity in Wamego, Kansas. [Baxtel, 5 Nov 2026](https://baxtel.com/news/caterpillar-ramps-engine-and-turbine-output-as-data-center-orders-reach-2029)
- Not confirmed: current GE Vernova LM2500/LM6000 and Baker Hughes NovaLT lead times.

**Reciprocating gas engines**
- Wait: quoted from a month to a year or more depending on size; commonly positioned as deliverable within about 24 months. [TechRepublic, 2026](https://www.techrepublic.com/article/news-inside-the-race-to-power-ai-data-centers/)
- Maker: Wärtsilä (Helsinki, Finland; HQ, general knowledge): 412 MW order (40 x 34SG engines) for an Ohio hyperscale site, operation early 2028; more than 1.6 GW of US data center engines across four projects. [Power Engineering, 16 Apr 2026](https://www.power-eng.com/gas/data-center-power-crunch-lifts-engines-aeroderivatives-into-larger-role/)
- Maker: INNIO Jenbacher (Jenbach, Austria; HQ, general knowledge): 1.25 GW framework with Rehlko over three years. [Power Engineering, 16 Apr 2026](https://www.power-eng.com/gas/data-center-power-crunch-lifts-engines-aeroderivatives-into-larger-role/)
- Maker: Caterpillar: 2 GW of G3500-series engines for Nscale's Monarch campus; restarting the 10 MW MaK gas engine, first units Q4 2026. [Baxtel, 5 Nov 2026](https://baxtel.com/news/caterpillar-ramps-engine-and-turbine-output-as-data-center-orders-reach-2029)

**Fuel cells**
- Wait: Bloom Energy says it can deliver in as little as 90 days; it deployed for Oracle in 55 days. [Motley Fool, 31 Jul 2026](https://www.fool.com/investing/2026/07/31/bloom-energy-vs-the-grid-why-data-centers-are-choo/)
- Maker: Bloom Energy (San Jose, California, USA; HQ, general knowledge): Fremont, California plant going from 1 GW to 2 GW a year by end-2026; each further 1 GW takes 6-9 months and $100-150M, up to 5 GW. [Bloom 10-K for FY2025](https://www.sec.gov/Archives/edgar/data/1664703/000162828026006516/be-20251231.htm)
- Bloom backlog about $20B (Feb 2026); 2026 revenue guide $3.9-4.2B. [Motley Fool via Webull, 2026; secondary](https://www.webull.com/news/15636272317613056)
- Not confirmed: a second or third fuel-cell maker with data-center-scale 2026 lead times.

**Chillers**
- Wait: 12-18 months "routinely" for chillers and cooling components. [Bisnow panel report, 25 Oct 2026 (paywalled; figure from search excerpt)](https://www.bisnow.com/news/national/data-center-development/ai-boom-keeps-data-center-supply-chains-stretched-to-the-breaking-point)
- Alternative estimate: about 35 weeks average, 3-49 weeks air-cooled, 12-60 weeks custom water-cooled (disputed). [Energy Solutions Intelligence, 1 Nov 2026; secondary](https://energy-solutions.co/supply-chain/ai-data-centers/data-center-chiller-compressors-refrigerants-lead-times)
- New capacity: Modine (Racine, Wisconsin, USA) opened a 682,000 sq ft Airedale chiller plant in Grand Prairie, Texas (Nov 2026). [BizTimes, Nov 2026](https://biztimes.com/modines-data-center-boom-drives-double-digit-sales-increase-as-100-million-expansion-ramps-up-across-u-s/)
- New capacity: LG Electronics (Seoul, South Korea) building its first US chiller plant in Isle of Wight County, Virginia, production 1H 2027. [Manufacturing.net, 2026](https://www.manufacturing.net/energy/news/22975530/lgs-new-us-factory-will-produce-chillers-for-ai-data-centers)
- Vertiv (Westerville, Ohio, USA; HQ, general knowledge): doubling chiller capacity at Tognana, Italy by end-2026. [CXOToday, 2026](https://cxotoday.com/media-coverage/vertiv-expands-global-manufacturing-capacity-for-ai-ready-data-center-cooling-solutions/)
- Johnson Controls (York brand): HVAC orders up 44% on data centers. [ACHR News, 2026](https://www.achrnews.com/articles/166977-johnson-controls-hvac-orders-jump-44-as-data-centers-boom)
- Not confirmed: Trane and Carrier 2026 chiller lead times and factory cities.

**Coolant distribution units (CDUs)**
- Wait: up to a year at some vendors; demand "4-5x greater than supply" (LiquidStack's CEO, a vendor's view). [Fierce Network, 2026](https://www.fierce-network.com/cloud/ai-boom-heats-demand-data-center-cooling-tech)
- About 40 vendors now sell CDUs. [Dell'Oro Group, 2026](https://www.delloro.com/?p=4102)
- LiquidStack (Carrollton, Texas, USA; general knowledge) took a 300 MW CDU order from a US operator (Jan 2026). [HPCwire, Jan 2026](https://www.hpcwire.com/off-the-wire/liquidstack-secures-300-megawatt-cdu-order-from-major-us-data-center-operator)
- Other makers: Vertiv; Motivair by Schneider Electric (Buffalo, New York; general knowledge), now with a 2.5 MW unit; CoolIT (Calgary, Canada; general knowledge). [Channel Insider, 2026](https://www.channelinsider.com/ai/emerging-tech/motivair-ai-factories-cooling-solution/)
- Per-rack liquid cooling content: about $50,000 for a GB300 NVL72 rack, about $56,000 for the next generation (Morgan Stanley). [Tom's Hardware, 2025-2026](https://www.tomshardware.com/pc-components/cooling/cooling-system-for-a-single-nvidia-blackwell-ultra-nvl72-rack-costs-a-staggering-usd50-000-set-to-increase-to-usd56-000-with-next-generation-nvl144-racks)

**Site-level context**
- Grid power for existing projects is largely committed through 2030 in most US markets (CBRE); 46 projects plan 56 GW behind the meter, about 30% of tracked planned capacity. [Power Engineering, 16 Apr 2026](https://www.power-eng.com/gas/data-center-power-crunch-lifts-engines-aeroderivatives-into-larger-role/)

---

## G. Networking procurement

- Share of cost: networking is "more than 10 percent" of system cost, possibly up to 30% if all networking is counted. [The Register, 27 Jun 2025](https://www.theregister.com/2025/06/27/analysis_network_computing/)
- Another framing: roughly 5-10% of data center capex today, heading to 15-20% by 2030. [Data Center Knowledge, 2026](https://www.datacenterknowledge.com/switches-routers/the-switch-is-the-bottleneck-why-ai-infrastructure-has-a-network-problem)
- Working range for an explainer: about 10-20% of cluster cost; no primary breakdown found (SemiAnalysis's model is paid).
- Ethernet now leads InfiniBand in AI back-end networks; Ethernet switch sales in AI clusters more than doubled. [Dell'Oro Group, 2026](https://www.delloro.com/newsroom/ethernet-more-than-doubles-size-of-infiniband-as-the-leading-fabric-for-ai-scale-out-networks-in-2025/)
- Switch silicon: Broadcom says it has secured leading-edge wafer, HBM and substrate capacity for 2026-2028. [Broadcom Q1 FY2026 call, 4 Mar 2026](https://www.fool.com/earnings/call-transcripts/2026/03/04/broadcom-avgo-q1-2026-earnings-call-transcript)
- Switch lead times in weeks: not confirmed (no Arista, Nvidia Spectrum or Tomahawk 6 figure found).
- Lasers: Lumentum's CEO says the indium phosphide gap "has now surpassed that of DRAM and NAND". [TrendForce, 6 Aug 2026](https://trendforce.com/news/2026/08/06/news-inp-shortage-emerges-as-ai-optical-interconnect-bottleneck/)
- Lumentum: all EML laser capacity committed through 2027 under long-term agreements; still shipping more than 30% below demand. [Tom's Hardware, 2026](https://www.tomshardware.com/tech-industry/semiconductors/lumentum-ceo-says-the-indium-phosphide-shortage-will-become-worse-than-memory)
- Nvidia committed $2B each to two indium phosphide laser suppliers in Mar 2026 with long-term supply agreements. [TrendForce, 6 Aug 2026](https://trendforce.com/news/2026/08/06/news-inp-shortage-emerges-as-ai-optical-interconnect-bottleneck/)
- China refines about 70% of the world's indium. [TrendForce, 6 Aug 2026](https://trendforce.com/news/2026/08/06/news-inp-shortage-emerges-as-ai-optical-interconnect-bottleneck/)
- Each 800G transceiver uses four InP EML lasers, each 1.6T uses eight; capacity is pre-allocated to strategic customers. [Yole Group, 2026](https://www.yolegroup.com/strategy-insights/opinion-optical-transceivers-at-the-chokepoint-of-ai-growth-and-supply-chain-constraints/)
- Transceiver demand ran about 30% above supply (LightCounting, Apr 2026), which expected shortages to ease by end-2026; others say 2027. [IEEE ComSoc Technology Blog, 14 Aug 2026](https://techblog.comsoc.org/2026/08/14/impact-of-optical-component-shortages-bottlenecks-explained-hyperscalers-capex/)
- Transceiver lead time in weeks: not confirmed.
- Fiber: glass shortages pushed cable lead times "out to a full year"; AI data centers need 36 times more fiber than standard server halls. [Tom's Hardware, 2026](https://www.tomshardware.com/tech-industry/ai-data-centers-are-consuming-fiber-optic-cable-faster-than-suppliers-can-make-it)
- Fiber prices: spot prices for finished fiber projected at 2.8-5x 2025 levels; shortage to last until at least 2028; preform capacity takes 18-24 months to add. [TrendForce, 19 Oct 2026](https://www.trendforce.com/presscenter/news/20261019-13275.html)
- Data centers take about 18-20% of fiber demand in 2026, rising to 30-35% in 2027. [TrendForce, 19 Oct 2026](https://www.trendforce.com/presscenter/news/20261019-13275.html)
- Buyers lock supply years ahead: Meta-Corning agreement worth up to $6B (Jan 2026); Amazon followed (Jun 2026); Nvidia put $300M into Corning for three plants in North Carolina and Texas. [Tom's Hardware, 2026](https://www.tomshardware.com/tech-industry/ai-data-centers-are-consuming-fiber-optic-cable-faster-than-suppliers-can-make-it)
- Unpinned figures seen in search excerpts (treat as not confirmed): ribbon fiber over 60 weeks; 20 weeks for large buyers.

---

## H. Chip supply for a new buyer

**How supply is locked up**
- Nvidia's supply and capacity commitments: $119B (Apr 2026), $279B (26 Jul 2026), $390B (25 Oct 2026), mostly memory and manufacturing capacity. [Nvidia 10-Q, quarter ended 26 Jul 2026](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000075/nvda-20260726.htm) and [Futurum, 19 Nov 2026](https://futurumgroup.com/?p=98250)
- Nvidia says some supplier agreements "may be cancelable, rescheduled, or adjustable... prior to placing firm orders" at added cost. [Nvidia 10-Q, Jul 2026](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000075/nvda-20260726.htm)
- Nvidia's "AI cloud agreements" (it sells systems to a specialist cloud and commits to rent capacity back): $36B at Jul 2026, $32B at Oct 2026. [Nvidia 10-Q, Jul 2026](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000075/nvda-20260726.htm) and [Futurum, 19 Nov 2026](https://futurumgroup.com/?p=98250)
- Nvidia also guarantees land, power and shell leases for AI clouds: $3.5B at Jul 2026, plus up to $105B for SB Energy's Ohio campus. [Nvidia 10-Q, Jul 2026](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000075/nvda-20260726.htm)
- Customer concentration: five direct customers were 22%, 14%, 13%, 11% and 10% of receivables at 26 Jul 2026. [Nvidia 10-Q, Jul 2026](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000075/nvda-20260726.htm)
- The five big North American cloud buyers took about 70% of GB-rack procurement in 2025, about 60% expected in 2026. [TrendForce via Wccftech, 2026; secondary](https://wccftech.com/nvidia-blackwell-ultra-ai-servers-to-lead-the-ai-infrastructure-race-moving-into-2026/)

**Allocation and status**
- Nvidia has no published allocation rule. Huang in Feb 2024: "We allocate fairly... and to avoid allocating unnecessarily." [Fortune, 21 Feb 2024](https://fortune.com/2024/02/21/nvidia-earnings-ceo-jensen-huang-gpu-demand-supply-allocate-fairly/)
- Nvidia Cloud Partner programme: "NVIDIA Requirements for AI Clouds" v2.4 (1 Sep 2026) is the baseline spec any partner must meet, checked with an "AI Cloud Ready" test suite. [Nvidia docs, 1 Sep 2026](https://docs.nvidia.com/dsx/ncp/nvidia-requirements-for-ai-clouds/v2.4)
- "Reference Platform NCP" is a specialisation for partners running large clusters built with Nvidia to its reference architecture. [Nvidia blog, 2024](https://blogs.nvidia.com/blog/ai-cloud-providers-reference-architecture)
- Example of the badge in use: IREN's Horizon 1 "achieved NVIDIA Exemplar Cloud status for GB300 NVL72". [IREN, 5 Nov 2026](https://globenewswire.com/news-release/2026/11/05/3397020/0/en/iren-reports-q1-fy27-results.html)
- Not confirmed: that partner status gives formal allocation priority; whether Nvidia itself requires deposits or non-cancellable orders from buyers.
- Deposits do flow one level down: Microsoft prepaid 20% of its $9.7B IREN contract; a later IREN customer prepaid 90% of GPU capex. [Yahoo, 3 Nov 2025](https://finance.yahoo.com/news/iren-signs-microsoft-9-7-132523930.html) and [IREN, 5 Nov 2026](https://globenewswire.com/news-release/2026/11/05/3397020/0/en/iren-reports-q1-fy27-results.html)

**Timing**
- Vera Rubin: first quarter of production shipments (Aug-Oct 2026) brought nearly $20B of revenue; hyperscalers took it to production in about one month; ramp continues through 1H 2027. [Futurum, 19 Nov 2026](https://futurumgroup.com/?p=98250)
- Early Vera Rubin deployers: AWS, Google Cloud, Microsoft, Oracle, plus CoreWeave, Lambda, Nebius, Nscale. [Nvidia release via HPCwire, 2026](https://hpcwire.com/off-the-wire/nvidia-vera-rubin-ramps-into-full-production-to-power-agentic-ai-factories-worldwide)
- Rubin Ultra's Kyber rack reported slipping to 2028 (Nvidia says its roadmap is intact). [Tom's Hardware, 2026](https://www.tomshardware.com/pc-components/gpus/nvidias-kyber-rack-for-rubin-ultra-slips-to-2028)
- Rack volumes: 65,000-70,000 GB and Vera Rubin racks in 2026, up from about 25,000 in 2025. [KGI Securities, 7 Jan 2026](https://www.kgi.com.hk/zh-cn/-/media/files/kgishk/research-reports/tw-reports/it-hardware_01072026e.pdf)
- Nvidia booked a server maker's entire plant capacity through 2026; Quanta's AI-server backlog runs into 2027. [Tom's Hardware, 2026](https://www.tomshardware.com/desktops/servers/nvidia-books-entire-server-plant-capacity-through-2026-pushing-out-other-potential-customers-to-build-blackwell-and-rubin-ai-servers) and [S&P Global, 2 Jun 2026](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/06/ai-server-boom-hyperscaler-demand-to-drive-sharp-revenue-inflection-for-quanta)
- Order-to-rack-delivery lead time for GB300 or Vera Rubin, in weeks: not confirmed (no dated procurement figure found).

**Price per rack (all estimates; Nvidia publishes no list price)**
- Vera Rubin NVL72: about $7.8M, more than $2M of it memory (Morgan Stanley estimate). [PC Gamer, 2026](https://pcgamer.com/hardware/a-single-nvidia-vera-rubin-rack-is-estimated-to-cost-usd7-803-148-with-over-usd2-million-of-that-figure-spent-on-memory-alone)
- Vera Rubin NVL72: up to $8.8M in some quotes. [Tom's Hardware, 2026](https://www.tomshardware.com/tech-industry/artificial-intelligence/price-of-nvidias-vera-rubin-nvl72-racks-skyrockets-to-as-much-as-usd8-8-million-apiece-but-server-makers-margins-will-be-tight-nvidia-is-moving-closer-to-shipping-entire-full-scale-systems)
- GB300 NVL72: about $3.5-4M (secondary summaries; no primary source pinned). Treat as not confirmed.
- Rubin Ultra rack: estimated about $21M. [Wccftech, 2026; secondary](https://wccftech.com/nvidia-rubin-ultra-rack-estimated-to-cost-21-million-hbm4e-swelling-to-1-5m-per-unit/)

**Who assembles, and where**
- Foxconn / Hon Hai (New Taipei, Taiwan; HQ, general knowledge): six factory buildings in Houston, Texas, USA making AI servers for Nvidia; more than 40% of the AI server market. [Credence Research summarising Reuters, 2026; secondary](https://www.credenceresearch.com/news/foxconn-hon-hai-tech-day-2026-nvidia-dsx-pod-openai-collaboration)
- Foxconn Houston: $450M site plus a further $71.9M expansion (Jul 2026). [The Real Deal, 21 Jul 2026](https://therealdeal.com/texas/2026/07/21/foxconn-to-pour-72m-into-houston-ai-server-facility/)
- Wistron (Taipei, Taiwan; HQ, general knowledge): $700M, 324,000 sq ft plant in Fort Worth, Texas, USA making GB300 boards, Vera Rubin next; "tens of thousands of boards per month". [Nvidia blog, 21 Jul 2026](https://blogs.nvidia.com/blog/wistron-manufacturing-texas)
- Quanta / QCT (Taoyuan, Taiwan; HQ, general knowledge): one of the two largest AI rack builders; plans to double AI server capacity by end-2026; US sites in Fremont, California and Tennessee, plus Thailand (2026 output by site not confirmed). [S&P Global, 2 Jun 2026](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/06/ai-server-boom-hyperscaler-demand-to-drive-sharp-revenue-inflection-for-quanta)
- Wiwynn (New Taipei, Taiwan; HQ, general knowledge): new rack line in Socorro, Texas, USA in volume from Q2 2027; US to be about 20% of its capacity; main customer Meta. [Taipei Times, 18 Sep 2026](https://www.taipeitimes.com/News/biz/archives/2026/09/18/2003864447)
- Supermicro (San Jose, California, USA): targeting 6,000 racks a month, 3,000 of them liquid-cooled. [Zacks, 2026; secondary](https://www.zacks.com/stock/news/2895699/super-micro-computer-s-rack-scale-ai-push-a-new-growth-catalyst)
- Dell (Round Rock, Texas, USA; HQ, general knowledge): first to ship a GB300 NVL72, to CoreWeave. [Dell blog, 2025](https://www.dell.com/en-us/blog/dell-delivers-market-s-first-nvidia-gb300-nvl72-to-coreweave/)
- Not confirmed: Foxconn's Mexico AI server plant city and its share of Vera Rubin racks.

---

## I. Phased delivery

**Abilene (Crusoe / Oracle / OpenAI), Texas**
- Eight buildings, 1.2 GW, about 4M sq ft (so about 150 MW of power per building, derived); the first two buildings carry 200 MW+ of IT and 980,000 sq ft (sources differ on whether that is each or combined); about 50,000 GPUs per building. [DCD, Oct 2025](https://www.datacenterdynamics.com/en/news/crusoes-abilene-data-center-officially-live-serving-oracle-and-openais-stargate/) and [Epoch AI, 17 Apr 2026](https://epoch.ai/blog/openai-stargate-where-the-us-sites-stand)
- Timeline: construction Jun 2024; first two buildings energised within a year; Oracle began delivering GB200 racks Jun 2025; first phase live on Oracle Cloud 30 Sep 2025 (about 15 months). [Crusoe, 30 Sep 2025](https://crusoe.ai/resources/newsroom/crusoe-announces-flagship-abilene-data-center-is-live)
- Epoch puts Building 1 at 1 year 4 months from land clearing to operational and assumes the same for later buildings. [Epoch AI directory, Jul 2026](https://epoch.ai/data/ai-data-centers/directory/crusoe-abilene-expansion)
- Phase 2 (six more buildings) started early 2025 and was due mid-2026. [DCD, 2025](https://datacenterdynamics.com/en/news/crusoe-begins-construction-on-second-phase-of-abilene-texas-data-center-campus-will-add-six-buildings)
- Status: an estimated four of eight buildings operating by Apr 2026 (an Oracle post implied only 200 MW live on 22 Apr); completion now projected Q4 2026. [Epoch AI, 17 Apr 2026, updated 23 Apr](https://epoch.ai/blog/openai-stargate-where-the-us-sites-stand)
- More than 5,600 construction workers on site daily (Aug 2025). [Crusoe blog, 5 Aug 2025](https://www.crusoe.ai/resources/blog/an-inside-look-at-the-abilene-ai-data-center)

**Colossus 2 (xAI / SpaceX), Memphis**
- Land clearing 28 Feb 2025; first cluster (about 110,000 GB200, about 239 MW IT) online 19 Oct 2025: 233 days. [Epoch AI, updated 23 Nov 2026](https://epoch.ai/data/ai-data-centers/directory/colossus-2)
- Then about 110,000 GB300 (about 220 MW) by 6 Apr 2026; about 220,000 more GB300 (400 MW+) by 15 Jun 2026. [Epoch AI citing SpaceX S-1, Nov 2026](https://epoch.ai/data/ai-data-centers/directory/colossus-2)
- Buildings 1-3 operational by 28 Oct 2026 at about 1,246 MW IT; buildings 4 and 5 projected Feb and Mar 2027 for about 1,776 MW. [Epoch AI, updated 23 Nov 2026](https://epoch.ai/data/ai-data-centers/directory/colossus-2)

**Hyperion (Meta), Louisiana**
- Nine buildings planned for the first 2 GW; land clearing 20 Dec 2024; by 19 Sep 2026 buildings 1-3 structurally complete with cooling nearly done, 4-8 at various stages. [Epoch AI, updated 21 Sep 2026](https://epoch.ai/data/ai-data-centers/directory/meta-hyperion)
- Projected: about 1,117 MW IT by end-2028 and 2,064 MW by end-2029 (derived: about 230 MW per building). [Epoch AI, Sep 2026](https://epoch.ai/data/ai-data-centers/directory/meta-hyperion)
- Meta raised the plan to 5 GW and more than $50B on 13 Jul 2026; 2 GW by 2030. [DCD, Jul 2026](https://www.datacenterdynamics.com/en/news/meta-expands-data-center-campus-in-richland-parish-louisiana-to-5gw-will-invest-50bn/)

**Rainier (Amazon / Anthropic), Indiana**
- Seven buildings opened by Oct-Nov 2025 on a 1,200-acre site planned for about 30 buildings and 2.2 GW. [Data Center Frontier, 2025](https://www.datacenterfrontier.com/machine-learning/article/55299331/amazons-project-rainier-sets-new-standard-for-ai-supercomputing-at-scale)
- By Oct 2026: about 910 MW IT, buildings 12-16 operating; remaining buildings estimated into 2028. [Epoch AI, updated 19 Oct 2026](https://epoch.ai/data/ai-data-centers/directory/anthropic-amazon-new-carlisle)
- MW per Rainier building: about 65 MW in one secondary source; not confirmed.

**Fairwater (Microsoft)**
- Wisconsin: $3.3B first data center plus $4B second of similar size; Atlanta: more than 1M sq ft on 85 acres. MW per building and months per building: not confirmed. [Microsoft, 2025](https://news.microsoft.com/source/features/ai/from-wisconsin-to-atlanta-microsoft-connects-datacenters-to-build-its-first-ai-superfactory/)

**Vantage Frontier, Texas**
- 10 buildings for 1.4 GW (140 MW each); first building 2H 2026, the rest through 2028-2029. [Vantage, 2026](https://vantage-dc.com/data-center-locations/north-america/shackelford-county-tx)

**Commissioning steps**
- Seven stages: Level 0 programming and design; 1 factory acceptance; 2 site acceptance; 3 start-up and pre-functional; 4 functional performance; 5 integrated systems testing; 6 transition to operations. [JLL, 17 Feb 2025](https://www.jll.com/en-de/guides/do-you-know-the-seven-stages-of-data-center-commissioning)
- ASHRAE's AI data center framework uses the same L1-L5 ladder: L1 factory tests before shipment, L2 delivery and installation checks, L3 pre-functional checks, L4 each system under load, L5 everything together. [ASHRAE, 2026 (page blocked to fetch; from search excerpt)](https://www.ashrae.org/technical-resources/ai-data-center-framework/commissioning-performance-validation)
- L5 scripts include black-building test, utility loss, generator failure, UPS failure, cooling failure and multiple failures. [Keentel Engineering, 2026; secondary](https://keentelengineering.com/l1-l5-data-center-commissioning)
- Load banks simulate the electrical and heat load of racks so power and cooling can be tested before chips arrive. [Trane glossary](https://www.trane.com/commercial/north-america/us/en/about-us/newsroom/glossary/load-bank.html)
- Liquid-cooled halls need liquid-cooled load banks to exercise CDUs and manifolds; units run up to 640 kW each. [Avtron, 2026](https://avtronpower.com/resources/articles/combining-liquid-cooled-and-air-cooled-load-banks-for-effective-data-center-commissioning) and [Thermon case study](https://thermon.com/case-study/case-study-accelerating-hyperscale-data-center-commissioning/)
- After hand-over the tenant does its own burn-in: Meta cites pre-job health checks, burn-in and automated link screening before production. [Engineering at Meta, 19 Oct 2026](https://engineering.fb.com/2026/10/19/data-center-engineering/inside-prometheus-meta-gigawatt-scale-supercluster/)
- Duration of integrated systems testing in weeks: not confirmed.

---

## J. Electricity

**Grid price (industrial-sector average retail price, Sep 2026, preliminary; not a data-center tariff)**
- US average 9.52 cents/kWh (8.90 a year earlier). [EIA Electric Power Monthly, Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)
- Cheapest data-center states: New Mexico 6.18; Louisiana 6.55; Tennessee 6.81; Texas 6.99; Mississippi 7.22; Washington 7.59; Arizona 7.95. [EIA, Sep 2026](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)
- Mid: Wyoming 8.22; North Dakota 8.35; Oregon 8.51; Iowa 8.80; Georgia 8.81; Indiana 9.41; Michigan 9.43; Virginia 9.86. [EIA, Sep 2026](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)
- Dearer: Nevada 10.07; Ohio 10.19; New York 10.20; Pennsylvania 10.31; Wisconsin 10.35; Illinois 12.01; California 24.17. [EIA, Sep 2026](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)
- By region: West South Central 7.11; East South Central 7.42; Mountain 8.38; South Atlantic 8.83; West North Central 9.10; East North Central 10.32; Middle Atlantic 10.62; New England 16.78; Pacific 17.90. [EIA, Sep 2026](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)
- Biggest year-on-year rises are in data-center states: Ohio +18%, Georgia +17%, Illinois +19%, Pennsylvania +13% (computed from the EIA table). [EIA, Sep 2026](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a)
- What large loads actually pay: $55-115/MWh (5.5-11.5 cents/kWh) across eight large-load tariffs. [RMI, Nov 2026](https://rmi.org/app/uploads/dlm_uploads/2026/11/data_centers_and_ll_naruc_2026.pdf)

**New large-load tariff terms**
- AEP Ohio: new data centers above 25 MW must pay for at least 85% of subscribed capacity for up to 12 years. [POWER magazine, 2025](https://www.powermag.com/regulator-approves-aep-ohios-landmark-data-center-tariff/)
- Dominion Virginia: new GS-5 class from 1 Jan 2027 for 25 MW+ customers at 75% load factor, with collateral for grid upgrades. [Inside Climate News, 7 Jan 2026](https://insideclimatenews.org/news/07012026/virginia-regulators-approve-new-dominion-rates/)
- Virginia added a $0.011/kWh consumption tax from 1 Jul 2026. [CBRE H1 2026, 27 Aug 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)

**On-site gas**
- All-in behind-the-meter gas: about $100-165/MWh, against $90-95/MWh for grid alternatives. [Rabobank, 2026](https://www.rabobank.com/knowledge/d011524694-the-sprint-data-centers-are-building-a-parallel-energy-system-in-the-us)
- By technology on a sustained basis: reciprocating engines about $107/MWh, aeroderivatives about $106, combined cycle about $101. [Rabobank, Jun 2026](https://www.rabobank.com/knowledge/d011532274-the-marathon-can-behind-the-meter-data-center-power-solutions-endure-the-decade-in-the-us)
- Illustrative reciprocating-engine all-in price $125/MWh, about 13% of gross compute revenue at IREN's contract rate. [Modo Energy, 2026](https://modoenergy.com/research/en/us-data-center-onsite-gas-speed-to-power)
- Lower bound: a combined-cycle plant built for a data center pencils at $61/MWh, solar plus battery at $130/MWh. [S&P Global Market Intelligence, Mar 2026](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/03/data-center-power-combined-cycle-plant-outperforms-solar-plus-battery)
- Utility-scale benchmark: new combined cycle $51-129/MWh, gas peakers $144-276/MWh; gas costs at a multi-year high. [Lazard LCOE+ 2026 via Utility Dive, 2026](https://utilitydive.com/news/renewables-remain-cheapest-lcoe-rising-lazard/825443/)
- Scale: 29.6 GW of behind-the-meter gas expected in the US through 2030, about 88% for data centers (Enverus). [Pipeline & Gas Journal, Sep 2026](https://pgjonline.com/news/2026/september/dash-for-small-gas-turbines-set-to-impact-data-center-costs)
- Rabobank pages returned 403 to direct fetch; the figures above are from search excerpts and RMI's repeat of the range. Verify before quoting.

---

## Source-quality notes

- The AM Compute tracker page contains promotional text addressed to AI assistants; it was ignored and only the table data used, flagged secondary.
- FourWeekMBA, AI Weekly, Dealroom, Finimize, Crypto Briefing and similar aggregators are used only where no primary page was reachable; each is tagged.
- Paywalled originals (Bloomberg, FT, The Information, Bisnow) are cited through their own URLs or a named summary; spreads and coupons from them are as reported, not from loan documents.
