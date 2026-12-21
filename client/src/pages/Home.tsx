import { useState } from "react";
import { SITE, CONTACT_TOPICS, mailto } from "@/lib/site";
import { visibleNotes, NOTE_PATH } from "@/content/field-notes";
import { formatMoney, oneWeekOfRent } from "@/lib/lease";
import { CaseFigure, Section, SectionHeading, WorkMeta } from "@/components/site/PageBits";
import LeaseCalculator from "@/components/site/LeaseCalculator";

const CASES = [
  {
    no: "01",
    org: "Tempo",
    title: "How do you compare 50 properties run by different managers?",
    summary:
      "Across a $250M+ multifamily and mixed-use portfolio, I worked with more than ten property management firms and established common reporting standards with our GP partners.",
    meta: ["Tempo Family of Funds & Syndications", "Director, Asset Management", "2023 – July 2025", "$250M+ portfolio"],
    href: "/work/tempo",
    cta: "Read the Tempo case",
    image: "tempo-community",
  },
  {
    no: "02",
    org: "FoxRidge",
    title: "Building an investment business from the ground up.",
    summary:
      "I helped build the way we source opportunities, test underwriting assumptions, work with equity partners and monitor performance after closing.",
    meta: ["FoxRidge Equity Partners", "Co-Founder and Managing Partner", "Present"],
    href: "/work/foxridge",
    cta: "Read the FoxRidge case",
    image: "foxridge-build",
  },
  {
    no: "03",
    org: "City Asset Management",
    title: "When should a landowner sell or bring in a developer?",
    summary:
      "I oversaw asset management for a land portfolio of more than 15,000 hectares and structured joint ventures with homebuilders.",
    meta: ["City Asset Management LLC", "Director, Asset Management", "2011 – 2018", "15,000+ hectares under management"],
    href: "/work/land",
    cta: "Read the land case",
    image: "land-fields",
  },
] as const;

const NOTE_IMAGES: Record<string, string> = {
  "what-is-the-lease-worth": "note-detail",
};

