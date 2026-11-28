"""Builds src/data/market-data.js from the gathered fact sheets in research/.

Run from the repo root:  python3 tools/build-market.py
"""
import json

us = json.load(open('research/market-us.json'))
intl = json.load(open('research/market-intl.json'))
data = {**intl, **us}
# not in the gathered sheets: the company that owns the land at Abilene and manages its power
data['lancium'] = {'name': 'Lancium', 'cc': 'US', 'status': 'private', 'owner': 'Privately held', 'url': 'https://lancium.com', 'city': 'The Woodlands', 'lat': 30.17, 'lon': -95.5, 'kind': 'head office'}

# what each company is called on the page, where the fact sheet's name is too long
NAMES = {
    'alphabet': 'Alphabet (Google)', 'blackrock': 'BlackRock', 'brookfield': 'Brookfield', 'siemensenergy': 'Siemens Energy',
    'mitsubishiheavy': 'Mitsubishi Heavy', 'hitachi': 'Hitachi Energy', 'hyundaielectric': 'HD Hyundai Electric', 'hyosung': 'Hyosung Heavy',
    'smbc': 'SMBC', 'mufg': 'MUFG', 'jpmorgan': 'JPMorgan', 'morganstanley': 'Morgan Stanley', 'goldman': 'Goldman Sachs',
    'gevernova': 'GE Vernova', 'bloom': 'Bloom Energy', 'trane': 'Trane', 'johnsoncontrols': 'Johnson Controls', 'coolit': 'CoolIT',
    'boyd': 'Boyd Thermal', 'avc': 'AVC', 'auras': 'Auras', 'turner': 'Turner', 'dpr': 'DPR Construction', 'holder': 'Holder',
    'burnsmcd': 'Burns & McDonnell', 'blackveatch': 'Black & Veatch', 'quantaservices': 'Quanta Services', 'emcor': 'EMCOR',
    'foxconn': 'Foxconn', 'quanta': 'Quanta', 'supermicro': 'Supermicro', 'hpe': 'HPE', 'innolight': 'Innolight', 'digitalrealty': 'Digital Realty',
    'qts': 'QTS', 'vantage': 'Vantage', 'aligned': 'Aligned', 'stack': 'Stack Infrastructure', 'cyrusone': 'CyrusOne', 'compass': 'Compass',
    'switch': 'Switch', 'databank': 'DataBank', 'relateddigital': 'Related Digital', 'primarydigital': 'Primary Digital', 'applieddigital': 'Applied Digital',
    'corescientific': 'Core Scientific', 'terawulf': 'TeraWulf', 'cipher': 'Cipher', 'galaxy': 'Galaxy', 'iren': 'IREN', 'aep': 'American Electric Power',
    'dominion': 'Dominion Energy', 'sempra': 'Sempra (Oncor)', 'sempra_': '', 'softbank': 'SoftBank', 'rollsroyce': 'Rolls-Royce', 'doosan': 'Doosan Enerbility',
    'lselectric': 'LS Electric', 'delta': 'Delta Electronics', 'wartsila': 'Wärtsilä', 'innio': 'INNIO (Jenbacher)', 'bergen': 'Bergen Engines',
    'bakerhughes': 'Baker Hughes', 'blueowl': 'Blue Owl', 'macquarie': 'Macquarie', 'nvent': 'nVent', 'g42': 'G42', 'xai': 'xAI', 'spacex': 'SpaceX',
}
NOTES = {'hitachi': 'Hitachi Energy is a unit of Hitachi. The listing and market value shown are Hitachi’s.'}
# units of a listed parent: shown as privately held, so the parent's whole value is not counted as theirs
UNITS = {'coolit': 'Ecolab', 'boyd': 'Eaton', 'pimco': 'Allianz', 'turner': 'Hochtief'}

facts, market = {}, {}
for cid in sorted(data):
    d = data[cid]
    unit = cid in UNITS
    public = d['status'] == 'public' and not unit
    f = {'name': NAMES.get(cid) or d['name'], 'cc': d['cc'], 'status': 'public' if public else 'private'}
    if public:
        f['listing'] = d['listing']
    else:
        f['owner'] = UNITS[cid] if unit else (d.get('owner') or 'Privately held')
    note = NOTES.get(cid) or d.get('note')
    if note and not (unit and 'listing and market value shown' in note):
        f['note'] = note
    if d.get('url'):
        f['url'] = d['url']
    facts[cid] = f
    m = {}
    if public and d.get('cap') is not None:
        m['cap'] = d['cap']
        m['capDate'] = d['capDate']
        if d.get('quote'):
            m['quote'] = d['quote']
    if not public and d.get('valuation'):
        m['valuation'] = d['valuation']
    if d.get('lat') is not None:
        m['place'] = {'city': d['city'], 'cc': d['cc'] if cid != 'innio' else 'AT', 'lat': d['lat'], 'lon': d['lon'], 'kind': d.get('kind') or 'head office'}
    market[cid] = m

out = [
    '// Each company in the story: what it is called, where it is listed or who owns it, its',
    '// market value, a stock-quote link and a map position.',
    '// This file is generated: edit research/*.json or tools/build-market.py and run the tool.',
    '//',
    '// cap        market value in billions of US dollars at the close on capDate, converted at',
    "//            that week's exchange rates where the shares trade in another currency.",
    '// valuation  private companies only: what a reported deal or funding round implies.',
    '//            Arithmetic on a deal price, not an appraisal.',
    '// place      where to pin the company on the globe: its head office, or its main plant',
    '//            where that is clearer.',
    '',
    "export const MARKET_DATE = 'the close on 27 November 2026';",
    'export const FACTS = ' + json.dumps(facts, ensure_ascii=False, indent=2) + ';',
    '',
    'export const MARKET = ' + json.dumps(market, ensure_ascii=False, indent=2) + ';',
    '',
]
open('src/data/market-data.js', 'w').write('\n'.join(out))
print(len(facts), 'companies;', sum(1 for m in market.values() if 'cap' in m), 'with a market value')
