// POST /api/checkout — creates a Stripe Checkout session for a booked session.
// The amount comes from shared/sessions.ts, never from the browser.
// Requires STRIPE_SECRET_KEY in the Vercel project (production environment).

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

const SITE_URL = process.env.SITE_URL || "https://mdpritsker.com";

function clean(v: unknown, max = 600): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(503).json({ error: "card_not_configured" });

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
  const topic = clean(body.topic, 120);
  const slot = clean(body.slot, 120);
  const note = clean(body.note, 600);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "bad_email" });
  if (!slot) return res.status(400).json({ error: "missing_slot" });

  const params = new URLSearchParams();
  params.append("mode", "payment");
  params.append("customer_email", email);
  params.append("success_url", `${SITE_URL}/sessions/thanks?paid=1&s={CHECKOUT_SESSION_ID}`);
  params.append("cancel_url", `${SITE_URL}/sessions?cancelled=1#book`);
  params.append("metadata[session_id]", session.id);
  params.append("metadata[slot]", slot);
  params.append("metadata[topic]", topic);
  params.append("payment_intent_data[metadata][session_id]", session.id);
  params.append("payment_intent_data[metadata][slot]", slot);
  params.append("line_items[0][quantity]", "1");
  params.append("line_items[0][price_data][currency]", "usd");
  params.append("line_items[0][price_data][unit_amount]", String(session.price));
  params.append("line_items[0][price_data][product_data][name]", `${session.name} — ${session.duration}`);
  params.append(
    "line_items[0][price_data][product_data][description]",
    [topic && `Topic: ${topic}`, slot && `Requested: ${slot}`, note && `Note: ${note}`].filter(Boolean).join(" · ").slice(0, 500),
  );

  try {
    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });
    const data = (await r.json()) as { url?: string; error?: { message?: string } };
    if (!r.ok || !data.url) {
      console.error("stripe_error", data.error?.message);
      return res.status(502).json({ error: "stripe_error" });
    }
    return res.status(200).json({ url: data.url });
  } catch (e) {
    console.error("stripe_fetch_failed", e);
    return res.status(502).json({ error: "stripe_unreachable" });
  }
}