function Hero({ hasNotes }: { hasNotes: boolean }) {
  return (
    <section className="relative isolate -mt-16 overflow-hidden bg-ink text-paper md:-mt-[76px]">
      <img
        src="/images/editorial/hero-coast-1200.webp"
        srcSet="/images/editorial/hero-coast-1200.webp 1200w, /images/editorial/hero-coast.webp 2400w"
        sizes="100vw"
        width={2400}
        height={1350}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_40%]"
      />
      <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-site grid items-end gap-10 pb-20 pt-24 md:gap-12 md:pb-28 md:pt-36 lg:grid-cols-[58fr_42fr]">
        <div className="max-w-[38rem]">
          <p className="eyebrow-light">Real Estate Investment &amp; Asset Management</p>
          <h1 className="mt-4 text-[2.9rem] font-medium leading-[1.0] tracking-tight text-paper sm:text-[3.6rem] md:text-[4.4rem]">
            Mikhail Pritsker
          </h1>
          <div className="mt-7 space-y-4 text-[1.125rem] leading-relaxed text-paper/85 md:text-[1.2rem]">
            <p>
              I build real estate investment businesses and manage portfolios for owners. My work starts with
              deciding what to buy, who to partner with and what has to happen after closing.
            </p>
            <p>
              Today I'm Co-Founder and Managing Partner of FoxRidge Equity Partners, focused on U.S. multifamily
              investments.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#work" className="btn btn-light">
              Explore selected work
            </a>
            {hasNotes && (
              <a href="#field-notes" className="link-light font-semibold">
                Read my field notes
              </a>
            )}
          </div>
          <p className="mt-9 text-[0.98rem] text-paper/75">{SITE.facts.join(" · ")}</p>
        </div>
        <figure className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[420px]">
          <div
            className="absolute inset-[8%_0_14%_0] rounded-full bg-[radial-gradient(ellipse_at_45%_35%,rgba(52,120,108,0.45)_0%,rgba(20,87,79,0.25)_45%,rgba(20,87,79,0)_72%)]"
            aria-hidden="true"
          />
          <img
            src="/images/mikhail-pritsker-portrait-cut-760.webp"
            srcSet="/images/mikhail-pritsker-portrait-cut-760.webp 760w, /images/mikhail-pritsker-portrait-cut.webp 1520w"
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 60vw, 84vw"
            width={760}
            height={950}
            alt="Portrait of Mikhail Pritsker in a navy suit and white shirt."
            className="relative block h-auto w-full"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="relative mt-1 border-l-2 border-[#9cc9bf] pl-3 text-[0.92rem] text-paper/80">
            Co-Founder and Managing Partner, FoxRidge Equity Partners
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <Section id="work">
      <span id="experience" aria-hidden="true" className="block h-0" />
      <SectionHeading eyebrow="Selected work" title="Three decisions" />
      <p className="mb-10 max-w-[62ch] text-ink/90">
        Each case page covers the decision, my responsibility, what changed, the evidence and what is still
        uncertain.
      </p>
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {CASES.map((c, i) => {
          const feature = i === 0;
          return (
            <article
              key={c.no}
              className={`group overflow-hidden rounded-sm border border-rule bg-card transition-shadow duration-300 hover:shadow-[0_24px_60px_-30px_rgba(22,37,43,0.55)] ${
                feature ? "md:col-span-2 md:grid md:grid-cols-[1.1fr_1fr]" : ""
              }`}
            >
              <a
                href={c.href}
                tabIndex={-1}
                aria-hidden="true"
                className={`media-frame relative block ${
                  feature ? "aspect-[16/10] md:aspect-auto md:min-h-[420px]" : "aspect-[16/10]"
                }`}
              >
                <img
                  src={`/images/editorial/${c.image}-800.webp`}
                  srcSet={`/images/editorial/${c.image}-800.webp 800w, /images/editorial/${c.image}.webp 1600w`}
                  sizes={feature ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 580px, 100vw"}
                  width={1600}
                  height={900}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-sm bg-ink/75 px-2.5 py-1 font-display text-[1.05rem] text-paper backdrop-blur-sm">
                  {c.no}
                </span>
              </a>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <p className="eyebrow mb-2">{c.org}</p>
                <h3 className={`leading-snug ${feature ? "text-[1.6rem] md:text-[2.2rem]" : "text-[1.5rem] md:text-[1.8rem]"}`}>
                  <a
                    href={c.href}
                    className="text-ink hover:text-teal hover:underline hover:decoration-1 hover:underline-offset-4"
                  >
                    {c.title}
                  </a>
                </h3>
                <p className="mt-3">{c.summary}</p>
                <div className="mt-4">
                  <WorkMeta items={[...c.meta]} />
                </div>
                <p className="mt-4">
                  <a href={c.href} className="link-quiet font-semibold">
                    {c.cta} <span aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function FeaturedAnalysis({ hasNotes }: { hasNotes: boolean }) {
  return (
    <Section id="analysis" tone="rule">
      <SectionHeading eyebrow="Featured analysis" title="What is a free month worth?" />
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div className="max-w-[58ch]">
          <CaseFigure name="note-detail" alt="A lease document, pen and keys on a desk at dusk" caption="Illustrative image." className="mb-8 aspect-[16/10]" />
          <p>
            A short exercise from my leasing work. Two twelve-month leases for the same unit. One has a lower
            headline rent; the other offers two months free. Pick one, check the math, then change the terms and
            see when the decision flips.
          </p>
          <p className="mt-4">
            The point isn't the $400. It's the question the rent number hides: when can each tenant move in? One
            extra week of vacancy at $1,700 is about {formatMoney(Math.round(oneWeekOfRent(1700)))} of lost rent.
          </p>
          {hasNotes && (
            <p className="mt-6">
              <a href={NOTE_PATH("what-is-the-lease-worth")} className="link-quiet font-semibold">
                Read the full note <span aria-hidden="true">→</span>
              </a>
            </p>
          )}
        </div>
        <div>
          <LeaseCalculator variant="compact" />
        </div>
      </div>
    </Section>
  );
}

function CurrentWork() {
  return (
    <Section id="current" tone="dark">
      <div className="grid items-center gap-10 md:gap-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow-light mb-3">Current work</p>
          <h2 className="text-[1.9rem] leading-tight md:text-[2.5rem]">FoxRidge Equity Partners</h2>
          <p className="mt-6 font-display text-[1.35rem] leading-snug text-paper md:text-[1.55rem]">
            At FoxRidge Equity Partners, we pursue multifamily acquisitions in Texas and South Florida. We invest
            alongside our capital partners and agree on how major decisions will be made before closing.
          </p>
          <p className="mt-6">
            <a
              href={SITE.foxridge}
              target="_blank"
              rel="noopener noreferrer"
              className="link-light font-semibold"
            >
              Visit FoxRidge Equity Partners
              <span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
            </a>
          </p>
          <p className="mt-2 text-[0.92rem] text-paper/70">Investment criteria and firm information are on the FoxRidge site.</p>
        </div>
        <div className="media-frame aspect-[4/3] rounded-sm border border-white/10">
          <img
            src="/images/editorial/foxridge-build-800.webp"
            srcSet="/images/editorial/foxridge-build-800.webp 800w, /images/editorial/foxridge-build.webp 1600w"
            sizes="(min-width: 1024px) 560px, 100vw"
            width={1600}
            height={900}
            alt="A mid-rise residential building under construction at dusk"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </Section>
  );
}

function FieldNotes() {
  const notes = visibleNotes().slice(0, 3);
  if (notes.length === 0) return null;
  return (
    <Section id="field-notes" tone="rule">
      <SectionHeading eyebrow="Field Notes" title="Notes on the decisions behind the numbers" />
      <div className="space-y-6">
        {notes.map((n) => {
          const img = NOTE_IMAGES[n.slug];
          return (
            <article
              key={n.slug}
              className={`group overflow-hidden rounded-sm border border-rule bg-card ${img ? "md:grid md:grid-cols-[320px_1fr]" : ""}`}
            >
              {img && (
                <a href={NOTE_PATH(n.slug)} tabIndex={-1} aria-hidden="true" className="media-frame block aspect-[16/10] md:aspect-auto md:min-h-[260px]">
                  <img
                    src={`/images/editorial/${img}-800.webp`}
                    srcSet={`/images/editorial/${img}-800.webp 800w, /images/editorial/${img}.webp 1600w`}
                    sizes="(min-width: 768px) 320px, 100vw"
                    width={1600}
                    height={900}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </a>
              )}
              <div className="p-6 md:p-8">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.92rem] text-mutedtext">
                  <time dateTime={n.date}>{n.dateLabel}</time>
                  <span aria-hidden="true">·</span>
                  <span>{n.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{n.readingMinutes} min read</span>
                  {n.status === "draft" && (
                    <span className="rounded-sm bg-mist px-2 py-0.5 text-[0.8rem] font-semibold text-teal">Draft</span>
                  )}
                </p>
                <h3 className="mt-3 text-[1.6rem] leading-snug md:text-[1.9rem]">
                  <a href={NOTE_PATH(n.slug)} className="text-ink hover:text-teal hover:underline hover:decoration-1 hover:underline-offset-4">
                    {n.title}
                  </a>
                </h3>
                <p className="mt-3 max-w-[70ch]">{n.summary}</p>
                <p className="mt-4">
                  <a href={NOTE_PATH(n.slug)} className="link-quiet font-semibold">
                    Read the note <span aria-hidden="true">→</span>
                  </a>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

const CHRONOLOGY = [
  {
    org: "FoxRidge Equity Partners",
    role: "Co-Founder and Managing Partner",
    dates: "Present",
    note: "U.S. multifamily acquisitions in Texas and South Florida.",
  },
  {
    org: "Tempo Family of Funds & Syndications",
    role: "Director, Asset Management",
    dates: "2023 – July 2025",
    note: "$250M+ multifamily and mixed-use portfolio; common reporting standards with more than ten property managers.",
  },
  {
    org: "Wainbridge Capital",
    role: "Director of Development",
    dates: "2021 – 2023",
    note: "Caribbean private-island resort development with branded residences — projected $1B+ investment, pre-development stage.",
  },
  {
    org: "City Asset Management LLC",
    role: "Director, Asset Management",
    dates: "2011 – 2018",
    note: "Land portfolio of more than 15,000 hectares; joint ventures with homebuilders.",
  },
  {
    org: "Cushman & Wakefield",
    role: "Director of Business Development",
    dates: "2006 – 2009",
    note: "Chicago.",
  },
] as const;

const CREDENTIALS = [
  ["MBA", "University of Chicago Booth School of Business, 2020"],
  ["CCIM", "Certified Commercial Investment Member"],
  ["B.A. Marketing", "Moscow State Technical University"],
  ["Languages", "English (fluent), Russian (native)"],
] as const;

function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title="One question, from the first memo to the monthly review" />
      <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div className="max-w-[62ch]">
          <p className="text-[1.125rem] md:text-[1.2rem]">
            Over more than two decades, I've worked on land, development projects and operating portfolios in the
            U.S. and internationally. One question follows me from the first investment memo to the monthly
            operating review:
          </p>
          <p className="mt-5 border-l-4 border-teal pl-5 font-display text-[1.35rem] leading-snug text-ink md:text-[1.5rem]">
            Which assumption would change our decision if it proved wrong?
          </p>
          <p className="mt-6 text-ink/90">
            Tools I work in: Yardi, RealPage, CoStar, Argus, Excel-based models and BI dashboards.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-[1.35rem]">Chronology</h3>
          <ol className="border-t border-rule">
            {CHRONOLOGY.map((c) => (
              <li key={c.org} className="border-b border-rule py-4">
                <p className="font-semibold text-ink">{c.role}</p>
                <p className="text-[0.98rem] text-ink">
                  {c.org} <span aria-hidden="true" className="px-1.5 text-mutedtext">·</span>
                  <span className="text-mutedtext">{c.dates}</span>
                </p>
                <p className="mt-1 text-[0.95rem] text-ink/85">{c.note}</p>
              </li>
            ))}
          </ol>
          <div id="competencies" className="mt-10">
            <h3 className="mb-4 text-[1.35rem]">Credentials</h3>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {CREDENTIALS.map(([k, v]) => (
                <div key={k} className="border-t border-rule pt-3">
                  <dt className="font-semibold text-ink">{k}</dt>
                  <dd className="text-[0.95rem] text-ink/85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <span className="select-all rounded-sm border border-white/30 bg-white/10 px-3 py-2 text-[1rem] text-paper">
        {SITE.email}
      </span>
      <button type="button" className="btn btn-outline-light btn-small" onClick={copy}>
        {state === "copied" ? "Copied" : "Copy address"}
      </button>
      <span aria-live="polite" className="text-[0.92rem] text-paper/75">
        {state === "copied" && "Email address copied."}
        {state === "failed" && "Couldn't copy automatically. Select the address and copy it."}
      </span>
    </span>
  );
}

function Contact() {
  return (
    <Section id="contact" tone="dark">
      <div className="max-w-[62ch]">
        <p className="eyebrow-light mb-3">Contact</p>
        <h2 className="text-[2rem] leading-tight md:text-[2.7rem]">What decision are you working through?</h2>
        <p className="mt-5 text-[1.125rem] text-paper/85 md:text-[1.2rem]">
          If you're reviewing a portfolio, considering a partnership or building an investment team, I'd be glad to
          hear what you're working on. A few lines of context are enough.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-light" href={mailto()}>
            Email Mikhail
          </a>
          <a className="btn btn-outline-light" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="mt-8">
          <p className="mb-2 text-[0.92rem] font-semibold text-paper">Start with the subject line:</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {CONTACT_TOPICS.map((t) => (
              <li key={t.subject}>
                <a href={mailto(t.subject)} className="link-light">
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8">
          <p className="mb-2 text-[0.92rem] font-semibold text-paper">Or copy the address:</p>
          <CopyEmail />
        </div>
        <p className="mt-6 text-[0.92rem] text-paper/70">
          Please don't send confidential documents by email. If we need to share them, we'll agree on a way to do
          that first.
        </p>
      </div>
    </Section>
  );
}

export default function Home() {
  const hasNotes = visibleNotes().length > 0;
  return (
    <>
      <Hero hasNotes={hasNotes} />
      <SelectedWork />
      <FeaturedAnalysis hasNotes={hasNotes} />
      <CurrentWork />
      <FieldNotes />
      <About />
      <Contact />
    </>
  );
}
