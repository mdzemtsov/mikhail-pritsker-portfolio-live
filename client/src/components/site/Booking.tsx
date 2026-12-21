import { useEffect, useState } from "react";
import { themeImage, useTheme } from "@/lib/theme";
import { SESSIONS, TOPICS, type SessionId } from "@shared/sessions";
import { buildDays, formatSlot } from "@/lib/booking";

type Pay = "card" | "invoice";
type Status = "idle" | "sending" | "sent" | "manual" | "card_unavailable" | "error";

const STEP_LABELS = ["Session", "Topic", "Time", "Details"];

function Stepper({ step }: { step: number }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Booking steps">
      {STEP_LABELS.map((l, i) => (
        <li key={l} className="flex items-center gap-2">
          <span
            className={`flex h-7 items-center gap-2 rounded-full px-3 text-[0.78rem] font-semibold tracking-wide transition-all ${
              i === step
                ? "bg-golddeep text-goldink"
                : i < step
                  ? "bg-gold/15 text-goldsoft"
                  : "bg-cream/5 text-cream/60"
            }`}
            aria-current={i === step ? "step" : undefined}
          >
            <span className="tnum">{String(i + 1).padStart(2, "0")}</span>
            <span className={i === step ? "" : "hidden sm:inline"}>{l}</span>
          </span>
          {i < STEP_LABELS.length - 1 && <span className="h-px w-3 bg-cream/15 sm:w-5" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

export default function Booking({ initialSession, initialTopic }: { initialSession?: SessionId; initialTopic?: string }) {
  const theme = useTheme();
  const [step, setStep] = useState(0);
  const [sessionId, setSessionId] = useState<SessionId | null>(initialSession ?? null);
  const [topic, setTopic] = useState<string | null>(initialTopic ?? null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [note, setNote] = useState("");
  const [pay, setPay] = useState<Pay>("card");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const session = SESSIONS.find((s) => s.id === sessionId) ?? null;
  const topicObj = TOPICS.find((t) => t.id === topic) ?? null;
  // Computed after mount so the prerendered HTML and the first client render match.
  const [days, setDays] = useState<ReturnType<typeof buildDays>>([]);
  useEffect(() => setDays(buildDays(new Date(), 10)), [step]);
  const slot = date && time ? formatSlot(date, time) : null;

  const canNext = [Boolean(session), Boolean(topic), Boolean(slot), name.trim() && /\S+@\S+\.\S+/.test(email)];

  function go(next: number) {
    setError("");
    setStatus("idle");
    setStep(next);
    const el = document.getElementById("book-top");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submit() {
    if (!session || !slot) return;
    setStatus("sending");
    setError("");
    const payload = {
      sessionId: session.id,
      topic: topicObj?.title ?? "",
      slot,
      name,
      email,
      company,
      note,
    };
    try {
      const r = await fetch(pay === "card" ? "/api/checkout" : "/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await r.json().catch(() => ({}))) as { url?: string; sent?: boolean; mailto?: string; error?: string };
      if (pay === "card") {
        if (r.ok && data.url) {
          window.location.href = data.url;
          return;
        }
        if (data.error === "card_not_configured") {
          setStatus("card_unavailable");
          setPay("invoice");
          return;
        }
        setStatus("error");
        setError("Card payment could not start. Please try the invoice option or email me directly.");
        return;
      }
      if (r.ok && data.sent) {
        setStatus("sent");
      } else if (r.ok && data.mailto) {
        setStatus("manual");
        window.location.href = data.mailto;
      } else {
        setStatus("error");
        setError("Something went wrong. Please email me directly at mdpritsker@gmail.com.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please email me directly at mdpritsker@gmail.com.");
    }
  }

  if (status === "sent") {
    return (
      <div className="glass rounded-3xl p-8 text-center md:p-14" role="status">
        <p className="eyebrow justify-center">Request received</p>
        <h3 className="mt-4 text-[2.2rem] md:text-[3rem]">
          Thank you, <span className="display-italic">{name.split(" ")[0] || "Mikhail"}</span>.
        </h3>
        <p className="mx-auto mt-4 max-w-[46ch] text-cream/80">
          I’ll confirm {slot} by email within one business day and send the invoice. Once the invoice is paid, the
          time is held and you’ll receive a short brief to fill in before we meet.
        </p>
        <a href="/" className="btn btn-outline mt-8">
          Back to the site
        </a>
      </div>
    );
  }

  return (
    <div id="book-top" className="grid gap-8 lg:grid-cols-[0.85fr_1.4fr]">
      {/* Summary */}
      <aside className="glass relative order-2 overflow-hidden rounded-3xl p-6 md:p-8 lg:order-1">
        {session && (
          <img
            src={themeImage(theme, session.imageLight, session.image)}
            alt=""
            aria-hidden="true"
            className="summary-photo pointer-events-none absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-card/60" />
        <div className="relative">
          <p className="eyebrow">Your booking</p>
          {session ? (
            <>
              <p className="mt-6 font-display text-[0.95rem] italic text-goldsoft">{session.no}</p>
              <h3 className="mt-1 text-[2rem] leading-tight">{session.name}</h3>
              <p className="mt-2 text-cream/70">{session.duration}</p>
              <p className="mt-6 font-display text-[2.6rem] leading-none gold-text">{session.priceLabel}</p>
              <dl className="mt-8 space-y-4 border-t border-rule pt-6 text-[0.95rem]">
                <div>
                  <dt className="text-cream/60">Topic</dt>
                  <dd className="mt-0.5">{topicObj?.title ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-cream/60">Requested time</dt>
                  <dd className="mt-0.5">{slot ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-cream/60">Payment</dt>
                  <dd className="mt-0.5">{pay === "card" ? "Card, on the next step" : "Invoice after confirmation"}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="mt-6 text-cream/70">Choose a format to see what’s included.</p>
          )}
          <ul className="mt-8 space-y-3 border-t border-rule pt-6 text-[0.95rem] text-cream/75">
            <li>Secure payment by card via Stripe, or by invoice</li>
            <li>Zoom link and a short brief by email</li>
            <li>No confidential documents needed before we talk</li>
          </ul>
        </div>
      </aside>

      {/* Steps */}
      <div className="glass order-1 rounded-3xl p-6 md:p-10 lg:order-2">
        <Stepper step={step} />

        {step === 0 && (
          <div className="mt-8">
            <h3 className="text-[2rem] md:text-[2.6rem]">What kind of conversation?</h3>
            <div className="mt-6 grid gap-4">
              {SESSIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSessionId(s.id)}
                  aria-pressed={sessionId === s.id}
                  className={`group flex items-start justify-between gap-6 rounded-2xl border p-5 text-left transition-all ${
                    sessionId === s.id
                      ? "border-gold bg-gold/10"
                      : "border-rule bg-cream/[0.02] hover:border-gold/50"
                  }`}
                >
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display italic text-goldsoft">{s.no}</span>
                      <span className="whitespace-nowrap text-[1.15rem] font-semibold">{s.name}</span>
                      {s.featured && (
                        <span className="rounded-full bg-golddeep px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-goldink">
                          Most requested
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-cream/65">{s.tagline}</span>
                    <span className="mt-1 block text-[0.9rem] text-cream/45">{s.duration}</span>
                  </span>
                  <span className="shrink-0 font-display text-[1.5rem]">{s.priceLabel}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="mt-8">
            <h3 className="text-[2rem] md:text-[2.6rem]">What would you like to work on?</h3>
            <p className="mt-2 text-cream/65">Pick the closest topic. We can change it later.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="chip"
                  aria-pressed={topic === t.id}
                  onClick={() => setTopic(t.id)}
                >
                  {t.title}
                </button>
              ))}
              <button type="button" className="chip" aria-pressed={topic === "other"} onClick={() => setTopic("other")}>
                Something else
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-8">
            <h3 className="text-[2rem] md:text-[2.6rem]">When works for you?</h3>
            <p className="mt-2 text-cream/65">Times are Eastern. Every slot is confirmed by email.</p>
            <div className="mt-6 -mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2" role="list">
              {days.map((d) => (
                <button
                  key={d.date}
                  type="button"
                  role="listitem"
                  aria-pressed={date === d.date}
                  onClick={() => {
                    setDate(d.date);
                    setTime(d.times[0] ?? null);
                  }}
                  className={`flex w-[5.2rem] shrink-0 snap-start flex-col items-center rounded-2xl border py-3 transition-all ${
                    date === d.date ? "border-golddeep bg-golddeep text-goldink" : "border-rule bg-cream/[0.02] hover:border-gold/50"
                  }`}
                >
                  <span className="text-[0.75rem] font-semibold uppercase tracking-wider">{d.weekday}</span>
                  <span className="font-display text-[1.9rem] leading-tight tnum">{d.dayNum}</span>
                  <span className="text-[0.75rem]">{d.month}</span>
                </button>
              ))}
            </div>
            {date && (
              <div className="mt-6 flex flex-wrap gap-3">
                {(days.find((d) => d.date === date)?.times ?? []).map((t) => (
                  <button key={t} type="button" className="chip tnum" aria-pressed={time === t} onClick={() => setTime(t)}>
                    {t} ET
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <form
            className="mt-8"
            onSubmit={(e) => {
              e.preventDefault();
              if (canNext[3] && status !== "sending") submit();
            }}
          >
            <h3 className="text-[2rem] md:text-[2.6rem]">Where should I send the details?</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[0.9rem] text-cream/70">Full name *</span>
                <input className="field" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[0.9rem] text-cream/70">Email *</span>
                <input
                  className="field"
                  required
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[0.9rem] text-cream/70">Company (optional)</span>
                <input
                  className="field"
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[0.9rem] text-cream/70">
                  The decision in one or two sentences (optional, no confidential details)
                </span>
                <textarea
                  className="field min-h-[6.5rem] resize-y"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
            </div>

            <fieldset className="mt-8">
              <legend className="mb-3 text-[0.9rem] text-cream/70">Payment</legend>
              <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Payment method">
                {(
                  [
                    { id: "card", title: "Pay by card", text: "Secure Stripe checkout. The time is held right away." },
                    { id: "invoice", title: "Pay by invoice", text: "I confirm the time, then send an invoice." },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    role="radio"
                    aria-checked={pay === p.id}
                    onClick={() => setPay(p.id)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      pay === p.id ? "border-gold bg-gold/10" : "border-rule bg-cream/[0.02] hover:border-gold/50"
                    }`}
                  >
                    <span className="font-semibold">{p.title}</span>
                    <span className="mt-1 block text-[0.9rem] text-cream/60">{p.text}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            {status === "card_unavailable" && (
              <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-[0.95rem] text-goldsoft" role="status">
                Card payment is being switched on for this site. Your booking will continue with an invoice — nothing is charged.
              </p>
            )}
            {status === "manual" && (
              <p className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-[0.95rem] text-goldsoft" role="status">
                Your email app should have opened with the booking ready to send. If it didn’t, write to mdpritsker@gmail.com.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 rounded-xl border border-vermilion/50 bg-vermilion/10 px-4 py-3 text-[0.95rem]" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto" disabled={!canNext[3] || status === "sending"}>
              {status === "sending"
                ? "One moment…"
                : pay === "card"
                  ? `Pay ${session?.priceLabel} by card`
                  : `Request invoice · ${session?.priceLabel}`}
            </button>
            <p className="mt-4 text-[0.85rem] text-cream/45">
              {session?.priceLabel} for {session?.name} ({session?.duration}). By booking you agree that the session
              can be rescheduled once with 48 hours’ notice.
            </p>
          </form>
        )}

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-rule pt-6">
          <button
            type="button"
            className="text-cream/70 transition-colors hover:text-goldsoft disabled:opacity-30"
            onClick={() => go(step - 1)}
            disabled={step === 0}
          >
            ← Back
          </button>
          {step < 3 && (
            <button type="button" className="btn btn-primary btn-small" onClick={() => go(step + 1)} disabled={!canNext[step]}>
              Continue
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
