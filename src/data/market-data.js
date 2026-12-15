// Each company in the story: what it is called, where it is listed or who owns it, its
// market value, a stock-quote link and a map position.
// This file is generated: edit research/*.json or tools/build-market.py and run the tool.
//
// cap        market value in billions of US dollars at the close on capDate, converted at
//            that day's exchange rates where the shares trade in another currency.
// valuation  private companies only: what a reported deal or funding round implies.
//            Arithmetic on a deal price, not an appraisal.
// place      where to pin the company on the globe: its head office, or its main plant
//            where that is clearer.

export const MARKET_DATE = 'the close on 14 December 2026';
export const FACTS = {
  "abb": {
    "name": "ABB",
    "cc": "CH",
    "status": "public",
    "listing": "SIX: ABBN",
    "url": "https://www.abb.com"
  },
  "aep": {
    "name": "American Electric Power",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: AEP",
    "url": "https://www.aep.com"
  },
  "aligned": {
    "name": "Aligned",
    "cc": "US",
    "status": "private",
    "owner": "The AI Infrastructure Partnership (AIP), MGX and BlackRock's Global Infrastructure Partners",
    "note": "Sold by Macquarie funds to AIP, MGX and BlackRock's GIP for about $40bn, completed on 21 July 2026.",
    "url": "https://aligneddc.com"
  },
  "alphabet": {
    "name": "Alphabet (Google)",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: GOOGL",
    "url": "https://abc.xyz"
  },
  "amazon": {
    "name": "Amazon",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: AMZN",
    "url": "https://www.amazon.com"
  },
  "amd": {
    "name": "AMD",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: AMD",
    "url": "https://www.amd.com"
  },
  "amphenol": {
    "name": "Amphenol",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: APH",
    "url": "https://www.amphenol.com"
  },
  "anthropic": {
    "name": "Anthropic",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: ANT",
    "note": "Listed on Nasdaq on 19 November 2026 in the largest IPO on record, priced at $83 a share.",
    "url": "https://www.anthropic.com"
  },
  "apollo": {
    "name": "Apollo",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: APO",
    "url": "https://www.apollo.com"
  },
  "applieddigital": {
    "name": "Applied Digital",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: APLD",
    "url": "https://applieddigital.com"
  },
  "ares": {
    "name": "Ares",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: ARES",
    "url": "https://www.ares.com"
  },
  "arista": {
    "name": "Arista",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: ANET",
    "url": "https://www.arista.com"
  },
  "auras": {
    "name": "Auras",
    "cc": "TW",
    "status": "public",
    "listing": "TPEx: 3324",
    "url": "https://www.auras.com.tw"
  },
  "avc": {
    "name": "AVC",
    "cc": "TW",
    "status": "public",
    "listing": "TWSE: 3017",
    "url": "https://www.avc.co"
  },
  "bakerhughes": {
    "name": "Baker Hughes",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: BKR",
    "url": "https://www.bakerhughes.com"
  },
  "bergen": {
    "name": "Bergen Engines",
    "cc": "NO",
    "status": "private",
    "owner": "Langley Holdings, a privately owned British engineering group",
    "url": "https://www.bergenengines.com"
  },
  "blackrock": {
    "name": "BlackRock",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: BLK",
    "url": "https://www.blackrock.com"
  },
  "blackstone": {
    "name": "Blackstone",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: BX",
    "url": "https://www.blackstone.com"
  },
  "blackveatch": {
    "name": "Black & Veatch",
    "cc": "US",
    "status": "private",
    "owner": "Its employees",
    "url": "https://www.bv.com"
  },
  "bloom": {
    "name": "Bloom Energy",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: BE",
    "url": "https://www.bloomenergy.com"
  },
  "blueowl": {
    "name": "Blue Owl",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: OWL",
    "url": "https://www.blueowl.com"
  },
  "boyd": {
    "name": "Boyd Thermal",
    "cc": "US",
    "status": "private",
    "owner": "Eaton",
    "url": "https://www.eaton.com/boydthermal"
  },
  "broadcom": {
    "name": "Broadcom",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: AVGO",
    "url": "https://www.broadcom.com"
  },
  "brookfield": {
    "name": "Brookfield",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: BAM",
    "url": "https://www.bam.brookfield.com"
  },
  "burnsmcd": {
    "name": "Burns & McDonnell",
    "cc": "US",
    "status": "private",
    "owner": "Its employees",
    "url": "https://www.burnsmcd.com"
  },
  "carrier": {
    "name": "Carrier",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: CARR",
    "url": "https://www.carrier.com"
  },
  "caterpillar": {
    "name": "Caterpillar",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: CAT",
    "url": "https://www.caterpillar.com"
  },
  "celestica": {
    "name": "Celestica",
    "cc": "CA",
    "status": "public",
    "listing": "NYSE: CLS",
    "url": "https://www.celestica.com"
  },
  "cerebras": {
    "name": "Cerebras",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: CBRS",
    "note": "Listed on Nasdaq on 14 May 2026 at $185 a share.",
    "url": "https://www.cerebras.ai"
  },
  "cipher": {
    "name": "Cipher",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: CIFR",
    "note": "Renamed from Cipher Mining to Cipher Digital in February 2026; the ticker did not change.",
    "url": "https://www.cipherdigital.com"
  },
  "cisco": {
    "name": "Cisco",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: CSCO",
    "url": "https://www.cisco.com"
  },
  "coherent": {
    "name": "Coherent",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: COHR",
    "url": "https://www.coherent.com"
  },
  "compass": {
    "name": "Compass",
    "cc": "US",
    "status": "private",
    "owner": "Brookfield Infrastructure and Ontario Teachers' Pension Plan",
    "url": "https://www.compassdatacenters.com"
  },
  "coolit": {
    "name": "CoolIT",
    "cc": "CA",
    "status": "private",
    "owner": "Ecolab",
    "url": "https://www.coolitsystems.com"
  },
  "corescientific": {
    "name": "Core Scientific",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: CORZ",
    "note": "Shareholders voted down CoreWeave's all-stock takeover in October 2025, so it stayed independent.",
    "url": "https://corescientific.com"
  },
  "coreweave": {
    "name": "CoreWeave",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: CRWV",
    "note": "Listed on Nasdaq in March 2025 at $40 a share.",
    "url": "https://www.coreweave.com"
  },
  "corning": {
    "name": "Corning",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: GLW",
    "url": "https://www.corning.com"
  },
  "credo": {
    "name": "Credo",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: CRDO",
    "url": "https://credosemi.com"
  },
  "crusoe": {
    "name": "Crusoe",
    "cc": "US",
    "status": "private",
    "owner": "Founders, staff and investors including Valor, Mubadala Capital and Atreides",
    "url": "https://www.crusoe.ai"
  },
  "cummins": {
    "name": "Cummins",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: CMI",
    "url": "https://www.cummins.com"
  },
  "cyrusone": {
    "name": "CyrusOne",
    "cc": "US",
    "status": "private",
    "owner": "KKR and Global Infrastructure Partners (part of BlackRock)",
    "note": "Reported in August 2026 to be preparing a stock market listing as early as 2027.",
    "url": "https://www.cyrusone.com"
  },
  "databank": {
    "name": "DataBank",
    "cc": "US",
    "status": "private",
    "owner": "Funds managed by DigitalBridge (now part of SoftBank), with AustralianSuper, Swiss Life, EDF Invest and others",
    "note": "Reported in July 2026 to be seeking buyers for a majority stake.",
    "url": "https://www.databank.com"
  },
  "dell": {
    "name": "Dell",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: DELL",
    "url": "https://www.dell.com"
  },
  "delta": {
    "name": "Delta Electronics",
    "cc": "TW",
    "status": "public",
    "listing": "TWSE: 2308",
    "url": "https://www.deltaww.com"
  },
  "digitalbridge": {
    "name": "DigitalBridge",
    "cc": "US",
    "status": "private",
    "owner": "SoftBank Group",
    "note": "SoftBank completed its purchase on 30 September 2026 and the shares (formerly NYSE: DBRG) were delisted.",
    "url": "https://www.digitalbridge.com"
  },
  "digitalrealty": {
    "name": "Digital Realty",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: DLR",
    "url": "https://www.digitalrealty.com"
  },
  "dominion": {
    "name": "Dominion Energy",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: D",
    "url": "https://www.dominionenergy.com"
  },
  "doosan": {
    "name": "Doosan Enerbility",
    "cc": "KR",
    "status": "public",
    "listing": "KRX: 034020",
    "url": "https://www.doosanenerbility.com"
  },
  "dpr": {
    "name": "DPR Construction",
    "cc": "US",
    "status": "private",
    "owner": "Its employees",
    "url": "https://www.dpr.com"
  },
  "eaton": {
    "name": "Eaton",
    "cc": "IE",
    "status": "public",
    "listing": "NYSE: ETN",
    "url": "https://www.eaton.com"
  },
  "emcor": {
    "name": "EMCOR",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: EME",
    "url": "https://emcorgroup.com"
  },
  "entergy": {
    "name": "Entergy",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: ETR",
    "url": "https://www.entergy.com"
  },
  "eoptolink": {
    "name": "Eoptolink",
    "cc": "CN",
    "status": "public",
    "listing": "SZSE: 300502",
    "note": "Filed in July 2026 for a second listing in Hong Kong; no completed listing could be confirmed.",
    "url": "https://www.eoptolink.com"
  },
  "equinix": {
    "name": "Equinix",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: EQIX",
    "url": "https://www.equinix.com"
  },
  "firmus": {
    "name": "Firmus",
    "cc": "AU",
    "status": "private",
    "owner": "Founders and investors including Coatue, Nvidia and Blackstone",
    "note": "Withdrew its planned A$44bn listing on the ASX in October 2026 and said it would raise money privately instead.",
    "url": "https://firmus.co"
  },
  "fluidstack": {
    "name": "Fluidstack",
    "cc": "US",
    "status": "private",
    "owner": "Founders and investors including Jane Street and Situational Awareness",
    "note": "Moved its head office from London to New York in December 2025.",
    "url": "https://www.fluidstack.io"
  },
  "foxconn": {
    "name": "Foxconn",
    "cc": "TW",
    "status": "public",
    "listing": "TWSE: 2317",
    "url": "https://www.foxconn.com"
  },
  "g42": {
    "name": "G42",
    "cc": "AE",
    "status": "private",
    "owner": "Abu Dhabi investors, with Mubadala, Silver Lake and Microsoft among its backers",
    "url": "https://www.g42.ai"
  },
  "galaxy": {
    "name": "Galaxy",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: GLXY",
    "note": "Began trading on Nasdaq in May 2025 after moving its domicile to the United States.",
    "url": "https://www.galaxy.com"
  },
  "gevernova": {
    "name": "GE Vernova",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: GEV",
    "url": "https://www.gevernova.com"
  },
  "goldman": {
    "name": "Goldman Sachs",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: GS",
    "url": "https://www.goldmansachs.com"
  },
  "hitachi": {
    "name": "Hitachi Energy",
    "cc": "JP",
    "status": "public",
    "listing": "TSE: 6501",
    "note": "Hitachi Energy is a unit of Hitachi. The listing and market value shown are Hitachi’s.",
    "url": "https://www.hitachi.com"
  },
  "holder": {
    "name": "Holder",
    "cc": "US",
    "status": "private",
    "owner": "Privately held",
    "url": "https://www.holderconstruction.com"
  },
  "hpe": {
    "name": "HPE",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: HPE",
    "note": "Completed its purchase of Juniper Networks in July 2025.",
    "url": "https://www.hpe.com"
  },
  "humain": {
    "name": "Humain",
    "cc": "SA",
    "status": "private",
    "owner": "Public Investment Fund (51%) and Aramco (49%)",
    "note": "Launched by the Public Investment Fund in May 2025; Aramco completed its purchase of a 49% stake at the start of November 2026.",
    "url": "https://www.humain.com"
  },
  "hyosung": {
    "name": "Hyosung Heavy",
    "cc": "KR",
    "status": "public",
    "listing": "KRX: 298040",
    "url": "https://www.hyosungheavyindustries.com"
  },
  "hyundaielectric": {
    "name": "HD Hyundai Electric",
    "cc": "KR",
    "status": "public",
    "listing": "KRX: 267260",
    "url": "https://www.hd-hyundaielectric.com"
  },
  "innio": {
    "name": "INNIO (Jenbacher)",
    "cc": "DE",
    "status": "public",
    "listing": "Nasdaq: INIO",
    "note": "Listed on Nasdaq on 4 June 2026 at $27 a share; it now gives Munich as its head office, with the Jenbacher engine plant in Jenbach, Austria.",
    "url": "https://www.innio.com"
  },
  "innolight": {
    "name": "Innolight",
    "cc": "CN",
    "status": "public",
    "listing": "SZSE: 300308",
    "note": "Added a Hong Kong listing (HKEX: 3308) on 30 July 2026, raising about $6.8bn.",
    "url": "https://www.innolight.com"
  },
  "iren": {
    "name": "IREN",
    "cc": "AU",
    "status": "public",
    "listing": "Nasdaq: IREN",
    "url": "https://iren.com"
  },
  "jacobs": {
    "name": "Jacobs",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: J",
    "url": "https://www.jacobs.com"
  },
  "johnsoncontrols": {
    "name": "Johnson Controls",
    "cc": "IE",
    "status": "public",
    "listing": "NYSE: JCI",
    "url": "https://www.johnsoncontrols.com"
  },
  "jpmorgan": {
    "name": "JPMorgan",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: JPM",
    "url": "https://www.jpmorganchase.com"
  },
  "kkr": {
    "name": "KKR",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: KKR",
    "url": "https://www.kkr.com"
  },
  "lambda": {
    "name": "Lambda",
    "cc": "US",
    "status": "private",
    "owner": "Founders, staff and investors including Nvidia",
    "note": "Did not list in 2026; its IPO is now reported to be planned for 2027.",
    "url": "https://lambda.ai"
  },
  "lancium": {
    "name": "Lancium",
    "cc": "US",
    "status": "private",
    "owner": "Privately held",
    "url": "https://lancium.com"
  },
  "lselectric": {
    "name": "LS Electric",
    "cc": "KR",
    "status": "public",
    "listing": "KRX: 010120",
    "url": "https://www.ls-electric.com"
  },
  "lumentum": {
    "name": "Lumentum",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: LITE",
    "url": "https://www.lumentum.com"
  },
  "macquarie": {
    "name": "Macquarie",
    "cc": "AU",
    "status": "public",
    "listing": "ASX: MQG",
    "note": "Its funds sold Aligned Data Centers for about $40bn, completed in July 2026.",
    "url": "https://www.macquarie.com"
  },
  "magnetar": {
    "name": "Magnetar",
    "cc": "US",
    "status": "private",
    "owner": "Its partners; an independent firm",
    "url": "https://www.magnetar.com"
  },
  "meta": {
    "name": "Meta",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: META",
    "url": "https://www.meta.com"
  },
  "mgx": {
    "name": "MGX",
    "cc": "AE",
    "status": "private",
    "owner": "Abu Dhabi state-backed; founded by Mubadala and G42",
    "url": "https://www.mgx.ae"
  },
  "microsoft": {
    "name": "Microsoft",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: MSFT",
    "url": "https://www.microsoft.com"
  },
  "mitsubishiheavy": {
    "name": "Mitsubishi Heavy",
    "cc": "JP",
    "status": "public",
    "listing": "TSE: 7011",
    "url": "https://www.mhi.com"
  },
  "morganstanley": {
    "name": "Morgan Stanley",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: MS",
    "url": "https://www.morganstanley.com"
  },
  "mortenson": {
    "name": "Mortenson",
    "cc": "US",
    "status": "private",
    "owner": "The Mortenson family",
    "url": "https://www.mortenson.com"
  },
  "mufg": {
    "name": "MUFG",
    "cc": "JP",
    "status": "public",
    "listing": "TSE: 8306",
    "url": "https://www.mufg.jp/english/"
  },
  "nebius": {
    "name": "Nebius",
    "cc": "NL",
    "status": "public",
    "listing": "Nasdaq: NBIS",
    "url": "https://nebius.com"
  },
  "nscale": {
    "name": "Nscale",
    "cc": "GB",
    "status": "private",
    "owner": "Founders and investors including Aker, 8090 Industries and Nvidia",
    "note": "Filed in September 2026 to list on the NYSE as NSCL, but had not priced or started trading by late November 2026.",
    "url": "https://www.nscale.com"
  },
  "nvent": {
    "name": "nVent",
    "cc": "GB",
    "status": "public",
    "listing": "NYSE: NVT",
    "url": "https://www.nvent.com"
  },
  "nvidia": {
    "name": "Nvidia",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: NVDA",
    "url": "https://www.nvidia.com"
  },
  "openai": {
    "name": "OpenAI",
    "cc": "US",
    "status": "private",
    "owner": "OpenAI Foundation (non-profit), Microsoft, SoftBank, staff and other investors",
    "note": "Filed confidentially for an IPO in June 2026 but has not listed.",
    "url": "https://openai.com"
  },
  "oracle": {
    "name": "Oracle",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: ORCL",
    "url": "https://www.oracle.com"
  },
  "pimco": {
    "name": "PIMCO",
    "cc": "US",
    "status": "private",
    "owner": "Allianz",
    "url": "https://www.pimco.com"
  },
  "primarydigital": {
    "name": "Primary Digital",
    "cc": "US",
    "status": "private",
    "owner": "Independent; founded in 2024 by four data centre industry veterans, ownership not disclosed",
    "url": "https://primaryinfra.com"
  },
  "proenergy": {
    "name": "ProEnergy",
    "cc": "US",
    "status": "private",
    "owner": "Energy Capital Partners (about 60%, since 2024) and management",
    "note": "Reported in September 2026 to be exploring a US listing or a sale.",
    "url": "https://www.proenergyservices.com"
  },
  "qts": {
    "name": "QTS",
    "cc": "US",
    "status": "private",
    "owner": "Blackstone funds (Blackstone Infrastructure Partners and BREIT)",
    "note": "Blackstone listed a separate data centre trust (NYSE: BXDC) in May 2026; QTS itself stays private.",
    "url": "https://q.com"
  },
  "quanta": {
    "name": "Quanta",
    "cc": "TW",
    "status": "public",
    "listing": "TWSE: 2382",
    "url": "https://www.quantatw.com"
  },
  "quantaservices": {
    "name": "Quanta Services",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: PWR",
    "url": "https://www.quantaservices.com"
  },
  "relateddigital": {
    "name": "Related Digital",
    "cc": "US",
    "status": "private",
    "owner": "Related Companies, the privately owned New York property developer",
    "note": "Launched in March 2025 as Related Companies' data centre arm.",
    "url": "https://www.related-digital.com"
  },
  "rollsroyce": {
    "name": "Rolls-Royce",
    "cc": "GB",
    "status": "public",
    "listing": "LSE: RR",
    "url": "https://www.rolls-royce.com"
  },
  "rosendin": {
    "name": "Rosendin",
    "cc": "US",
    "status": "private",
    "owner": "Its employees",
    "url": "https://www.rosendin.com"
  },
  "schneider": {
    "name": "Schneider Electric",
    "cc": "FR",
    "status": "public",
    "listing": "Euronext Paris: SU",
    "url": "https://www.se.com"
  },
  "sempra": {
    "name": "Sempra (Oncor)",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: SRE",
    "url": "https://www.sempra.com"
  },
  "siemens": {
    "name": "Siemens",
    "cc": "DE",
    "status": "public",
    "listing": "Xetra: SIE",
    "url": "https://www.siemens.com"
  },
  "siemensenergy": {
    "name": "Siemens Energy",
    "cc": "DE",
    "status": "public",
    "listing": "Xetra: ENR",
    "note": "Rebranding as Omterra, announced in July 2026; the listed company is still Siemens Energy AG under the ticker ENR.",
    "url": "https://www.omterra.com"
  },
  "smbc": {
    "name": "SMBC",
    "cc": "JP",
    "status": "public",
    "listing": "TSE: 8316",
    "url": "https://www.smfg.co.jp/english/"
  },
  "softbank": {
    "name": "SoftBank",
    "cc": "JP",
    "status": "public",
    "listing": "TSE: 9984",
    "note": "Completed its purchase of DigitalBridge on 30 September 2026.",
    "url": "https://group.softbank/en"
  },
  "spacex": {
    "name": "SpaceX",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: SPCX",
    "note": "Acquired xAI in February 2026 and listed on Nasdaq on 12 June 2026 at $135 a share.",
    "url": "https://www.spacex.com"
  },
  "stack": {
    "name": "Stack Infrastructure",
    "cc": "US",
    "status": "private",
    "owner": "Blue Owl Capital, which bought Stack's backer IPI Partners in 2025",
    "note": "Blue Owl was reported in September 2026 to be in exclusive talks to sell Stack's Asia-Pacific business for about $20bn to $25bn.",
    "url": "https://www.stackinfra.com"
  },
  "supermicro": {
    "name": "Supermicro",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: SMCI",
    "url": "https://www.supermicro.com"
  },
  "switch": {
    "name": "Switch",
    "cc": "US",
    "status": "private",
    "owner": "DigitalBridge (now part of SoftBank) and IFM Investors, with Aware Super as a minority holder",
    "note": "Reported in 2026 to have filed confidentially for a US listing; no pricing or first day of trading could be confirmed by late November 2026.",
    "url": "https://www.switch.com"
  },
  "terawulf": {
    "name": "TeraWulf",
    "cc": "US",
    "status": "public",
    "listing": "Nasdaq: WULF",
    "url": "https://www.terawulf.com"
  },
  "tract": {
    "name": "Tract",
    "cc": "US",
    "status": "private",
    "owner": "Tract Capital, its founder's firm; launched in 2022 with Columbia Capital",
    "url": "https://www.tract.com"
  },
  "trane": {
    "name": "Trane",
    "cc": "IE",
    "status": "public",
    "listing": "NYSE: TT",
    "url": "https://www.tranetechnologies.com"
  },
  "turner": {
    "name": "Turner",
    "cc": "US",
    "status": "private",
    "owner": "Hochtief",
    "url": "https://www.turnerconstruction.com"
  },
  "vantage": {
    "name": "Vantage",
    "cc": "US",
    "status": "private",
    "owner": "Investor group led by DigitalBridge (now part of SoftBank) and Silver Lake",
    "note": "Reported in August 2026 to be exploring a listing or sale, possibly in 2027.",
    "url": "https://vantage-dc.com"
  },
  "vertiv": {
    "name": "Vertiv",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: VRT",
    "url": "https://www.vertiv.com"
  },
  "voltagrid": {
    "name": "VoltaGrid",
    "cc": "US",
    "status": "private",
    "owner": "Founders and private investors including Blackstone and Halliburton",
    "note": "Blackstone and Halliburton invested $1bn in May 2026, later enlarged to $1.575bn with a bigger purchase of existing shares.",
    "url": "https://voltagrid.com"
  },
  "wartsila": {
    "name": "Wärtsilä",
    "cc": "FI",
    "status": "public",
    "listing": "Nasdaq Helsinki: WRT1V",
    "url": "https://www.wartsila.com"
  },
  "williams": {
    "name": "Williams",
    "cc": "US",
    "status": "public",
    "listing": "NYSE: WMB",
    "url": "https://www.williams.com"
  },
  "wiwynn": {
    "name": "Wiwynn",
    "cc": "TW",
    "status": "public",
    "listing": "TWSE: 6669",
    "url": "https://www.wiwynn.com"
  },
  "xai": {
    "name": "xAI",
    "cc": "US",
    "status": "private",
    "owner": "SpaceX (Nasdaq: SPCX)",
    "note": "Acquired by SpaceX in February 2026 and no longer a separate company.",
    "url": "https://x.ai"
  }
};

