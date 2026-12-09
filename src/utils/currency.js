import { siteConfig } from '../data/siteConfig.js';

/**
 * Money is handled in whole Kenyan shillings — integers only, never floats.
 */
export function formatKsh(amount) {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${siteConfig.currency.symbol} ${new Intl.NumberFormat(siteConfig.currency.locale, {
    maximumFractionDigits: 0,
  }).format(safe)}`;
}

export function formatKshPlain(amount) {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat(siteConfig.currency.locale, { maximumFractionDigits: 0 }).format(
    safe,
  );
}
