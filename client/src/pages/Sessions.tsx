import { useEffect, useState } from "react";
import { SESSIONS, TOPICS, type SessionId } from "@shared/sessions";
import Booking from "@/components/site/Booking";
import { SITE } from "@/lib/site";
import { themeImage, themeSrcSet, useTheme } from "@/lib/theme";

function parseParams(): { session?: SessionId; topic?: string; cancelled?: boolean } {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const s = q.get("session");
  return {
    session: SESSIONS.some((x) => x.id === s) ? (s as SessionId) : undefined,
    topic: TOPICS.some((t) => t.id === q.get("topic")) ? (q.get("topic") ?? undefined) : undefined,
    cancelled: q.get("cancelled") === "1",
  };
}

function Hero() {
  const theme = useTheme();
  return (
    <section className="grain relative isolate overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44" aria-labelledby="sessions-title">
      <img
        src={themeImage(theme, "/images/sales/room-day-900.webp", "/images/sales/room-dusk-900.webp")}
        srcSet={themeSrcSet(theme, "/images/sales/room-day.webp", "/images/sales/room-dusk.webp")}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="kenburns absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="shade-soft absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-ink" />
      <div className="container-site rise max-w-[56rem]">
        <p className="eyebrow">Work with me</p>
        <h1 id="sessions-title" className="mt-7 text-[3.2rem] leading-[0.98] md:text-[5.4rem]">
          Book the <span className="display-italic">conversation.</span>
        </h1>
        <p className="mt-6 max-w-[40rem] text-[1.15rem] text-cream/80 md:text-[1.3rem]">
          Three formats, one goal: you leave with a decision and what to do next. Pay by card or request an invoice —
          your time is confirmed by email.
        </p>
        <a href="#book" className="btn btn-primary mt-10">
          Start booking <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

function Formats() {
  const theme = useTheme();
  return (
    <section className="py-20 md:py-28" aria-labelledby="formats-title">
      <div className="container-site">
        <div className="reveal max-w-[46rem]">
          <p className="eyebrow">The formats</p>
          <h2 id="formats-title" className="mt-6 text-[2.4rem] md:text-[3.4rem]">
            Pick the <span className="display-italic">depth</span> you need.
          </h2>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SESSIONS.map((s, i) => (
            <article
              key={s.id}
              className={`reveal flex flex-col overflow-hidden rounded-3xl border ${
                s.featured ? "border-gold/70" : "border-rule bg-card/50"
              }`}
              style={{ ["--d" as string]: `${i * 90}ms` }}
            >
              <div className="relative isolate h-52 overflow-hidden">
                <img
                  src={themeImage(theme, s.imageLight, s.image).replace(".webp", "-900.webp")}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-10 h-full w-full object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <p className="absolute bottom-5 left-6 font-display text-[0.95rem] italic text-goldsoft">{s.no}</p>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-[2rem]">{s.name}</h3>
                <p className="mt-1 text-cream/60">{s.duration}</p>
                <p className="mt-5 font-display text-[2.6rem] leading-none gold-text">{s.priceLabel}</p>
                <p className="mt-5 text-[1rem] text-cream/80">{s.description}</p>
                <p className="mt-4 text-[0.95rem] text-cream/60">{s.forWhom}</p>
                <ul className="mt-6 space-y-2.5 border-t border-rule pt-6 text-[0.95rem] text-cream/75">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <a href={`#book`} data-select={s.id} className={`btn mt-8 ${s.featured ? "btn-primary" : "btn-outline"}`}>
                  Choose {s.name}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ["Choose and book", "Pick a format, topic and time. Pay by card or request an invoice."],
    ["Confirmation", "Within one business day I confirm the time and send the Zoom link with a short brief."],
    ["The session", "90, 60 or 45 focused minutes on the one decision that matters to you."],
    ["What next", "A written recap with the decision, the open questions and who does what by when."],
  ];
  return (
    <section className="bg-night py-20 md:py-28" aria-labelledby="how-title">
      <div className="container-site">
        <p className="eyebrow reveal">How it works</p>
        <h2 id="how-title" className="reveal mt-6 max-w-[24ch] text-[2.4rem] md:text-[3.4rem]">
          From booking to <span className="display-italic">the decision.</span>
        </h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="reveal bg-night p-7" style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="font-display text-[2.6rem] italic leading-none gold-text">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-[1.4rem]">{t}</h3>
              <p className="mt-2 text-[0.98rem] text-cream/70">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  const qs = [
    ["What if I’m not sure which format fits?", "Start with a Decision Session. If a month of advisory work turns out to be the better fit, the price of the session is credited toward it."],
    ["Do I need to share documents?", "No. Bring the shape of the problem. Anything you do share is covered by a simple confidentiality agreement signed before the first session."],
    ["How do I pay?", "By card through Stripe checkout when you book, or by invoice after I confirm the time. Card payment is processed by Stripe; the site never stores your card details."],
    ["Can we reschedule?", "Yes — once, with at least 48 hours’ notice. After that the session is forfeited, unless something exceptional happens on my side."],
    ["Is this the same as working with FoxRidge?", "No. These are one-on-one advisory and mentoring formats. Acquisitions and capital partnerships with FoxRidge Equity Partners follow a separate process at foxridgeequity.com."],
  ];
  return (
    <section className="py-20 md:py-28" aria-labelledby="faq-title">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-title" className="mt-6 text-[2.4rem] md:text-[3.4rem]">
            Before you <span className="display-italic">book.</span>
          </h2>
          <p className="mt-6 text-cream/70">
            Something else on your mind?{" "}
            <a href={`mailto:${SITE.email}`} className="link-quiet font-semibold">
              Write to me
            </a>
            .
          </p>
        </div>
        <div className="divide-y divide-rule border-y border-rule">
          {qs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 text-[1.15rem] font-semibold">
                {q}
                <span aria-hidden="true" className="font-display text-[1.3rem] text-goldsoft transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[62ch] text-cream/70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Sessions() {
  const [params, setParams] = useState<{ session?: SessionId; topic?: string; cancelled?: boolean }>({});
  useEffect(() => setParams(parseParams()), []);

  // "Choose" buttons on the format cards select the format inside the booking flow.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-select]");
      if (!el) return;
      window.dispatchEvent(new CustomEvent("select-session", { detail: el.dataset.select }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Hero />
      <Formats />
      <HowItWorks />
      <section id="book" className="relative scroll-mt-24 py-20 md:py-28" aria-labelledby="book-title">
        <div className="container-site">
          <div className="reveal mb-12 max-w-[46rem]">
            <p className="eyebrow">Booking</p>
            <h2 id="book-title" className="mt-6 text-[2.4rem] md:text-[3.4rem]">
              Four short steps. <span className="display-italic">Two minutes.</span>
            </h2>
            {params.cancelled && (
              <p className="mt-6 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-[0.95rem] text-goldsoft" role="status">
                Payment was cancelled — nothing was charged and the time was not booked.
              </p>
            )}
          </div>
          <BookingWithSelection initialSession={params.session} initialTopic={params.topic} />
        </div>
      </section>
      <Faq />
    </>
  );
}

function BookingWithSelection({ initialSession, initialTopic }: { initialSession?: SessionId; initialTopic?: string }) {
  const [key, setKey] = useState(0);
  const [session, setSession] = useState<SessionId | undefined>(initialSession);
  const [topic, setTopic] = useState<string | undefined>(initialTopic);
  // URL parameters arrive after the first render; hand them to the booking flow.
  useEffect(() => {
    if (!initialSession && !initialTopic) return;
    setSession(initialSession);
    setTopic(initialTopic);
    setKey((k) => k + 1);
  }, [initialSession, initialTopic]);
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail as SessionId;
      setSession(id);
      setTopic(undefined);
      setKey((k) => k + 1);
    };
    window.addEventListener("select-session", onSelect);
    return () => window.removeEventListener("select-session", onSelect);
  }, []);
  return <Booking key={key} initialSession={session} initialTopic={topic} />;
}