export const MARKET = {
  "abb": {
    "cap": 143.16,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ABBN:SWX",
    "place": {
      "city": "Zurich",
      "cc": "CH",
      "lat": 47.41,
      "lon": 8.54,
      "kind": "head office"
    }
  },
  "aep": {
    "cap": 66.87,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/AEP:NASDAQ",
    "place": {
      "city": "Columbus",
      "cc": "US",
      "lat": 39.96,
      "lon": -83.0,
      "kind": "head office"
    }
  },
  "aligned": {
    "valuation": {
      "usdBn": 40,
      "what": "enterprise value paid by AIP, MGX and BlackRock's GIP to Macquarie funds",
      "date": "July 2026",
      "source": "https://www.mediaoffice.abudhabi/en/technology/mgx-aip-and-blackrocks-gip-complete-acquisition-of-aligned-data-centers/"
    },
    "place": {
      "city": "Plano",
      "cc": "US",
      "lat": 33.01,
      "lon": -96.67,
      "kind": "head office"
    }
  },
  "alphabet": {
    "cap": 3277.46,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/GOOGL:NASDAQ",
    "place": {
      "city": "Mountain View",
      "cc": "US",
      "lat": 37.39,
      "lon": -122.08,
      "kind": "head office"
    }
  },
  "amazon": {
    "cap": 2738.75,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/AMZN:NASDAQ",
    "place": {
      "city": "Seattle",
      "cc": "US",
      "lat": 47.6,
      "lon": -122.33,
      "kind": "head office"
    }
  },
  "amd": {
    "cap": 676.61,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/AMD:NASDAQ",
    "place": {
      "city": "Santa Clara",
      "cc": "US",
      "lat": 37.35,
      "lon": -121.97,
      "kind": "head office"
    }
  },
  "amphenol": {
    "cap": 179.64,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/APH:NYSE",
    "place": {
      "city": "Wallingford",
      "cc": "US",
      "lat": 41.46,
      "lon": -72.8,
      "kind": "head office"
    }
  },
  "anthropic": {
    "cap": 1646.9,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ANT:NASDAQ",
    "place": {
      "city": "San Francisco",
      "cc": "US",
      "lat": 37.78,
      "lon": -122.42,
      "kind": "head office"
    }
  },
  "apollo": {
    "cap": 62.88,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/APO:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "applieddigital": {
    "cap": 3.13,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/APLD:NASDAQ",
    "place": {
      "city": "Dallas",
      "cc": "US",
      "lat": 32.78,
      "lon": -96.81,
      "kind": "head office"
    }
  },
  "ares": {
    "cap": 41.17,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ARES:NYSE",
    "place": {
      "city": "Los Angeles",
      "cc": "US",
      "lat": 34.05,
      "lon": -118.25,
      "kind": "head office"
    }
  },
  "arista": {
    "cap": 239.07,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ANET:NYSE",
    "place": {
      "city": "Santa Clara",
      "cc": "US",
      "lat": 37.35,
      "lon": -121.97,
      "kind": "head office"
    }
  },
  "auras": {
    "cap": 2.27,
    "capDate": "2026-12-14",
    "place": {
      "city": "New Taipei",
      "cc": "TW",
      "lat": 25.06,
      "lon": 121.45,
      "kind": "head office"
    }
  },
  "avc": {
    "cap": 27.72,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/3017:TPE",
    "place": {
      "city": "Kaohsiung",
      "cc": "TW",
      "lat": 22.59,
      "lon": 120.32,
      "kind": "head office"
    }
  },
  "bakerhughes": {
    "cap": 44.31,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/BKR:NASDAQ",
    "place": {
      "city": "Houston",
      "cc": "US",
      "lat": 29.76,
      "lon": -95.37,
      "kind": "head office"
    }
  },
  "bergen": {
    "valuation": {
      "usdBn": 0.1,
      "what": "paid by Langley Holdings to Rolls-Royce for the business (EUR 91m)",
      "date": "December 2021",
      "source": "https://www.marinelog.com/news/rolls-royce-completes-sale-of-bergen-engines/"
    },
    "place": {
      "city": "Bergen",
      "cc": "NO",
      "lat": 60.52,
      "lon": 5.26,
      "kind": "head office"
    }
  },
  "blackrock": {
    "cap": 165.58,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/BLK:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "blackstone": {
    "cap": 137.74,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/BX:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "blackveatch": {
    "place": {
      "city": "Overland Park",
      "cc": "US",
      "lat": 38.92,
      "lon": -94.66,
      "kind": "head office"
    }
  },
  "bloom": {
    "cap": 52.23,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/BE:NYSE",
    "place": {
      "city": "San Jose",
      "cc": "US",
      "lat": 37.34,
      "lon": -121.89,
      "kind": "head office"
    }
  },
  "blueowl": {
    "cap": 13.5,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/OWL:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "boyd": {
    "valuation": {
      "usdBn": 9.5,
      "what": "paid by Eaton to Goldman Sachs Asset Management for the business",
      "date": "March 2026",
      "source": "https://www.businesswire.com/news/home/20260312582488/en"
    },
    "place": {
      "city": "Pleasanton",
      "cc": "US",
      "lat": 37.66,
      "lon": -121.87,
      "kind": "head office"
    }
  },
  "broadcom": {
    "cap": 1661.8,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/AVGO:NASDAQ",
    "place": {
      "city": "Palo Alto",
      "cc": "US",
      "lat": 37.44,
      "lon": -122.16,
      "kind": "head office"
    }
  },
  "brookfield": {
    "cap": 79.13,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/BAM:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "burnsmcd": {
    "place": {
      "city": "Kansas City",
      "cc": "US",
      "lat": 38.96,
      "lon": -94.61,
      "kind": "head office"
    }
  },
  "carrier": {
    "cap": 41.28,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CARR:NYSE",
    "place": {
      "city": "Palm Beach Gardens",
      "cc": "US",
      "lat": 26.85,
      "lon": -80.17,
      "kind": "head office"
    }
  },
  "caterpillar": {
    "cap": 243.32,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CAT:NYSE",
    "place": {
      "city": "Irving",
      "cc": "US",
      "lat": 32.81,
      "lon": -96.95,
      "kind": "head office"
    }
  },
  "celestica": {
    "cap": 25.38,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CLS:NYSE",
    "place": {
      "city": "Toronto",
      "cc": "CA",
      "lat": 43.65,
      "lon": -79.38,
      "kind": "head office"
    }
  },
  "cerebras": {
    "cap": 24.79,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CBRS:NASDAQ",
    "place": {
      "city": "Sunnyvale",
      "cc": "US",
      "lat": 37.37,
      "lon": -122.04,
      "kind": "head office"
    }
  },
  "cipher": {
    "cap": 2.93,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CIFR:NASDAQ",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "cisco": {
    "cap": 469.19,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CSCO:NASDAQ",
    "place": {
      "city": "San Jose",
      "cc": "US",
      "lat": 37.34,
      "lon": -121.89,
      "kind": "head office"
    }
  },
  "coherent": {
    "cap": 49.66,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/COHR:NYSE",
    "place": {
      "city": "Saxonburg",
      "cc": "US",
      "lat": 40.75,
      "lon": -79.82,
      "kind": "head office"
    }
  },
  "compass": {
    "valuation": {
      "usdBn": 5.5,
      "what": "reported enterprise value when Brookfield Infrastructure and Ontario Teachers' bought it; terms were not disclosed",
      "date": "June 2023",
      "source": "https://realassets.ipe.com/news/ontario-teachers-and-bip-to-buy-compass-datacenters-in-55bn-deal/10067301.article"
    },
    "place": {
      "city": "Dallas",
      "cc": "US",
      "lat": 32.95,
      "lon": -96.82,
      "kind": "head office"
    }
  },
  "coolit": {
    "valuation": {
      "usdBn": 4.75,
      "what": "paid in cash by Ecolab to funds run by KKR",
      "date": "July 2026",
      "source": "https://www.sec.gov/Archives/edgar/data/0000031462/000162828026068208/ecl-20260930.htm"
    },
    "place": {
      "city": "Calgary",
      "cc": "CA",
      "lat": 51.05,
      "lon": -114.07,
      "kind": "head office"
    }
  },
  "corescientific": {
    "cap": 3.31,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CORZ:NASDAQ",
    "place": {
      "city": "Dover",
      "cc": "US",
      "lat": 39.16,
      "lon": -75.52,
      "kind": "head office"
    }
  },
  "coreweave": {
    "cap": 21.99,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CRWV:NASDAQ",
    "place": {
      "city": "Livingston",
      "cc": "US",
      "lat": 40.79,
      "lon": -74.33,
      "kind": "head office"
    }
  },
  "corning": {
    "cap": 86.36,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/GLW:NYSE",
    "place": {
      "city": "Corning",
      "cc": "US",
      "lat": 42.15,
      "lon": -77.06,
      "kind": "head office"
    }
  },
  "credo": {
    "cap": 15.83,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CRDO:NASDAQ",
    "place": {
      "city": "San Jose",
      "cc": "US",
      "lat": 37.34,
      "lon": -121.89,
      "kind": "head office"
    }
  },
  "crusoe": {
    "valuation": {
      "usdBn": 30.9,
      "what": "after a $3.9bn Series F led by Atreides, Mubadala Capital and Valor",
      "date": "September 2026",
      "source": "https://www.crusoe.ai/resources/newsroom/crusoe-announces-series-f-funding"
    },
    "place": {
      "city": "Denver",
      "cc": "US",
      "lat": 39.74,
      "lon": -104.99,
      "kind": "head office"
    }
  },
  "cummins": {
    "cap": 58.08,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/CMI:NYSE",
    "place": {
      "city": "Columbus, Indiana",
      "cc": "US",
      "lat": 39.2,
      "lon": -85.92,
      "kind": "head office"
    }
  },
  "cyrusone": {
    "valuation": {
      "usdBn": 15,
      "what": "paid by KKR and GIP to take CyrusOne private, including debt",
      "date": "March 2022",
      "source": "https://www.datacenterfrontier.com/featured/article/11427496/cyrusone-becomes-a-private-company-as-15-billion-buyout-is-completed"
    },
    "place": {
      "city": "Dallas",
      "cc": "US",
      "lat": 32.79,
      "lon": -96.81,
      "kind": "head office"
    }
  },
  "databank": {
    "valuation": {
      "usdBn": 25,
      "what": "price approaching $25bn for a majority stake being offered to buyers, as reported by the Wall Street Journal; no deal announced",
      "date": "July 2026",
      "source": "https://www.bisnow.com/national/news/data-center-capital-markets/databank-edgecore-courting-buyers-potential-sales-135412"
    },
    "place": {
      "city": "Dallas",
      "cc": "US",
      "lat": 32.78,
      "lon": -96.8,
      "kind": "head office"
    }
  },
  "dell": {
    "cap": 186.19,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/DELL:NYSE",
    "place": {
      "city": "Round Rock",
      "cc": "US",
      "lat": 30.51,
      "lon": -97.68,
      "kind": "head office"
    }
  },
  "delta": {
    "cap": 73.81,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/2308:TPE",
    "place": {
      "city": "Taipei",
      "cc": "TW",
      "lat": 25.08,
      "lon": 121.57,
      "kind": "head office"
    }
  },
  "digitalbridge": {
    "valuation": {
      "usdBn": 3.1,
      "what": "paid by SoftBank for all the common stock, at $16 a share in cash (about $4bn including debt)",
      "date": "September 2026",
      "source": "https://group.softbank/en/news/press/20260930"
    },
    "place": {
      "city": "Boca Raton",
      "cc": "US",
      "lat": 26.38,
      "lon": -80.11,
      "kind": "head office"
    }
  },
  "digitalrealty": {
    "cap": 61.47,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/DLR:NYSE",
    "place": {
      "city": "Austin",
      "cc": "US",
      "lat": 30.27,
      "lon": -97.74,
      "kind": "head office"
    }
  },
  "dominion": {
    "cap": 55.98,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/D:NYSE",
    "place": {
      "city": "Richmond",
      "cc": "US",
      "lat": 37.54,
      "lon": -77.44,
      "kind": "head office"
    }
  },
  "doosan": {
    "cap": 23.45,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/034020:KRX",
    "place": {
      "city": "Changwon",
      "cc": "KR",
      "lat": 35.18,
      "lon": 128.59,
      "kind": "head office"
    }
  },
  "dpr": {
    "place": {
      "city": "Redwood City",
      "cc": "US",
      "lat": 37.49,
      "lon": -122.23,
      "kind": "head office"
    }
  },
  "eaton": {
    "cap": 123.33,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ETN:NYSE",
    "place": {
      "city": "Dublin",
      "cc": "IE",
      "lat": 53.35,
      "lon": -6.26,
      "kind": "head office"
    }
  },
  "emcor": {
    "cap": 27.95,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/EME:NYSE",
    "place": {
      "city": "Norwalk",
      "cc": "US",
      "lat": 41.09,
      "lon": -73.42,
      "kind": "head office"
    }
  },
  "entergy": {
    "cap": 47.99,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ETR:NYSE",
    "place": {
      "city": "New Orleans",
      "cc": "US",
      "lat": 29.98,
      "lon": -90.08,
      "kind": "head office"
    }
  },
  "eoptolink": {
    "cap": 38.26,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/300502:SHE",
    "place": {
      "city": "Chengdu",
      "cc": "CN",
      "lat": 30.53,
      "lon": 103.99,
      "kind": "head office"
    }
  },
  "equinix": {
    "cap": 96.85,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/EQIX:NASDAQ",
    "place": {
      "city": "Redwood City",
      "cc": "US",
      "lat": 37.48,
      "lon": -122.24,
      "kind": "head office"
    }
  },
  "firmus": {
    "valuation": {
      "usdBn": 10.5,
      "what": "more than $10.5bn (about A$15bn), in a funding round of about $2bn",
      "date": "August 2026",
      "source": "https://dealroom.co/news/143731-nvidia-backed-firmus-raises-2b-doubling-valuation-to-10-5b/"
    },
    "place": {
      "city": "Launceston",
      "cc": "AU",
      "lat": -41.45,
      "lon": 147.18,
      "kind": "head office"
    }
  },
  "fluidstack": {
    "valuation": {
      "usdBn": 18,
      "what": "in a round of about $1.5bn led by Jane Street, as reported by Forbes",
      "date": "September 2026",
      "source": "https://www.forbes.com/sites/iainmartin/2026/09/03/a-tiny-startup-helping-google-take-on-nvidia-is-now-worth-18-billion/"
    },
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "foxconn": {
    "cap": 88.92,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/2317:TPE",
    "place": {
      "city": "New Taipei",
      "cc": "TW",
      "lat": 24.97,
      "lon": 121.44,
      "kind": "head office"
    }
  },
  "g42": {
    "place": {
      "city": "Abu Dhabi",
      "cc": "AE",
      "lat": 24.45,
      "lon": 54.38,
      "kind": "head office"
    }
  },
  "galaxy": {
    "cap": 3.44,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/GLXY:NASDAQ",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "gevernova": {
    "cap": 185.24,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/GEV:NYSE",
    "place": {
      "city": "Cambridge",
      "cc": "US",
      "lat": 42.37,
      "lon": -71.11,
      "kind": "head office"
    }
  },
  "goldman": {
    "cap": 224.49,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/GS:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "hitachi": {
    "cap": 148.41,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/6501:TYO",
    "place": {
      "city": "Tokyo",
      "cc": "JP",
      "lat": 35.68,
      "lon": 139.77,
      "kind": "head office"
    }
  },
  "holder": {
    "place": {
      "city": "Atlanta",
      "cc": "US",
      "lat": 33.88,
      "lon": -84.46,
      "kind": "head office"
    }
  },
  "hpe": {
    "cap": 54.55,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/HPE:NYSE",
    "place": {
      "city": "Spring",
      "cc": "US",
      "lat": 30.05,
      "lon": -95.39,
      "kind": "head office"
    }
  },
  "humain": {
    "place": {
      "city": "Riyadh",
      "cc": "SA",
      "lat": 24.71,
      "lon": 46.68,
      "kind": "head office"
    }
  },
  "hyosung": {
    "cap": 14.44,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/298040:KRX",
    "place": {
      "city": "Changwon",
      "cc": "KR",
      "lat": 35.21,
      "lon": 128.64,
      "kind": "plant"
    }
  },
  "hyundaielectric": {
    "cap": 13.88,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/267260:KRX",
    "place": {
      "city": "Ulsan",
      "cc": "KR",
      "lat": 35.51,
      "lon": 129.43,
      "kind": "plant"
    }
  },
  "innio": {
    "cap": 10.08,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/INIO:NASDAQ",
    "place": {
      "city": "Jenbach",
      "cc": "AT",
      "lat": 47.39,
      "lon": 11.77,
      "kind": "plant"
    }
  },
  "innolight": {
    "cap": 73.64,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/300308:SHE",
    "place": {
      "city": "Suzhou",
      "cc": "CN",
      "lat": 31.31,
      "lon": 120.75,
      "kind": "plant"
    }
  },
  "iren": {
    "cap": 4.9,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/IREN:NASDAQ",
    "place": {
      "city": "Sydney",
      "cc": "AU",
      "lat": -33.87,
      "lon": 151.21,
      "kind": "head office"
    }
  },
  "jacobs": {
    "cap": 17.16,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/J:NYSE",
    "place": {
      "city": "Dallas",
      "cc": "US",
      "lat": 32.78,
      "lon": -96.81,
      "kind": "head office"
    }
  },
  "johnsoncontrols": {
    "cap": 80.35,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/JCI:NYSE",
    "place": {
      "city": "Cork",
      "cc": "IE",
      "lat": 51.9,
      "lon": -8.47,
      "kind": "head office"
    }
  },
  "jpmorgan": {
    "cap": 780.99,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/JPM:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "kkr": {
    "cap": 77.79,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/KKR:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "lambda": {
    "valuation": {
      "usdBn": 14.5,
      "what": "before new money, in a round of up to $4bn led by Coatue and Blackstone, as reported by the Wall Street Journal; not confirmed closed",
      "date": "October 2026",
      "source": "https://techcrunch.com/2026/10/06/ai-computing-startup-lambda-to-raise-4b-ahead-of-planned-ipo/"
    },
    "place": {
      "city": "San Francisco",
      "cc": "US",
      "lat": 37.78,
      "lon": -122.42,
      "kind": "head office"
    }
  },
  "lancium": {
    "place": {
      "city": "The Woodlands",
      "cc": "US",
      "lat": 30.17,
      "lon": -95.5,
      "kind": "head office"
    }
  },
  "lselectric": {
    "cap": 16.16,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/010120:KRX",
    "place": {
      "city": "Anyang",
      "cc": "KR",
      "lat": 37.37,
      "lon": 126.96,
      "kind": "head office"
    }
  },
  "lumentum": {
    "cap": 52.15,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/LITE:NASDAQ",
    "place": {
      "city": "San Jose",
      "cc": "US",
      "lat": 37.34,
      "lon": -121.89,
      "kind": "head office"
    }
  },
  "macquarie": {
    "cap": 54.78,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/MQG:ASX",
    "place": {
      "city": "Sydney",
      "cc": "AU",
      "lat": -33.87,
      "lon": 151.21,
      "kind": "head office"
    }
  },
  "magnetar": {
    "place": {
      "city": "Evanston",
      "cc": "US",
      "lat": 42.05,
      "lon": -87.68,
      "kind": "head office"
    }
  },
  "meta": {
    "cap": 1684.92,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/META:NASDAQ",
    "place": {
      "city": "Menlo Park",
      "cc": "US",
      "lat": 37.45,
      "lon": -122.18,
      "kind": "head office"
    }
  },
  "mgx": {
    "place": {
      "city": "Abu Dhabi",
      "cc": "AE",
      "lat": 24.45,
      "lon": 54.38,
      "kind": "head office"
    }
  },
  "microsoft": {
    "cap": 3179.82,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/MSFT:NASDAQ",
    "place": {
      "city": "Redmond",
      "cc": "US",
      "lat": 47.68,
      "lon": -122.12,
      "kind": "head office"
    }
  },
  "mitsubishiheavy": {
    "cap": 62.45,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/7011:TYO",
    "place": {
      "city": "Takasago",
      "cc": "JP",
      "lat": 34.75,
      "lon": 134.77,
      "kind": "plant"
    }
  },
  "morganstanley": {
    "cap": 250.76,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/MS:NYSE",
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.71,
      "lon": -74.01,
      "kind": "head office"
    }
  },
  "mortenson": {
    "place": {
      "city": "Minneapolis",
      "cc": "US",
      "lat": 44.99,
      "lon": -93.35,
      "kind": "head office"
    }
  },
  "mufg": {
    "cap": 210.66,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/8306:TYO",
    "place": {
      "city": "Tokyo",
      "cc": "JP",
      "lat": 35.68,
      "lon": 139.76,
      "kind": "head office"
    }
  },
  "nebius": {
    "cap": 24.72,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/NBIS:NASDAQ",
    "place": {
      "city": "Amsterdam",
      "cc": "NL",
      "lat": 52.37,
      "lon": 4.89,
      "kind": "head office"
    }
  },
  "nscale": {
    "valuation": {
      "usdBn": 14.6,
      "what": "in a $2bn Series C led by Aker and 8090 Industries",
      "date": "March 2026",
      "source": "https://www.cnbc.com/2026/03/09/nscale-ai-data-center-nvidia-raise.html"
    },
    "place": {
      "city": "London",
      "cc": "GB",
      "lat": 51.51,
      "lon": -0.13,
      "kind": "head office"
    }
  },
  "nvent": {
    "cap": 17.67,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/NVT:NYSE",
    "place": {
      "city": "London",
      "cc": "GB",
      "lat": 51.51,
      "lon": -0.13,
      "kind": "head office"
    }
  },
  "nvidia": {
    "cap": 2974.67,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/NVDA:NASDAQ",
    "place": {
      "city": "Santa Clara",
      "cc": "US",
      "lat": 37.35,
      "lon": -121.97,
      "kind": "head office"
    }
  },
  "openai": {
    "valuation": {
      "usdBn": 1250,
      "what": "in the first $11bn of a new funding round, as reported by Bloomberg; not confirmed by the company",
      "date": "November 2026",
      "source": "https://www.theverge.com/ai-artificial-intelligence/1029380/openai-1-25-trillion-investment-valuation"
    },
    "place": {
      "city": "San Francisco",
      "cc": "US",
      "lat": 37.78,
      "lon": -122.42,
      "kind": "head office"
    }
  },
  "oracle": {
    "cap": 307.41,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ORCL:NYSE",
    "place": {
      "city": "Austin",
      "cc": "US",
      "lat": 30.27,
      "lon": -97.74,
      "kind": "head office"
    }
  },
  "pimco": {
    "place": {
      "city": "Newport Beach",
      "cc": "US",
      "lat": 33.62,
      "lon": -117.87,
      "kind": "head office"
    }
  },
  "primarydigital": {},
  "proenergy": {
    "valuation": {
      "usdBn": 50,
      "what": "upper end of the $40bn to $50bn it could seek in a US listing, as reported by Bloomberg; nothing filed",
      "date": "September 2026",
      "source": "https://www.thestar.com.my/business/business-news/2026/09/21/proenergy-eyes-us50bil-ipo-valuation"
    },
    "place": {
      "city": "Sedalia",
      "cc": "US",
      "lat": 38.7,
      "lon": -93.23,
      "kind": "head office"
    }
  },
  "qts": {
    "valuation": {
      "usdBn": 10,
      "what": "paid by Blackstone funds to take QTS private, including debt",
      "date": "August 2021",
      "source": "https://www.blackstone.com/news/press/qts-realty-trust-to-be-acquired-by-blackstone-funds-in-10-billion-transaction/"
    },
    "place": {
      "city": "Ashburn",
      "cc": "US",
      "lat": 38.99,
      "lon": -77.44,
      "kind": "head office"
    }
  },
  "quanta": {
    "cap": 32.84,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/2382:TPE",
    "place": {
      "city": "Taoyuan",
      "cc": "TW",
      "lat": 25.05,
      "lon": 121.37,
      "kind": "head office"
    }
  },
  "quantaservices": {
    "cap": 88.77,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/PWR:NYSE",
    "place": {
      "city": "Houston",
      "cc": "US",
      "lat": 29.76,
      "lon": -95.37,
      "kind": "head office"
    }
  },
  "relateddigital": {
    "place": {
      "city": "Dallas",
      "cc": "US",
      "lat": 32.78,
      "lon": -96.8,
      "kind": "head office"
    }
  },
  "rollsroyce": {
    "cap": 149.89,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/RR:LON",
    "place": {
      "city": "London",
      "cc": "GB",
      "lat": 51.53,
      "lon": -0.12,
      "kind": "head office"
    }
  },
  "rosendin": {
    "place": {
      "city": "San Jose",
      "cc": "US",
      "lat": 37.36,
      "lon": -121.88,
      "kind": "head office"
    }
  },
  "schneider": {
    "cap": 143.66,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/SU:EPA",
    "place": {
      "city": "Rueil-Malmaison",
      "cc": "FR",
      "lat": 48.89,
      "lon": 2.17,
      "kind": "head office"
    }
  },
  "sempra": {
    "cap": 51.03,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/SRE:NYSE",
    "place": {
      "city": "San Diego",
      "cc": "US",
      "lat": 32.72,
      "lon": -117.16,
      "kind": "head office"
    }
  },
  "siemens": {
    "cap": 214.34,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/SIE:ETR",
    "place": {
      "city": "Munich",
      "cc": "DE",
      "lat": 48.14,
      "lon": 11.58,
      "kind": "head office"
    }
  },
  "siemensenergy": {
    "cap": 112.77,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/ENR:ETR",
    "place": {
      "city": "Munich",
      "cc": "DE",
      "lat": 48.09,
      "lon": 11.65,
      "kind": "head office"
    }
  },
  "smbc": {
    "cap": 135.76,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/8316:TYO",
    "place": {
      "city": "Tokyo",
      "cc": "JP",
      "lat": 35.69,
      "lon": 139.76,
      "kind": "head office"
    }
  },
  "softbank": {
    "cap": 123.74,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/9984:TYO",
    "place": {
      "city": "Tokyo",
      "cc": "JP",
      "lat": 35.65,
      "lon": 139.76,
      "kind": "head office"
    }
  },
  "spacex": {
    "cap": 1995.74,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/SPCX:NASDAQ",
    "place": {
      "city": "Starbase",
      "cc": "US",
      "lat": 25.99,
      "lon": -97.18,
      "kind": "head office"
    }
  },
  "stack": {
    "place": {
      "city": "Denver",
      "cc": "US",
      "lat": 39.74,
      "lon": -104.99,
      "kind": "head office"
    }
  },
  "supermicro": {
    "cap": 13.98,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/SMCI:NASDAQ",
    "place": {
      "city": "San Jose",
      "cc": "US",
      "lat": 37.34,
      "lon": -121.89,
      "kind": "head office"
    }
  },
  "switch": {
    "valuation": {
      "usdBn": 80,
      "what": "up to about $80bn including debt, discussed for a planned listing, as reported by Reuters; it was taken private for $11bn in 2022",
      "date": "July 2026",
      "source": "https://www.thestar.com.my/tech/tech-news/2026/07/14/exclusive-data-center-firm-switch-taps-banks-for-ipo-that-could-value-it-up-to-80-billion-sources-say"
    },
    "place": {
      "city": "Las Vegas",
      "cc": "US",
      "lat": 36.06,
      "lon": -115.21,
      "kind": "head office"
    }
  },
  "terawulf": {
    "cap": 4.37,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/WULF:NASDAQ",
    "place": {
      "city": "Easton",
      "cc": "US",
      "lat": 38.77,
      "lon": -76.07,
      "kind": "head office"
    }
  },
  "tract": {
    "place": {
      "city": "Denver",
      "cc": "US",
      "lat": 39.74,
      "lon": -104.99,
      "kind": "head office"
    }
  },
  "trane": {
    "cap": 86.74,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/TT:NYSE",
    "place": {
      "city": "Swords",
      "cc": "IE",
      "lat": 53.46,
      "lon": -6.22,
      "kind": "head office"
    }
  },
  "turner": {
    "place": {
      "city": "New York",
      "cc": "US",
      "lat": 40.76,
      "lon": -74.0,
      "kind": "head office"
    }
  },
  "vantage": {
    "valuation": {
      "usdBn": 100,
      "what": "discussed for a possible listing or sale, as reported by Reuters; no formal process yet",
      "date": "August 2026",
      "source": "https://www.bnnbloomberg.ca/business/company-news/2026/08/13/vantage-data-centers-explores-ipo-at-us100-billion-valuation-or-sale-sources-say/"
    },
    "place": {
      "city": "Denver",
      "cc": "US",
      "lat": 39.74,
      "lon": -104.99,
      "kind": "head office"
    }
  },
  "vertiv": {
    "cap": 65.68,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/VRT:NYSE",
    "place": {
      "city": "Westerville",
      "cc": "US",
      "lat": 40.13,
      "lon": -82.92,
      "kind": "head office"
    }
  },
  "voltagrid": {
    "valuation": {
      "usdBn": 10,
      "what": "more than $10bn, in a $1bn investment by Blackstone and Halliburton, as reported by Bloomberg",
      "date": "May 2026",
      "source": "https://news.bgov.com/private-equity/blackstone-halliburton-said-to-invest-1-billion-in-voltagrid"
    },
    "place": {
      "city": "Houston",
      "cc": "US",
      "lat": 29.76,
      "lon": -95.37,
      "kind": "head office"
    }
  },
  "wartsila": {
    "cap": 16.33,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/WRT1V:HEL",
    "place": {
      "city": "Vaasa",
      "cc": "FI",
      "lat": 63.09,
      "lon": 21.57,
      "kind": "plant"
    }
  },
  "williams": {
    "cap": 87.01,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/WMB:NYSE",
    "place": {
      "city": "Tulsa",
      "cc": "US",
      "lat": 36.13,
      "lon": -95.94,
      "kind": "head office"
    }
  },
  "wiwynn": {
    "cap": 24.64,
    "capDate": "2026-12-14",
    "quote": "https://www.google.com/finance/quote/6669:TPE",
    "place": {
      "city": "New Taipei",
      "cc": "TW",
      "lat": 25.06,
      "lon": 121.65,
      "kind": "head office"
    }
  },
  "xai": {
    "valuation": {
      "usdBn": 250,
      "what": "the value put on xAI when SpaceX acquired it, as reported by Bloomberg and Reuters",
      "date": "February 2026",
      "source": "https://techcrunch.com/2026/02/02/elon-musk-spacex-acquires-xai-data-centers-space-merger/"
    },
    "place": {
      "city": "Palo Alto",
      "cc": "US",
      "lat": 37.44,
      "lon": -122.16,
      "kind": "head office"
    }
  }
};
