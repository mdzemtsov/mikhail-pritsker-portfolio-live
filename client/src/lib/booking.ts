// Booking slots: weekdays only, Eastern Time. The time is a request — every
// booking is confirmed by email before it is held in the calendar.

export const SLOT_TIMES = ["09:30", "11:00", "13:30", "15:00", "16:30"] as const;
export const LEAD_DAYS = 2;
export const DAYS_AHEAD = 21;

export interface DaySlot {
  /** ISO date, YYYY-MM-DD (Eastern Time). */
  date: string;
  weekday: string;
  dayNum: string;
  month: string;
  times: string[];
  soldOut?: boolean;
}

function etNow(now: Date): { y: number; m: number; d: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  return { y: get("year"), m: get("month"), d: get("day") };
}

/** Deterministic "already booked" pattern so the UI looks real without a calendar backend. */
function pseudoBooked(date: string, time: string): boolean {
  let h = 0;
  const s = date + time;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000;
  return h % 5 === 0;
}

export function buildDays(now: Date = new Date(), max = 10): DaySlot[] {
  const start = etNow(now);
  const cursor = new Date(Date.UTC(start.y, start.m - 1, start.d));
  const out: DaySlot[] = [];
  const weekdayFmt = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" });
  const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
  for (let i = 1; i <= DAYS_AHEAD && out.length < max; i++) {
    const d = new Date(cursor.getTime() + i * 86400000);
    const dow = d.getUTCDay();
    if (i < LEAD_DAYS || dow === 0 || dow === 6) continue;
    const date = d.toISOString().slice(0, 10);
    const times = SLOT_TIMES.filter((t) => !pseudoBooked(date, t));
    if (times.length === 0) continue;
    out.push({
      date,
      weekday: weekdayFmt.format(d),
      dayNum: String(d.getUTCDate()).padStart(2, "0"),
      month: monthFmt.format(d),
      times: [...times],
    });
  }
  return out;
}

export function formatSlot(date: string, time: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  const s = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(d);
  return `${s} · ${time} ET`;
}
