import { useState } from "react";
import { SITE, CONTACT_TOPICS, mailto } from "@/lib/site";
import { visibleNotes, NOTE_PATH } from "@/content/field-notes";
import { formatMoney, oneWeekOfRent } from "@/lib/lease";
import { Section, SectionHeading, WorkMeta } from "@/components/site/PageBits";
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
  },
] as const;

function Hero({ hasNotes }: { hasNotes: boolean }) {
  return (
    <section className="pb-16 pt-12 md:pb-24 md:pt-20">
      <div className="container-site grid items-start gap-12 lg:grid-cols-[55fr_45fr] lg:gap-16">
        <div>
          <p className="eyebrow">Real Estate Investment &amp; Asset Management</p>
          <h1 className="mt-4 text-[2.75rem] font-medium leading-[1.02] tracking-tight text-ink sm:text-[3.5rem] md:text-[4rem]">
            Mikhail Pritsker
          </h1>
          <div className="mt-6 max-w-[60ch] space-y-4 text-[1.125rem] leading-relaxed md:text-[1.2rem]">
            <p>
              I build real estate investment businesses and manage portfolios for owners. My work starts with
              deciding what to buy, who to partner with and what has to happen after closing.
            </p>
            <p>
              Today I'm Co-Founder and Managing Partner of FoxRidge Equity Partners, focused on U.S. multifamily
              investments.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#work" className="btn btn-primary">
              Explore selected work
            </a>
            {hasNotes && (
              <a href="#field-notes" className="link-quiet font-semibold">
                Read my field notes
              </a>
            )}
          </div>
          <p className="mt-8 text-[0.98rem] text-mutedtext">{SITE.facts.join(" · ")}</p>
        </div>
        <figure className="mx-auto w-full max-w-[400px] lg:pt-6">
          <img
            src="/images/mikhail-pritsker-portrait-760.webp"
            srcSet="/images/mikhail-pritsker-portrait-760.webp 760w, /images/mikhail-pritsker-portrait.webp 1520w"
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 60vw, 88vw"
            width={760}
            height={950}
            alt="Mikhail Pritsker, in a navy suit and white shirt, against a plain warm-white background."
            className="block h-auto w-full"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="mt-1 border-l-2 border-teal pl-3 text-[0.92rem] text-mutedtext">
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
      <div className="space-y-10">
        {CASES.map((c) => (
          <article key={c.no} className="grid gap-4 border-t border-rule pt-8 md:grid-cols-[90px_1fr] md:gap-8">
            <p aria-hidden="true" className="font-display text-[1.6rem] text-teal">
              {c.no}
            </p>
            <div className="max-w-[70ch]">
              <p className="eyebrow mb-2">{c.org}</p>
              <h3 className="text-[1.5rem] leading-snug md:text-[1.9rem]">
                <a href={c.href} className="text-ink hover:text-teal hover:underline hover:decoration-1 hover:underline-offset-4">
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
        ))}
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
    <Section id="current">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <p className="eyebrow mb-3 md:mt-2">Current work</p>
          <h2 className="text-[1.9rem] leading-tight md:text-[2.2rem]">FoxRidge Equity Partners</h2>
        </div>
        <div className="max-w-[62ch]">
          <p className="font-display text-[1.35rem] leading-snug text-ink md:text-[1.55rem]">
            At FoxRidge Equity Partners, we pursue multifamily acquisitions in Texas and South Florida. We invest
            alongside our capital partners and agree on how major decisions will be made before closing.
          </p>
          <p className="mt-6">
            <a
              href={SITE.foxridge}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet font-semibold"
            >
              Visit FoxRidge Equity Partners
              <span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
            </a>
          </p>
          <p className="mt-2 text-[0.92rem] text-mutedtext">Investment criteria and firm information are on the FoxRidge site.</p>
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
        {notes.map((n) => (
          <article key={n.slug} className="max-w-[75ch] rounded-sm border border-rule bg-card p-6 md:p-8">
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
            <p className="mt-3">{n.summary}</p>
            <p className="mt-4">
              <a href={NOTE_PATH(n.slug)} className="link-quiet font-semibold">
                Read the note <span aria-hidden="true">→</span>
              </a>
            </p>
          </article>
        ))}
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
    <Section id="about" tone="rule">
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
      <span className="select-all rounded-sm border border-rule bg-card px-3 py-2 text-[1rem] text-ink">
        {SITE.email}
      </span>
      <button type="button" className="btn btn-secondary btn-small" onClick={copy}>
        {state === "copied" ? "Copied" : "Copy address"}
      </button>
      <span aria-live="polite" className="text-[0.92rem] text-mutedtext">
        {state === "copied" && "Email address copied."}
        {state === "failed" && "Couldn't copy automatically. Select the address and copy it."}
      </span>
    </span>
  );
}

function Contact() {
  return (
    <Section id="contact" tone="rule">
      <div className="max-w-[62ch]">
        <p className="eyebrow mb-3">Contact</p>
        <h2 className="text-[1.9rem] leading-tight md:text-[2.4rem]">What decision are you working through?</h2>
        <p className="mt-5 text-[1.125rem] md:text-[1.2rem]">
          If you're reviewing a portfolio, considering a partnership or building an investment team, I'd be glad to
          hear what you're working on. A few lines of context are enough.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={mailto()}>
            Email Mikhail
          </a>
          <a className="btn btn-secondary" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="mt-8">
          <p className="mb-2 text-[0.92rem] font-semibold text-ink">Start with the subject line:</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {CONTACT_TOPICS.map((t) => (
              <li key={t.subject}>
                <a href={mailto(t.subject)} className="link-quiet">
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8">
          <p className="mb-2 text-[0.92rem] font-semibold text-ink">Or copy the address:</p>
          <CopyEmail />
        </div>
        <p className="mt-6 text-[0.92rem] text-mutedtext">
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
