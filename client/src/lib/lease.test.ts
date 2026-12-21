import { describe, expect, it } from "vitest";
import {
  DEFAULT_A,
  DEFAULT_B,
  compareLeases,
  computeLease,
  formatCents,
  formatMoney,
  oneWeekOfRent,
  parseLease,
  type LeaseValue,
} from "./lease";

const L = (rent: number, free: number, term: number): LeaseValue => ({ rent, freeMonths: free, termMonths: term });
const ok = (r: ReturnType<typeof parseLease>): LeaseValue => {
  if (!r.ok) throw new Error("expected valid lease, got " + JSON.stringify(r.errors));
  return r.value;
};

describe("default comparison ($2,000 with 2 free vs $1,700 with none)", () => {
  const d = compareLeases(ok(parseLease(DEFAULT_A)), ok(parseLease(DEFAULT_B)));
  it("totals", () => {
    expect(d.a.total).toBe(20000);
    expect(d.b.total).toBe(20400);
  });
  it("effective monthly rent", () => {
    expect(formatCents(d.a.effectiveMonthly)).toBe("$1,666.67");
    expect(formatCents(d.b.effectiveMonthly)).toBe("$1,700.00");
  });
  it("B leads by $400 over the term", () => {
    expect(d.leader).toBe("b");
    expect(d.difference).toBeCloseTo(400, 10);
    expect(formatCents(Math.abs(d.difference))).toBe("$400.00");
  });
  it("totals display without cents, effective rent with cents", () => {
    expect(formatMoney(d.a.total)).toBe("$20,000");
    expect(formatMoney(d.b.total)).toBe("$20,400");
  });
});

describe("edge cases", () => {
  it("tie", () => {
    const t = compareLeases(L(1700, 0, 12), L(1700, 0, 12));
    expect(t.leader).toBe("tie");
    expect(t.difference).toBe(0);
    expect(formatCents(Math.abs(t.difference))).toBe("$0.00");
  });

  it("equal effective rent is a tie even with different terms", () => {
    const t = compareLeases(L(2000, 1, 12), L(1833.3333333333333, 0, 12));
    expect(t.leader).toBe("tie");
  });

  it("zero concessions on both sides", () => {
    const a = computeLease(L(1500, 0, 12));
    expect(a.total).toBe(18000);
    expect(a.effectiveMonthly).toBe(1500);
    expect(a.monthly).toHaveLength(12);
    expect(a.monthly.every((m) => m === 1500)).toBe(true);
  });

  it("full concession (free months equal the term) gives $0 and $0.00", () => {
    const a = computeLease(L(2000, 12, 12));
    expect(a.total).toBe(0);
    expect(a.effectiveMonthly).toBe(0);
    expect(a.monthly.every((m) => m === 0)).toBe(true);
    expect(formatCents(a.effectiveMonthly)).toBe("$0.00");
  });

  it("free months come first in the schedule", () => {
    const a = computeLease(L(2000, 2, 12));
    expect(a.monthly.slice(0, 2)).toEqual([0, 0]);
    expect(a.monthly[2]).toBe(2000);
    expect(a.monthly).toHaveLength(12);
  });

  it("differences use unrounded totals", () => {
    const d = compareLeases(L(833.33, 0, 12), L(10000, 0, 1));
    expect(d.a.total).toBeCloseTo(9999.96, 6);
    expect(d.difference).toBeCloseTo(0.04, 6);
    expect(formatCents(Math.abs(d.difference))).toBe("$0.04");
    expect(formatMoney(d.a.total)).toBe("$9,999.96");
  });

  it("a lease can bring less than the other", () => {
    const d = compareLeases(L(1700, 0, 12), L(2000, 2, 12));
    expect(d.leader).toBe("a");
    expect(formatCents(Math.abs(d.difference))).toBe("$400.00");
  });

  it("a week of vacancy at $1,700 is about $397", () => {
    expect(oneWeekOfRent(1700)).toBeCloseTo(396.6667, 3);
    expect(Math.round(oneWeekOfRent(1700))).toBe(397);
  });
});

describe("validation", () => {
  const bad = (input: { rent: string; free: string; term: string }, field: "rent" | "free" | "term") => {
    const r = parseLease(input);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors[field]).toBeTruthy();
  };

  it("rejects empty entries", () => {
    bad({ rent: "", free: "0", term: "12" }, "rent");
    bad({ rent: "2000", free: "", term: "12" }, "free");
    bad({ rent: "2000", free: "0", term: "" }, "term");
    bad({ rent: "   ", free: "0", term: "12" }, "rent");
  });
  it("rejects non-numeric and non-finite entries", () => {
    bad({ rent: "abc", free: "0", term: "12" }, "rent");
    bad({ rent: "Infinity", free: "0", term: "12" }, "rent");
    bad({ rent: "1e999", free: "0", term: "12" }, "rent");
    bad({ rent: "2000", free: "NaN", term: "12" }, "free");
  });
  it("rejects negative entries", () => {
    bad({ rent: "-1", free: "0", term: "12" }, "rent");
    bad({ rent: "2000", free: "-1", term: "12" }, "free");
    bad({ rent: "2000", free: "0", term: "-12" }, "term");
  });
  it("rejects a zero term", () => {
    bad({ rent: "2000", free: "0", term: "0" }, "term");
  });
  it("rejects fractional months", () => {
    bad({ rent: "2000", free: "0", term: "12.5" }, "term");
    bad({ rent: "2000", free: "1.5", term: "12" }, "free");
  });
  it("rejects free months exceeding the term", () => {
    bad({ rent: "2000", free: "13", term: "12" }, "free");
    const r = parseLease({ rent: "2000", free: "12", term: "12" });
    expect(r.ok).toBe(true); // exactly full concession is allowed
  });
  it("accepts zero rent", () => {
    const r = parseLease({ rent: "0", free: "0", term: "12" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(computeLease(r.value).total).toBe(0);
  });
  it("accepts decimals in rent", () => {
    const r = parseLease({ rent: "1999.99", free: "1", term: "12" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(computeLease(r.value).total).toBeCloseTo(1999.99 * 11, 6);
  });
  it("reports every invalid field at once", () => {
    const r = parseLease({ rent: "", free: "-2", term: "0" });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.rent).toBeTruthy();
      expect(r.errors.free).toBeTruthy();
      expect(r.errors.term).toBeTruthy();
    }
  });
});
