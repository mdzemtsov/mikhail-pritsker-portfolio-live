import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { findVisibleNote, NOTE_AD_SLUG, NOTE_PATH, visibleNotes } from "@/content/field-notes";
import SecondQuestion, { startSecondQuestion } from "@/components/site/SecondQuestion";
import { GuitarPickRink, MemoAnnotated, ParcelSplit, ReportingRow } from "@/components/site/V2Figures";
import { SESSIONS, TOPICS } from "@shared/sessions";
import { themeImage, themeSrcSet, useTheme } from "@/lib/theme";

const STATS = [
  { value: "20+", label: "years in U.S. and international real estate" },
  { value: "FoxRidge", label: "Co-Founder & Managing Partner, Equity Partners" },
  { value: "Booth", label: "MBA, University of Chicago Booth School of Business" },
  { value: "CCIM", label: "Certified Commercial Investment Member" },
];

const CHAPTERS = [
  {
    id: "chapter-foxridge",
    org: "FoxRidge Equity Partners",
    title: "Building the business behind the deal",
    text:
      "At FoxRidge, my partners and I had to decide what would make us pass on a deal before we fell in love with one. I helped build our underwriting process, broker relationships and approach to equity partnerships. We focus on multifamily investments in Texas and South Florida. One of the first things I want to establish with a partner is how we’ll make decisions when the plan changes.",
    graphic: <MemoAnnotated />,
    link: { href: SITE.foxridge, label: "Visit FoxRidge Equity Partners", external: true },
  },
  {
    id: "chapter-tempo",
    org: "Tempo",
    title: "Getting ten managers to speak the same language",
    text:
      "At Tempo, I oversaw a $250M+ multifamily and mixed-use portfolio across 11 states. With about 50 properties, 5,000+ units and more than ten property management firms, the definition of a number mattered. I established common reporting standards with our GP partners and worked with managers on occupancy, expenses and stabilization. The point of the review was to leave with a decision, a name and a date.",
    graphic: <ReportingRow />,
    link: { href: "#q-01", label: "Try the ad-budget question", external: false },
  },
  {
    id: "chapter-land",
    org: "City Asset Management",
    title: "The land was already ours. Should we invest in it again?",
    text:
      "I worked on a land portfolio of more than 15,000 hectares and structured joint ventures with homebuilders. A sale and a partnership can look equally attractive on paper. They leave the owner with very different responsibilities. I wanted to know how much control we would keep, what additional capital we might need and how long we could afford to wait.",
    graphic: <ParcelSplit />,
    link: { href: "#q-02", label: "Try the landowner question", external: false },
  },
] as const;

function Section({
  id,
  children,
  className = "",
  ...rest
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  "aria-labelledby"?: string;
}) {
  return (
    <section id={id} className={`relative py-20 md:py-32 ${className}`} {...rest}>
      <div className="container-site">{children}</div>
    </section>
  );
}

