import { daysBetween } from './tender-grid-data';

type Row = { amount: number; sme: boolean; date: string; buyer: string; location: string };

/** £4.5m, £760k, £0 — short money labels for the snapshot tiles. */
export function formatGBP(n: number) {
  if (n >= 1_000_000) return `£${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}m`;
  if (n >= 1000) return `£${Math.round(n / 1000)}k`;
  return `£${Math.round(n)}`;
}

/** Headline figures for whichever notices the filters currently leave in the list. */
export function marketSnapshot(rows: Row[], asOf: string) {
  const count = rows.length;
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  const sme = rows.filter(row => row.sme).length;
  const closingSoon = rows.filter(row => { const d = daysBetween(asOf, row.date); return d >= 0 && d <= 14; }).length;
  return { count, total, average: count ? total / count : 0, sme, smeShare: count ? Math.round((sme / count) * 100) : 0, closingSoon };
}

/** Buyers ranked by combined notice value, then by name so ties stay stable. */
export function topBuyers(rows: Row[], limit = 5) {
  const map = new Map<string, { buyer: string; location: string; notices: number; value: number }>();
  for (const row of rows) {
    const entry = map.get(row.buyer) ?? { buyer: row.buyer, location: row.location, notices: 0, value: 0 };
    entry.notices += 1; entry.value += row.amount;
    map.set(row.buyer, entry);
  }
  return [...map.values()].sort((a, b) => b.value - a.value || a.buyer.localeCompare(b.buyer)).slice(0, limit);
}
