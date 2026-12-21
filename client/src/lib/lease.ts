// Pure lease-comparison logic for "Would you sign the $2,000 lease?".
// total = monthly rent x (term - free months); effective monthly = total / term.
// All differences use unrounded totals.

export interface LeaseInput {
  rent: string;
  free: string;
  term: string;
}

export interface LeaseValue {
  rent: number;
  freeMonths: number;
  termMonths: number;
}

export type LeaseField = "rent" | "free" | "term";
export type LeaseErrors = Partial<Record<LeaseField, string>>;

export interface LeaseResult {
  total: number;
  effectiveMonthly: number;
  /** Rent paid each month, free months first. */
  monthly: number[];
}

export type ParseResult =
  | { ok: true; value: LeaseValue }
  | { ok: false; errors: LeaseErrors };

export const DEFAULT_A: LeaseInput = { rent: "2000", free: "2", term: "12" };
export const DEFAULT_B: LeaseInput = { rent: "1700", free: "0", term: "12" };

function readNumber(raw: string): { n: number } | { error: string } {
  const t = raw.trim();
  if (t === "") return { error: "Enter a number." };
  const n = Number(t);
  if (!Number.isFinite(n)) return { error: "Enter a valid number." };
  return { n };
}

function readWholeMonths(raw: string, label: string): { n: number } | { error: string } {
  const r = readNumber(raw);
  if ("error" in r) return r;
  if (!Number.isInteger(r.n)) return { error: `${label} must be a whole number of months.` };
  if (r.n < 0) return { error: `${label} can't be negative.` };
  return r;
}

export function parseLease(input: LeaseInput): ParseResult {
  const errors: LeaseErrors = {};

  const rent = readNumber(input.rent);
  if ("error" in rent) errors.rent = rent.error;
  else if (rent.n < 0) errors.rent = "Rent can't be negative.";

  const term = readWholeMonths(input.term, "Term");
  if ("error" in term) errors.term = term.error;
  else if (term.n < 1) errors.term = "Term must be at least 1 month.";

  const free = readWholeMonths(input.free, "Free months");
  if ("error" in free) errors.free = free.error;

  const hasN = (r: { n: number } | { error: string }): r is { n: number } => "n" in r;
  if (!errors.free && !errors.term && hasN(free) && hasN(term) && free.n > term.n) {
    errors.free = "Free months can't exceed the term.";
  }

  if (Object.keys(errors).length > 0 || !hasN(rent) || !hasN(term) || !hasN(free)) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    value: { rent: rent.n, freeMonths: free.n, termMonths: term.n },
  };
}

export function computeLease(v: LeaseValue): LeaseResult {
  const paidMonths = v.termMonths - v.freeMonths;
  const total = v.rent * paidMonths;
  const monthly: number[] = [];
  for (let m = 1; m <= v.termMonths; m++) monthly.push(m <= v.freeMonths ? 0 : v.rent);
  return { total, effectiveMonthly: total / v.termMonths, monthly };
}

export type Leader = "a" | "b" | "tie";

export interface Comparison {
  a: LeaseResult;
  b: LeaseResult;
  /** Unrounded b.total - a.total. Positive means B pays more over the term. */
  difference: number;
  leader: Leader;
}

export function compareLeases(a: LeaseValue, b: LeaseValue): Comparison {
  const ra = computeLease(a);
  const rb = computeLease(b);
  const difference = rb.total - ra.total;
  // Amounts are compared to the cent; floating-point dust below half a cent is a tie.
  const EPS = 0.005;
  const leader: Leader = Math.abs(difference) < EPS ? "tie" : difference > 0 ? "b" : "a";
  return { a: ra, b: rb, difference, leader };
}

/** "Illustrative" extra week of vacancy at a given monthly rent, 7/30 of a month. */
export function oneWeekOfRent(monthlyRent: number): number {
  return (monthlyRent * 7) / 30;
}

const whole = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const cents = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Whole dollars when the amount is whole, cents otherwise. */
export function formatMoney(v: number): string {
  return Number.isInteger(v) ? whole.format(v) : cents.format(v);
}

/** Always two decimals ($1,666.67). */
export function formatCents(v: number): string {
  return cents.format(v);
}
