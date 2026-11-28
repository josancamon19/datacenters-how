// Each company's website, and the one figure worth knowing about it at its seat.
import { FACTS } from './market-data.js';

/** One home page per company. */
export const URLS = Object.fromEntries(Object.entries(FACTS).filter(([, f]) => f.url).map(([id, f]) => [id, f.url]));

// Nothing here is a share of the world: this chain has seats, not market shares.
export const SHARES = {};
export const ALSO = {};

/** "32%", "20–25%", or null. */
export function formatShare(share) {
  if (share == null) return null;
  if (Array.isArray(share)) return `${share[0]}\u2013${share[1]}%`;
  return `${share}%`;
}

/** A single number for drawing the bar. */
export function shareValue(share) {
  if (share == null) return 0;
  return Array.isArray(share) ? (share[0] + share[1]) / 2 : share;
}

export const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};
