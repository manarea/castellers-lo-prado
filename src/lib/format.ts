import type { Strings } from './i18n';

export function fmt(clpAmount: number, L: Strings): string {
  const conv = clpAmount * L.fx.rate;
  return new Intl.NumberFormat(L.locale, {
    style: 'currency',
    currency: L.fx.currency,
    maximumFractionDigits: 0,
  }).format(Math.abs(conv));
}

export function fmtShort(clpAmount: number, L: Strings): string {
  const conv = Math.round(clpAmount * L.fx.rate);
  const sym = L.fx.currency === 'EUR' ? '€' : '$';
  return sym + new Intl.NumberFormat(L.locale, { maximumFractionDigits: 0 }).format(Math.abs(conv));
}