function Stats({ className = "" }: { className?: string }) {
  return (
    <dl className={`rise grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 ${className}`} style={{ ["--d" as string]: "320ms" }}>
      {STATS.map((s) => (
        <div key={s.value} className="border-l border-rule pl-4">
          <dt className="sr-only">{s.label}</dt>
          <dd className="font-display text-[1.5rem] leading-none text-goldsoft md:text-[1.7rem]">{s.value}</dd>
          <dd className="mt-2 text-[0.8rem] leading-snug text-cream/70">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function Portrait() {
  return (
    <figure
      className="rise relative mx-auto w-[68%] max-w-[17.5rem] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mx-0 lg:w-full lg:max-w-[25rem] lg:self-end"
      style={{ ["--d" as string]: "160ms" }}
    >
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.6rem] bg-gold/20 blur-2xl md:-inset-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2.5 rounded-[2.35rem] border border-gold/40 md:-inset-3"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-gold/50 bg-gradient-to-b from-night via-ink to-ink shadow-[0_40px_80px_-40px_var(--card-shadow)]">
        <div className="relative aspect-[4/5]">
          <img
            src="/images/mikhail-pritsker-portrait-cut-760.webp"
            srcSet="/images/mikhail-pritsker-portrait-cut-600.webp 600w, /images/mikhail-pritsker-portrait-cut-760.webp 760w, /images/mikhail-pritsker-portrait-cut.webp 1520w"
            sizes="(min-width: 1024px) 25rem, 68vw"
            width={760}
            height={950}
            alt="Mikhail Pritsker, founder and managing partner, in a navy suit."
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full origin-top scale-[1.1] object-cover object-top"
          />
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-cream/60 lg:text-right">
        Mikhail Pritsker · Founder & Managing Partner
      </figcaption>
    </figure>
  );
}

function Hero() {
  const theme = useTheme();
  return (
    <section aria-labelledby="hero-title" className="grain relative isolate overflow-hidden pb-16 pt-28 md:pb-20 lg:pb-12 lg:pt-28">
      <img
        src={themeImage(theme, "/images/sales/hero-day.webp", "/images/sales/hero-night.webp")}
        srcSet={themeSrcSet(theme, "/images/sales/hero-day.webp", "/images/sales/hero-night.webp")}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="kenburns absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      <div aria-hidden="true" className="shade-hero absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-ink" />

      <div className="container-site grid gap-y-9 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1.08fr_0.92fr] lg:grid-rows-[auto_auto_1fr] lg:items-end lg:gap-x-14 lg:gap-y-5">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="eyebrow rise">Strategic counsel · South Florida</p>
          <h1 id="hero-title" className="rise mt-6 text-[3.1rem] leading-[0.98] tracking-[-0.03em] sm:text-[4.4rem] md:text-[5rem] lg:text-[5.1rem]" style={{ ["--d" as string]: "80ms" }}>
            Your next big decision
            <br className="hidden sm:block" /> deserves a <span className="display-italic">second mind.</span>
          </h1>
        </div>

        <Portrait />

        <div className="lg:col-start-1 lg:row-start-2">
          <p className="rise max-w-[40rem] text-[1.1rem] text-cream/80 md:text-[1.15rem]" style={{ ["--d" as string]: "220ms" }}>
            I’m Mikhail Pritsker. For two decades I’ve bought, built and run real estate — now I sit down with
            owners, teams and the people stepping up into the job, and we work through the decision together.
          </p>
          <div className="rise mt-7 flex flex-wrap items-center gap-4" style={{ ["--d" as string]: "280ms" }}>
            <a href="/sessions#book" className="btn btn-primary text-[1.05rem]">
              Book a session <span aria-hidden="true">→</span>
            </a>
            <a href="#topics" className="btn btn-outline">
              Explore the topics
            </a>
          </div>
        </div>

        <Stats className="lg:col-start-1 lg:row-start-3 lg:self-end lg:pb-2" />
      </div>
    </section>
  );
}

function Ticker() {
  const items = [...TOPICS.map((t) => t.title), "FoxRidge Equity Partners", "Decisions that hold up"];
  return (
    <div className="relative overflow-hidden border-y border-rule bg-deep py-5" aria-hidden="true">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-14">
            {items.map((t) => (
              <span key={t + k} className="flex items-center gap-14 whitespace-nowrap font-display text-[1.5rem] italic text-cream/80">
                {t}
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Value() {
  const rows = [
    {
      no: "I",
      title: "I’ve sat in your chair.",
      text: "Founder, operator and investor. I’ve built underwriting, managed portfolios across eleven states and negotiated with partners when the plan changed. I know which questions hurt.",
    },
    {
      no: "II",
      title: "We leave with a decision.",
      text: "No seminars and no slides. We take one real question, test the assumptions, weigh the trade-offs and write down what happens next, with names and dates.",
    },
    {
      no: "III",
      title: "Nothing confidential is needed.",
      text: "Bring the shape of the problem, not your documents. Anything you do share is treated as confidential — a simple written agreement covers every session.",
    },
  ];
  return (
    <Section aria-labelledby="value-title">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="reveal">
          <p className="eyebrow">Why people call me</p>
          <h2 id="value-title" className="mt-6 text-[2.6rem] md:text-[3.8rem]">
            A working session, <span className="display-italic">not a lecture.</span>
          </h2>
          <p className="mt-6 max-w-[38ch] text-cream/70">
            Every format starts with the same question: what are you trying to decide, and what makes it hard?
          </p>
        </div>
        <ol className="space-y-10">
          {rows.map((r, i) => (
            <li key={r.no} className="reveal grid grid-cols-[3rem_1fr] gap-5 border-t border-rule pt-8" style={{ ["--d" as string]: `${i * 90}ms` }}>
              <span className="font-display text-[2.4rem] italic leading-none gold-text">{r.no}</span>
              <div>
                <h3 className="text-[1.7rem] md:text-[2rem]">{r.title}</h3>
                <p className="mt-3 max-w-[58ch] text-cream/70">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function Topics() {
  const theme = useTheme();
  return (
    <Section id="topics" className="bg-night" aria-labelledby="topics-title">
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">What we work on</p>
          <h2 id="topics-title" className="mt-6 text-[2.6rem] md:text-[3.8rem]">
            Six places where <span className="display-italic">good decisions compound.</span>
          </h2>
        </div>
        <a href="/sessions#book" className="link-quiet font-semibold">
          Bring your own question <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOPICS.map((t, i) => (
          <a
            key={t.id}
            href={`/sessions?topic=${t.id}#book`}
            className="card-lift group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl border border-rule p-7"
            style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}
          >
            <img
              src={themeImage(theme, t.imageLight, t.image).replace(".webp", "-900.webp")}
              srcSet={`${themeImage(theme, t.imageLight, t.image).replace(".webp", "-900.webp")} 900w, ${themeImage(theme, t.imageLight, t.image)} 1824w`}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="topic-shade absolute inset-0 -z-10" />
            <span className="font-display text-[0.95rem] italic text-goldsoft">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 text-[1.9rem] leading-tight">{t.title}</h3>
            <p className="mt-3 max-w-[36ch] text-[0.98rem] leading-relaxed text-cream/75">{t.text}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-goldsoft">
              Book this topic
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}

function Sessions() {
  return (
    <Section id="sessions" aria-labelledby="sessions-title">
      <div className="reveal">
        <p className="eyebrow">Work with me</p>
        <h2 id="sessions-title" className="mt-6 max-w-[22ch] text-[2.6rem] md:text-[3.8rem]">
          Three ways to <span className="display-italic">work together.</span>
        </h2>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {SESSIONS.map((s, i) => (
          <article
            key={s.id}
            className={`reveal relative flex flex-col overflow-hidden rounded-3xl border p-8 ${
              s.featured ? "border-gold/70 bg-gradient-to-b from-gold/10 to-transparent" : "border-rule bg-card/60"
            }`}
            style={{ ["--d" as string]: `${i * 90}ms` }}
          >
            <p className="font-display text-[0.95rem] italic text-goldsoft">{s.no}</p>
            <h3 className="mt-2 text-[2rem]">{s.name}</h3>
            <p className="mt-1 text-cream/60">{s.duration}</p>
            <p className="mt-6 font-display text-[2.8rem] leading-none gold-text">{s.priceLabel}</p>
            <p className="mt-5 text-[1rem] text-cream/75">{s.tagline}</p>
            <ul className="mt-6 space-y-2.5 border-t border-rule pt-6 text-[0.95rem] text-cream/75">
              {s.includes.slice(0, 3).map((inc) => (
                <li key={inc} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {inc}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <a href={`/sessions?session=${s.id}#book`} className={`btn w-full ${s.featured ? "btn-primary" : "btn-outline"}`}>
                Book {s.name}
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 text-[0.95rem] text-cream/65">
        Pay by card through Stripe, or request an invoice after your time is confirmed. Teams and retainers:{" "}
        <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Team session")}`} className="link-quiet">
          write to me
        </a>
        .
      </p>
    </Section>
  );
}

function Think() {
  return (
    <Section id="think" className="bg-night" aria-labelledby="think-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow">How I think</p>
          <h2 id="think-title" className="mt-6 text-[2.6rem] md:text-[3.6rem]">
            The obvious question <span className="display-italic">is rarely the useful one.</span>
          </h2>
          <p className="mt-6 max-w-[42ch] text-cream/70">
            Try one of three small decisions on this page. Each one is the kind of question that comes up in a real
            session — and the second question behind it is the one that matters.
          </p>
          <button type="button" className="btn btn-outline mt-8" onClick={startSecondQuestion}>
            Try a decision
          </button>
        </div>
        <div className="reveal" style={{ ["--d" as string]: "120ms" }}>
          <SecondQuestion />
        </div>
      </div>
    </Section>
  );
}

function Work() {
  return (
    <Section id="work" aria-labelledby="work-title">
      <span id="experience" aria-hidden="true" className="block h-0" />
      <div className="reveal">
        <p className="eyebrow">Where I’ve worked</p>
        <h2 id="work-title" className="mt-6 text-[2.6rem] md:text-[3.8rem]">
          Three chapters from <span className="display-italic">the inside of the business.</span>
        </h2>
      </div>
      <div className="mt-10">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.id}
            id={c.id}
            className="grid items-center gap-10 border-t border-rule py-16 md:py-20 lg:grid-cols-2 lg:gap-16"
          >
            <div className={`reveal ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-goldsoft">{c.org}</p>
              <h3 className="mt-3 text-[2rem] leading-tight md:text-[2.8rem]">{c.title}</h3>
              <p className="mt-6 max-w-[60ch] text-[1.08rem] leading-relaxed text-cream/75">{c.text}</p>
              <a
                href={c.link.href}
                className="link-quiet mt-6 inline-block font-semibold"
                {...(c.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {c.link.label}
                {c.link.external && <span className="sr-only"> (opens in a new tab)</span>}{" "}
                <span aria-hidden="true">{c.link.external ? "↗" : "→"}</span>
              </a>
            </div>
            <div className="figure-panel reveal p-5 md:p-8" style={{ ["--d" as string]: "120ms" }}>
              {c.graphic}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Notes() {
  const note = findVisibleNote(NOTE_AD_SLUG);
  const drafts = visibleNotes().filter((n) => n.slug !== NOTE_AD_SLUG && n.status === "draft");
  if (!note) return null;
  return (
    <Section id="notes" className="bg-night" aria-labelledby="notes-title">
      <span id="field-notes" aria-hidden="true" className="block h-0" />
      <article className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="reveal">
          <p className="eyebrow">{note.series}</p>
          <h2 id="notes-title" className="mt-6 text-[2.4rem] md:text-[3.4rem]">
            {note.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-[1.15rem] text-cream/70">{note.subtitle}</p>
          <div className="note-body mt-8 max-w-[62ch] text-cream/85">
            {note.body.slice(0, 3).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href={NOTE_PATH(note.slug)} className="btn btn-outline btn-small">
              Read the note
            </a>
            <span className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-cream/45">Illustrative example</span>
          </div>
        </div>
        <a
          href={NOTE_PATH(note.slug)}
          className="card-lift reveal group relative isolate block min-h-[30rem] overflow-hidden rounded-3xl border border-rule"
          style={{ ["--d" as string]: "120ms" }}
        >
          <img
            src="/images/editorial/note-detail-800.webp"
            srcSet="/images/editorial/note-detail-800.webp 800w, /images/editorial/note-detail.webp 1600w"
            sizes="(min-width: 1024px) 45vw, 100vw"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7">
            <p className="font-display text-[0.95rem] italic text-goldsoft">Field note</p>
            <p className="mt-1 text-[1.35rem] font-semibold">A $3,000 ad budget, put to work.</p>
            <p className="mt-4 text-[0.9rem] font-semibold text-goldsoft">
              Read the note <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </p>
          </div>
        </a>
      </article>
      {drafts.length > 0 && (
        <div className="mt-16 border-t border-rule pt-6">
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-cream/45">
            Private drafts · visible only in this prototype
          </p>
          <ul className="mt-3 space-y-1 text-[0.95rem] text-cream/60">
            {drafts.map((d) => (
              <li key={d.slug}>
                {d.series} — “{d.title}”
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

function About() {
  const theme = useTheme();
  return (
    <Section id="about" aria-labelledby="about-title">
      <span id="competencies" aria-hidden="true" className="block h-0" />
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="reveal relative">
          <div aria-hidden="true" className="only-dark absolute inset-x-6 bottom-0 top-10 rounded-[999px] bg-gradient-to-b from-gold/25 via-deep to-transparent blur-2xl" />
          <img
            src={themeImage(theme, "/images/mikhail-pritsker-portrait-760.webp", "/images/mikhail-pritsker-portrait-dark-760.webp")}
            srcSet={
              theme === "light"
                ? "/images/mikhail-pritsker-portrait-760.webp 760w, /images/mikhail-pritsker-portrait.webp 1520w"
                : "/images/mikhail-pritsker-portrait-dark-760.webp 760w, /images/mikhail-pritsker-portrait-dark.webp 1520w"
            }
            sizes="(min-width: 1024px) 36vw, 80vw"
            width={760}
            height={950}
            alt="Mikhail Pritsker in a navy suit and white shirt."
            loading="lazy"
            decoding="async"
            className="relative block h-auto w-full rounded-3xl"
          />
          <p className="mt-4 text-[0.9rem] text-cream/50">Mikhail Pritsker · South Florida</p>
        </div>
        <div className="reveal" style={{ ["--d" as string]: "120ms" }}>
          <p className="eyebrow">About · Chicago Booth MBA · CCIM</p>
          <h2 id="about-title" className="mt-6 text-[2.6rem] md:text-[3.6rem]">
            I’ve been on <span className="display-italic">every side of the table.</span>
          </h2>
          <p className="mt-6 text-cream/80">
            I’ve spent more than two decades working in real estate, from land and development projects to operating
            portfolios in the U.S. and internationally. I’ve worked on the early planning of a Caribbean resort and
            on the very immediate question of why an apartment is still vacant on Friday. I enjoy both scales of the
            business.
          </p>
          <p className="mt-5 text-cream/80">
            These days I’m also interested in what software — especially AI — can take off an investment team’s desk.
            If it saves an analyst three hours, I want to know which question they finally had time to ask.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-rule pt-8 sm:grid-cols-2">
            {[
              ["Now", "Co-Founder & Managing Partner, FoxRidge Equity Partners"],
              ["2011–2018", "Director, Asset Management, City Asset Management LLC"],
              ["2021–2023", "Director of Development, Wainbridge Capital"],
              ["2006–2009", "Director of Business Development, Cushman & Wakefield, Chicago"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-goldsoft">{k}</dt>
                <dd className="mt-1.5 text-[0.98rem] text-cream/75">{v}</dd>
              </div>
            ))}
          </dl>
          <aside className="mt-12 flex items-center gap-6 rounded-3xl border border-rule bg-card/60 p-6">
            <div className="w-[8.5rem] shrink-0 rounded-2xl bg-paper p-2">
              <GuitarPickRink />
            </div>
            <div>
              <h3 className="text-[1.5rem]">Away from the spreadsheet</h3>
              <p className="mt-2 text-[0.98rem] text-cream/70">
                I play guitar, write songs for my kids and spend a fair amount of time at hockey rinks. Writing for
                children is a useful exercise in taking feedback. If they don’t like the chorus, you find out
                immediately.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}

function Cta() {
  const theme = useTheme();
  return (
    <section id="contact" className="relative isolate overflow-hidden py-28 md:py-40" aria-labelledby="cta-title">
      <img
        src={themeImage(theme, "/images/sales/office-day-900.webp", "/images/sales/office-view-900.webp")}
        srcSet={themeSrcSet(theme, "/images/sales/office-day.webp", "/images/sales/office-view.webp")}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="shade-photo absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <div className="container-site text-center">
        <p className="eyebrow reveal justify-center">Work with me</p>
        <h2 id="cta-title" className="reveal mx-auto mt-8 max-w-[20ch] text-[3rem] leading-[1.02] md:text-[5rem]">
          What are you <span className="display-italic">deciding</span> this week?
        </h2>
        <p className="reveal mx-auto mt-6 max-w-[44ch] text-[1.1rem] text-cream/75">
          Bring it to the table. We’ll test the assumptions, weigh the trade-offs and leave with what to check next.
        </p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-4">
          <a href="/sessions#book" className="btn btn-primary text-[1.05rem]">
            Book a session <span aria-hidden="true">→</span>
          </a>
          <a href={`mailto:${SITE.email}`} className="btn btn-outline">
            Email Mikhail
          </a>
        </div>
        <p className="reveal mx-auto mt-14 max-w-[52ch] text-[0.95rem] text-cream/55">
          For acquisitions and capital partnerships with FoxRidge Equity Partners there is a separate path:{" "}
          <a href={SITE.foxridge} target="_blank" rel="noopener noreferrer" className="link-quiet">
            foxridgeequity.com<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Value />
      <Topics />
      <Sessions />
      <Think />
      <Work />
      <Notes />
      <About />
      <Cta />
    </>
  );
}
