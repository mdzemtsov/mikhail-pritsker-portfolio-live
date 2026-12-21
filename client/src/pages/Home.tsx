import type { ReactNode } from "react";
import { SITE, mailto } from "@/lib/site";
import { findVisibleNote, NOTE_AD_SLUG, NOTE_PATH, visibleNotes } from "@/content/field-notes";
import SecondQuestion, { startSecondQuestion } from "@/components/site/SecondQuestion";
import { GuitarPickRink, MemoAnnotated, ParcelSplit, ReportingRow } from "@/components/site/V2Figures";
import DraftRequest from "@/components/site/DraftRequest";
import { OFFERS, NOTE_INVITE } from "@/lib/offers";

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
    <section id={id} className={`border-t border-ink py-12 md:py-16 ${className}`} {...rest}>
      <div className="container-site">{children}</div>
    </section>
  );
}

function Opening() {
  return (
    <section aria-labelledby="opening-title" className="pb-14 pt-10 md:pb-20 md:pt-16">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-[6%]">
        <div>
          <p className="eyebrow">Real estate investment &amp; asset management</p>
          <h1
            id="opening-title"
            className="mt-5 text-[3.6rem] leading-[0.95] tracking-[-0.05em] sm:text-[4.6rem] md:text-[5.6rem] lg:text-[6.2rem]"
          >
            Mikhail
            <br />
            Pritsker<span className="text-vermilion">.</span>
          </h1>
          <p className="mt-7 max-w-[34ch] font-display text-[1.35rem] leading-snug md:text-[1.5rem]">
            I buy real estate, manage portfolios and build investment businesses. I’m particularly interested in
            what happens when the first operating report meets the original spreadsheet.
          </p>
          <p className="mt-6 text-[0.98rem] font-semibold">
            Co-Founder &amp; Managing Partner, FoxRidge Equity Partners · South Florida
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button type="button" className="btn btn-primary" onClick={startSecondQuestion}>
              Try a decision
            </button>
            <a href="#work" className="link-quiet font-semibold">
              See what I’ve built <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <SecondQuestion />
      </div>
    </section>
  );
}

