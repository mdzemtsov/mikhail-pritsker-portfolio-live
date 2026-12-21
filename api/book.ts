// POST /api/book — "pay by invoice" booking request.
// Sends the request to Mikhail by email (Resend) when RESEND_API_KEY is set,
// so an invoice can be issued after the booking is confirmed.
// Without the key it returns a prefilled mailto link the browser can open.

// Vercel runs each file in api/ on its own, so the server-side price catalog is
// inlined here. client/src/lib/api-catalog.test.ts keeps it in sync with shared/sessions.ts.
type Priced = { id: string; name: string; duration: string; price: number; priceLabel: string };
const CATALOG: Record<string, Priced> = {
  decision: { id: "decision", name: "Decision Session", duration: "90 minutes · video call", price: 150000, priceLabel: "$1,500" },
  advisory: { id: "advisory", name: "Advisory Month", duration: "4 sessions over 30 days", price: 600000, priceLabel: "$6,000" },
  mentoring: { id: "mentoring", name: "Mentoring Program", duration: "6 weekly sessions", price: 300000, priceLabel: "$3,000" },
};
const BOOKING_EMAIL = "mdpritsker@gmail.com";
function findSession(id: string): Priced | undefined {
  return Object.hasOwn(CATALOG, id) ? CATALOG[id] : undefined;
}

type Req = { method?: string; body?: unknown };
type Res = {
  status: (code: number) => Res;
  json: (data: unknown) => void;
  setHeader: (k: string, v: string) => void;
};

function clean(v: unknown, max = 600): string {
  return typeof v === "string" ? v.trim().replace(/[\r\n]+/g, " ").slice(0, max) : "";
}

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

  let body: Record<string, unknown> = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body as Record<string, unknown>) || {};
  } catch {
    return res.status(400).json({ error: "bad_json" });
  }

  const session = findSession(clean(body.sessionId, 40));
  if (!session) return res.status(400).json({ error: "unknown_session" });
  const email = clean(body.email, 200);
  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const topic = clean(body.topic, 120);
  const slot = clean(body.slot, 120);
  const note = clean(body.note, 900);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "bad_email" });
  if (!slot) return res.status(400).json({ error: "missing_slot" });
  if (!name) return res.status(400).json({ error: "missing_name" });

  const subject = `Invoice requested: ${session.name} — ${slot}`;
  const text = [
    `Booking request (pay by invoice)`,
    ``,
    `Session: ${session.name} (${session.duration}) — ${session.priceLabel}`,
    `Requested time: ${slot}`,
    `Topic: ${topic || "—"}`,
    ``,
    `Name: ${name}`,
    `Company: ${company || "—"}`,
    `Email: ${email}`,
    ``,
    `Context:`,
    note || "—",
    ``,
    `Reply to confirm the time and send the invoice.`,
  ].join("\n");

  const mailto = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(200).json({ ok: true, sent: false, mailto });

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.BOOKING_FROM || "Mikhail Pritsker <bookings@mdpritsker.com>",
        to: [process.env.BOOKING_EMAIL || BOOKING_EMAIL],
        reply_to: email,
        subject,
        text,
      }),
    });
    if (!r.ok) {
      console.error("resend_error", await r.text());
      return res.status(200).json({ ok: true, sent: false, mailto });
    }
    return res.status(200).json({ ok: true, sent: true });
  } catch (e) {
    console.error("resend_fetch_failed", e);
    return res.status(200).json({ ok: true, sent: false, mailto });
  }
}
