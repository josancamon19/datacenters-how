// Helpers for reading the market data: what a company is worth, what a group of them
// is worth together, and where to pin one on the globe.

import { STAGES } from './companies.js';
import { MARKET, MARKET_DATE } from './market-data.js';

export { MARKET, MARKET_DATE };

/** "$4.5T", "$152B", "$8.4B", "$640M". Takes billions of US dollars. */
export function formatCap(bn) {
  if (bn == null) return null;
  if (bn >= 1000) return `$${(bn / 1000).toFixed(bn >= 10000 ? 1 : 2).replace(/\.?0+$/, '')}T`;
  if (bn >= 100) return `$${Math.round(bn)}B`;
  if (bn >= 1) return `$${bn.toFixed(1).replace(/\.0$/, '')}B`;
  return `$${Math.round(bn * 1000)}M`;
}

/**
 * What one company is worth, in billions of US dollars: its market value if it is
 * listed, otherwise its latest reported valuation (a deal price, a funding round, or
 * a figure discussed for a listing). `est` marks the second kind.
 */
export function worthOf(id) {
  const m = MARKET[id];
  if (!m) return null;
  if (m.cap != null) return { bn: m.cap, est: false };
  if (m.valuation) return { bn: m.valuation.usdBn, est: true };
  return null;
}

/**
 * What a group of companies is worth together. `n` says how many of the `count` named
 * were added up, and `est` how many of those are private valuations, not market values.
 */
export function groupValue(ids) {
  const seen = new Set();
  let total = 0;
  let n = 0;
  let est = 0;
  for (const id of ids || []) {
    if (seen.has(id)) continue;
    seen.add(id);
    const w = worthOf(id);
    if (!w) continue;
    total += w.bn;
    n++;
    if (w.est) est++;
  }
  return { total, n, count: seen.size, est };
}

/**
 * The one figure to print beside a private company: its latest valuation, or its yearly
 * sales where that is the better guide. Nothing for a listed company.
 */
export function privateFigure(m) {
  if (!m || m.cap != null) return null;
  const { valuation: v, sales: s } = m;
  if (s && (!v || m.lead === 'sales')) return { text: `sales ${formatCap(s.usdBn)}`, title: `About ${formatCap(s.usdBn)} ${s.what}` };
  if (!v) return null;
  const word = { book: 'book value', raised: 'raised' }[v.kind] || 'valued';
  return { text: `${word} ${formatCap(v.usdBn)}`, title: `${v.what}, ${v.date}` };
}

/** What kind of figure a group's total is: a market value, or one that leans on private valuations. */
export const groupWord = ({ est }) => (est ? 'combined value' : 'combined market value');

/** What the total is made of, where it is not simply every company's market value. */
export function groupNote({ n, count, est }) {
  const parts = [];
  if (est) parts.push(est === n ? (n === 1 ? 'a private valuation' : 'private valuations') : est === 1 ? 'one a private valuation' : `${est} of them private valuations`);
  if (n < count) parts.push(count - n === 1 ? 'one with no figure' : `${count - n} with no figure`);
  return parts.length ? ` (${parts.join('; ')})` : '';
}

/** Where to pin a company: its site for the stage this step is about, else its main one. */
export function placeFor(id, stepId) {
  const m = MARKET[id];
  if (!m) return null;
  if (m.places && stepId) {
    for (const s of STAGES) {
      if (s.step !== stepId) continue;
      if (m.places[s.id] && (s.companies.some(([cid]) => cid === id) || (s.also || []).includes(id))) return m.places[s.id];
    }
  }
  return m.place || null;
}