function Work() {
  return (
    <Section id="work">
      <span id="experience" aria-hidden="true" className="block h-0" />
      <p className="eyebrow">Selected work</p>
      <h2 className="mb-6 mt-3 max-w-[22ch] text-[2rem] leading-tight md:text-[2.8rem]">Three chapters</h2>
      <div>
        {CHAPTERS.map((c, i) => (
          <article
            key={c.id}
            id={c.id}
            className="grid items-center gap-8 border-t border-rule py-12 md:py-16 lg:grid-cols-2 lg:gap-[6%]"
          >
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <p className="text-[0.9rem] font-bold tracking-wide">{c.org}</p>
              <h3 className="mt-2 text-[1.7rem] leading-tight md:text-[2.2rem]">{c.title}</h3>
              <p className="mt-5 max-w-[62ch] font-display text-[1.15rem] leading-relaxed md:text-[1.25rem]">{c.text}</p>
              <p className="mt-5">
                <a
                  href={c.link.href}
                  className="link-quiet font-semibold"
                  {...(c.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {c.link.label}
                  {c.link.external && <span className="sr-only"> (opens in a new tab)</span>}{" "}
                  <span aria-hidden="true">{c.link.external ? "↗" : "→"}</span>
                </a>
              </p>
            </div>
            <div className="rounded-sm border border-rule bg-card p-4 md:p-6">{c.graphic}</div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Notes() {
  const note = findVisibleNote(NOTE_AD_SLUG);
  const drafts = visibleNotes().filter((n) => n.slug !== NOTE_AD_SLUG && n.status === "draft");
  return (
    <Section id="notes">
      <span id="field-notes" aria-hidden="true" className="block h-0" />
      {note ? (
        <article className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-[6%]">
          <div>
            <p className="eyebrow">{note.series}</p>
            <h2 className="mt-3 text-[2rem] leading-tight md:text-[2.6rem]">{note.title}</h2>
            <p className="mt-4 font-display text-[1.2rem] text-ink/80">{note.subtitle}</p>
            <p className="mt-6 inline-block border border-vermilion px-2 py-0.5 text-[0.8rem] font-bold uppercase tracking-wider text-vermilion">
              Illustrative example
            </p>
            <p className="mt-6">
              <a href="#q-01" className="link-quiet font-semibold">
                Try the decision <span aria-hidden="true">→</span>
              </a>
            </p>
            {note.linkTopic !== "none" && (
              <div className="mt-6 max-w-[46rem]">
                <DraftRequest offer={note.linkTopic} label={NOTE_INVITE[note.linkTopic]} />
              </div>
            )}
            <p className="mt-6 text-[1rem] text-ink/85">
              What would you check first?{" "}
              <a href={mailto("What I would check first")} className="link-quiet">
                Write to me
              </a>
              .
            </p>
            <p className="mt-6">
              <a href={NOTE_PATH(note.slug)} className="link-quiet text-[0.98rem]">
                Open as a single page
              </a>
            </p>
          </div>
          <div className="note-body max-w-[66ch] font-display text-[1.2rem] leading-relaxed md:text-[1.35rem]">
            {note.body.slice(0, 3).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p>
              <a href={NOTE_PATH(note.slug)} className="link-quiet font-body text-[1.05rem] font-semibold">
                Continue reading <span aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </article>
      ) : (
        <p>Notes are being edited.</p>
      )}
      {drafts.length > 0 && (
        <div className="mt-12 border-t border-rule pt-6">
          <p className="text-[0.85rem] font-bold uppercase tracking-wider text-mutedtext">
            Private drafts · visible only in this prototype
          </p>
          <ul className="mt-3 space-y-1 text-[0.98rem] text-mutedtext">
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

function DecisionBlock() {
  return (
    <Section id="decisions" aria-labelledby="decisions-title">
      <p className="eyebrow">After the numbers</p>
      <h2 id="decisions-title" className="mt-3 text-[1.9rem] leading-tight md:text-[2.4rem]">
        What decision are you working through?
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-8">
        {OFFERS.map((o) => (
          <article key={o.id} className="flex flex-col border border-ink bg-card p-6 md:p-7">
            <p className="flex items-baseline gap-3">
              <span aria-hidden="true" className="font-display text-[1.2rem] text-vermilion">
                {o.no}
              </span>
              <span className="text-[0.95rem] font-bold">{o.title}</span>
            </p>
            <p className="mt-4 font-display text-[1.2rem] leading-snug md:text-[1.3rem]">{o.text}</p>
            <p className="mt-4 text-[0.95rem] text-mutedtext">{o.example}</p>
            <div className="mt-6">
              <DraftRequest offer={o.id} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about">
      <span id="competencies" aria-hidden="true" className="block h-0" />
      <p className="eyebrow">About · Chicago Booth MBA · CCIM</p>
      <h2 className="mb-10 mt-3 text-[2rem] leading-tight md:text-[2.8rem]">A few things about me</h2>
      <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] lg:gap-[6%]">
        <figure className="max-w-[340px]">
          <img
            src="/images/mikhail-pritsker-portrait-760.webp"
            srcSet="/images/mikhail-pritsker-portrait-760.webp 760w, /images/mikhail-pritsker-portrait.webp 1520w"
            sizes="(min-width: 768px) 340px, 80vw"
            width={760}
            height={950}
            alt="Mikhail Pritsker in a navy suit and white shirt."
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
          <figcaption className="mt-2 text-[0.9rem] text-mutedtext">Mikhail Pritsker · South Florida</figcaption>
        </figure>
        <div className="max-w-[64ch]">
          <p>
            I’ve spent more than two decades working in real estate, from land and development projects to operating
            portfolios in the U.S. and internationally. I’ve worked on the early planning of a Caribbean resort and
            on the very immediate question of why an apartment is still vacant on Friday. I enjoy both scales of
            the business.
          </p>
          <p className="mt-5">
            These days I’m also interested in what software can take off an investment team’s desk. If it saves an
            analyst three hours, I’d like to know which question they finally had time to ask.
          </p>
          <aside className="mt-10 grid items-center gap-5 border border-rule bg-card p-5 sm:grid-cols-[160px_1fr]">
            <GuitarPickRink />
            <div>
              <h3 className="text-[1.3rem]">Away from the spreadsheet</h3>
              <p className="mt-2 text-[1rem]">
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

function Contact() {
  return (
    <Section id="contact" className="bg-ink text-cream">
      <div className="max-w-[62ch]">
        <p className="eyebrow eyebrow-peach">Get in touch</p>
        <h2 className="mt-3 text-[2.1rem] leading-tight text-cream md:text-[3rem]">What are you working on?</h2>
        <p className="mt-5 text-[1.15rem] text-cream/90">
          If you’re weighing a deal, rethinking a portfolio or building something interesting, send me the short
          version. What’s the decision, and what makes it difficult?
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-semibold">
          <li>
            <a href={mailto()} className="text-peach underline underline-offset-4">
              Email Mikhail
            </a>
          </li>
          <li>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-cream underline underline-offset-4">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={SITE.foxridge} target="_blank" rel="noopener noreferrer" className="text-cream underline underline-offset-4">
              Visit FoxRidge<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <p className="mt-10 border-t border-slate pt-5 text-[1rem] text-cream/85">
          For acquisitions and capital partnerships, a separate path:{" "}
          <a href={SITE.foxridge} target="_blank" rel="noopener noreferrer" className="font-semibold text-cream underline underline-offset-4">
            FoxRidge Equity Partners<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Opening />
      <Work />
      <Notes />
      <DecisionBlock />
      <About />
      <Contact />
    </>
  );
}
