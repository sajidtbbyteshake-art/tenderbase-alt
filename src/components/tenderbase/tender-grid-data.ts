// Shared, browser-safe helpers for the two-column example tender lists on sector and location pages.
export const valueBands = [
  { id: 'under-500k', label: 'Under £500k', min: 0, max: 500_000 },
  { id: '500k-1m', label: '£500k – £1m', min: 500_000, max: 1_000_000 },
  { id: '1m-5m', label: '£1m – £5m', min: 1_000_000, max: 5_000_000 },
  { id: 'over-5m', label: 'Over £5m', min: 5_000_000, max: Infinity },
] as const;
export type ValueBandId = (typeof valueBands)[number]['id'];

/** Notices under this amount are tagged as suitable for smaller suppliers in the examples. */
export const smeCeiling = 1_000_000;

export function parseAmount(value: string) {
  const n = parseFloat(value.replace(/[^0-9.]/g, ''));
  const unit = value.trim().slice(-1).toLowerCase();
  return unit === 'm' ? n * 1e6 : unit === 'k' ? n * 1e3 : n;
}
export function bandOf(amount: number): ValueBandId {
  return (valueBands.find((b) => amount >= b.min && amount < b.max) ?? valueBands[valueBands.length - 1]!).id;
}
export function isSmeFriendly(amount: number) { return amount < smeCeiling; }

const day = 864e5;
const at = (iso: string) => Date.parse(`${iso}T12:00:00Z`);
export function addDays(iso: string, days: number) { return new Date(at(iso) + days * day).toISOString().slice(0, 10); }
export function daysBetween(from: string, to: string) { return Math.round((at(to) - at(from)) / day); }
export function shortDate(iso: string) {
  return new Date(at(iso)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
/** "in 4 days", "in 2 months", "today" or "closed", measured from the list's sample date. */
export function closesIn(asOf: string, closes: string) {
  const days = daysBetween(asOf, closes);
  if (days < 0) return 'closed';
  if (days === 0) return 'today';
  if (days === 1) return 'in 1 day';
  if (days < 31) return `in ${days} days`;
  const months = Math.round(days / 30);
  return `in ${months} month${months === 1 ? '' : 's'}`;
}
/** Share of the bidding window already used, 0–100. */
export function windowProgress(published: string, closes: string, asOf: string) {
  const total = daysBetween(published, closes);
  if (total <= 0) return 100;
  return Math.min(100, Math.max(0, Math.round((daysBetween(published, asOf) / total) * 100)));
}
export function inDateRange(iso: string, from?: string, to?: string) {
  return (!from || iso >= from) && (!to || iso <= to);
}
export function toggleIn<T>(list: T[], item: T) { return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]; }
