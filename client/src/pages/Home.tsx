import type { ReactNode } from "react";
import { SITE, isPublicBuild } from "@/lib/site";
import { findVisibleNote, NOTE_AD_SLUG, NOTE_PATH } from "@/content/field-notes";
import SecondQuestion, { startSecondQuestion } from "@/components/site/SecondQuestion";
import MoveDraft from "@/components/site/MoveDraft";
import AiLab from "@/components/site/AiLab";
import { GuitarPickRink, MemoAnnotated, ParcelSplit, ReportingRow } from "@/components/site/V2Figures";
import { EXTERNAL, FUTURE_FORMATS, PRODUCTS, SQ_THEMES, STORY, VIDEO_CLIPS, VIDEO_MESSAGE } from "@/content/v3";
import { CLIPS, MESSAGE_SCRIPT } from "@/content/video-scripts";
import { themeImage, themeSrcSet, useTheme } from "@/lib/theme";

const STATS = [
  { value: "20+", label: "years in U.S. and international real estate" },
  { value: "FoxRidge", label: "Co-Founder & Managing Partner, Equity Partners" },
  { value: "Booth", label: "MBA, University of Chicago Booth School of Business" },
  { value: "CCIM", label: "Certified Commercial Investment Member" },
];

const TICKER = [
  "From professional to principal",
  "Partnerships",
  "Capital & risk",
  "Ownership & accountability",
  "Systems & AI",
  "Negotiation",
  "Land & development",
  "FoxRidge Equity Partners",
];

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

/** Portrait + the video-message slot. With no recording yet, it shows a written note. */
function Portrait() {
  return (
    <div className="contents lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:block lg:w-full lg:max-w-[21rem] lg:self-end">
      <figure className="rise relative order-2 mx-auto w-[54%] max-w-[12.5rem] lg:order-none lg:mx-0 lg:w-full lg:max-w-none" style={{ ["--d" as string]: "160ms" }}>
        <div aria-hidden="true" className="absolute -inset-4 rounded-[2.6rem] bg-gold/20 blur-2xl md:-inset-6" />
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
              alt="Mikhail Pritsker, Co-Founder and Managing Partner of FoxRidge Equity Partners, in a navy suit."
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full origin-top scale-[1.1] object-cover object-top"
            />
          </div>
        </div>
      </figure>
      <VideoSlot />
    </div>
  );
}

function VideoSlot() {
  const msg = VIDEO_MESSAGE;
  return (
    <div className="rise order-4 mx-auto mt-2 w-full max-w-[25rem] rounded-2xl border border-rule bg-card/70 p-5 backdrop-blur lg:order-none lg:mt-7 lg:max-w-none lg:p-4" style={{ ["--d" as string]: "260ms" }}>
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-goldsoft">
        {msg.video ? "A word from Mikhail" : "A note from Mikhail"}
      </p>
      {msg.video ? (
        <video
          className="mt-4 aspect-video w-full rounded-xl bg-ink"
          src={msg.video}
          poster={msg.poster ?? undefined}
          controls
          playsInline
          preload="metadata"
        />
      ) : (
        <p className="mt-3 font-display text-[1.2rem] italic leading-snug text-cream md:text-[1.3rem] lg:text-[1.08rem]">
          “{msg.note}”
        </p>
      )}
      {!isPublicBuild() && (
        <details className="mt-4 border-t border-rule pt-3 text-[0.85rem] text-mutedtext">
          <summary className="cursor-pointer font-semibold uppercase tracking-[0.14em] text-goldsoft">
            Video script · private draft
          </summary>
          <ol className="mt-3 space-y-2">
            {MESSAGE_SCRIPT.map((s) => (
              <li key={s.line.slice(0, 20)}>{s.line}</li>
            ))}
          </ol>
          <p className="mt-3">Length ≈ 75 seconds. Full text in the deliverables folder.</p>
        </details>
      )}
      <p className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream/55">
        Mikhail Pritsker · Co-Founder & Managing Partner
      </p>
    </div>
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
        <div className="order-1 lg:order-none lg:col-start-1 lg:row-start-1">
          <p className="eyebrow rise">Mikhail Pritsker · Real estate investor &amp; operator</p>
          <h1 id="hero-title" className="rise mt-6 text-[2.9rem] leading-[0.98] tracking-[-0.03em] sm:text-[4.4rem] md:text-[5rem] lg:text-[4.6rem]" style={{ ["--d" as string]: "80ms" }}>
            From professional <br className="hidden sm:block" />
            to <span className="display-italic">principal.</span>
          </h1>
        </div>

        <Portrait />

        <div className="order-3 flex flex-col lg:order-none lg:col-start-1 lg:row-start-2 lg:block">
          <p className="rise order-1 font-display text-[1.35rem] italic leading-snug text-goldsoft md:text-[1.55rem]" style={{ ["--d" as string]: "180ms" }}>
            Think like an owner. Make better decisions. Build something of your own.
          </p>
          <p className="rise order-3 mt-4 max-w-[40rem] text-[1.05rem] text-cream/80 md:text-[1.15rem] lg:order-none" style={{ ["--d" as string]: "220ms" }}>
            You’ve built a career. Now you’re weighing a bigger role, a partnership or a business of your own. I work with
            experienced professionals and founders on the decisions that come next.
          </p>
          <div className="rise order-2 mt-6 flex flex-wrap items-center gap-4 lg:order-none lg:mt-7" style={{ ["--d" as string]: "280ms" }}>
            <button type="button" onClick={startSecondQuestion} className="btn btn-primary text-[1.05rem]">
              Try a decision <span aria-hidden="true">→</span>
            </button>
            <a href="#work-with-me" className="btn btn-outline">
              Work with me
            </a>
          </div>
        </div>

        <Stats className="order-5 lg:order-none lg:col-start-1 lg:row-start-3 lg:self-end lg:pb-2" />
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="relative overflow-hidden border-y border-rule bg-deep py-5" aria-hidden="true">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-14">
            {TICKER.map((t) => (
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

function StoryFigure({ kind }: { kind: (typeof STORY)[number]["figure"] }) {
  const theme = useTheme();
  if (kind === "parcel") return <ParcelSplit />;
  if (kind === "reporting") return <ReportingRow />;
  if (kind === "memo") return <MemoAnnotated />;
  return (
    <figure className="relative overflow-hidden rounded-2xl">
      <img
        src={themeImage(theme, "/images/sales/room-day.webp", "/images/sales/room-dusk.webp")}
        srcSet={themeSrcSet(theme, "/images/sales/room-day.webp", "/images/sales/room-dusk.webp")}
        sizes="(min-width: 1024px) 40vw, 100vw"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-5 text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-cream/85">
        Early planning · development
      </figcaption>
    </figure>
  );
}

function Story() {
  return (
    <Section id="story" aria-labelledby="story-title">
      <div className="reveal">
        <p className="eyebrow">My story</p>
        <h2 id="story-title" className="mt-6 text-[2.6rem] md:text-[3.8rem]">
          Things I’ve built, and <span className="display-italic">one lesson from each.</span>
        </h2>
        <p className="mt-6 max-w-[52ch] text-cream/70">
          Not a résumé. Four chapters, in the order I lived them, and the one thing I’d want you to take from each.
        </p>
      </div>
      <div className="mt-10">
        {STORY.map((c, i) => (
          <article
            key={c.id}
            id={c.id}
            className="grid items-center gap-10 border-t border-rule py-16 md:py-20 lg:grid-cols-2 lg:gap-16"
          >
            <div className={`reveal ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <p className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-goldsoft">
                {c.when ? `${c.when} · ` : ""}
                {c.org} · {c.role}
              </p>
              <h3 className="mt-3 text-[2rem] leading-tight md:text-[2.6rem]">{c.title}</h3>
              <p className="mt-6 max-w-[60ch] text-[1.08rem] leading-relaxed text-cream/75">{c.text}</p>
              {c.stats && (
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {c.stats.map((s) => (
                    <div key={s.label} className="border-l border-rule pl-4">
                      <dd className="font-display text-[1.4rem] leading-none text-goldsoft">{s.value}</dd>
                      <dt className="mt-1 text-[0.8rem] text-cream/60">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-7 border-l-2 border-gold/70 pl-5 font-display text-[1.3rem] italic leading-snug text-cream md:text-[1.45rem]">
                <span className="mr-2 text-[0.72rem] font-sans font-semibold uppercase not-italic tracking-[0.18em] text-goldsoft">
                  The lesson
                </span>
                <br />
                {c.lesson}
              </p>
            </div>
            <div className={`figure-panel reveal ${c.figure === "photo" ? "overflow-hidden p-0" : "p-5 md:p-8"}`} style={{ ["--d" as string]: "120ms" }}>
              <StoryFigure kind={c.figure} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Second() {
  return (
    <Section id="second-question-section" className="bg-deep" aria-labelledby="second-title">
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="reveal lg:sticky lg:top-28">
          <p className="eyebrow">The second question</p>
          <h2 id="second-title" className="mt-6 text-[2.6rem] md:text-[3.6rem]">
            Every easy question hides <span className="display-italic">a harder one.</span>
          </h2>
          <p className="mt-6 max-w-[42ch] text-cream/70">
            A minute-long exercise before we talk about formats. Pick an answer, read what I’d ask next, then look at
            the question underneath it. The scenarios come from real estate — partnerships, capital, management and
            land — where the same conversations keep coming up.
          </p>
          <button type="button" className="btn btn-outline mt-8" onClick={startSecondQuestion}>
            Try a decision
          </button>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Themes behind these examples">
            {SQ_THEMES.map((t) => (
              <li key={t} className="rounded-full border border-rule px-3 py-1 text-[0.8rem] text-cream/70">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal" style={{ ["--d" as string]: "120ms" }}>
          <SecondQuestion />
        </div>
      </div>
    </Section>
  );
}

/** Old real-estate breakdowns, kept as authored column notes. */
const COLUMN_NOTES: { no: string; title: string; text: string; href?: string; status: string }[] = [
  {
    no: "02",
    title: "The land you already own has a price",
    text: "A builder offers cash, another offers a share of the finished project. I’d take both meetings, put the cash offer on the same page as the JV model — and ask who writes the next check if approvals take another year.",
    status: "Draft",
  },
  {
    no: "03",
    title: "The first disagreement I want to have with a partner",
    text: "A partner agrees with every assumption in the model. Good sign? Maybe — I’d rather we disagree once before we sign. Give the model a bad year and see who can approve the extra capital, and what happens if one partner declines.",
    status: "Draft",
  },
];

function Notes() {
  const note = findVisibleNote(NOTE_AD_SLUG);
  if (!note) return null;
  return (
    <Section id="notes" aria-labelledby="notes-title">
      <span id="field-notes" aria-hidden="true" className="block h-0" />
      <div className="reveal">
        <p className="eyebrow">Notes · The second question column</p>
        <h2 id="notes-title" className="mt-6 text-[2.4rem] md:text-[3.4rem]">
          Written down, <span className="display-italic">the way I’d explain it.</span>
        </h2>
      </div>
      <a href="#ai-lab" className="link-quiet mt-6 inline-block text-[0.95rem] font-semibold">
        Try the AI Lab <span aria-hidden="true">↓</span>
      </a>
      <div className={`mt-12 grid gap-10 lg:gap-16 ${isPublicBuild() ? "" : "lg:grid-cols-[1.1fr_0.9fr]"}`}>
        <div className="reveal">
          <article className="rounded-3xl border border-rule bg-card/60 p-7 md:p-9">
            <p className="font-display text-[0.95rem] italic text-goldsoft">{note.series}</p>
            <h3 className="mt-2 text-[1.9rem] leading-tight md:text-[2.2rem]">{note.title}</h3>
            <p className="mt-3 text-[1.05rem] text-cream/70">{note.subtitle}</p>
            <div className="note-body mt-6 max-w-[62ch] text-cream/85">
              {note.body.slice(0, 4).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a href={NOTE_PATH(note.slug)} className="btn btn-outline btn-small">
                Read the note
              </a>
              <span className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-cream/65">Illustrative example</span>
            </div>
          </article>
        </div>
        {!isPublicBuild() && (
        <div className="reveal" style={{ ["--d" as string]: "120ms" }}>
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-cream/65">Older notes in the column · drafts, hidden in the public build</p>
        </div>
        )}
        {!isPublicBuild() && (
        <ul className="reveal space-y-0 lg:-mt-4" style={{ ["--d" as string]: "160ms" }}>
          {COLUMN_NOTES.map((n) => {
            const inner = (
              <>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[0.95rem] italic text-goldsoft">{n.no}</span>
                  <span
                    className={`text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${
                      n.status === "Draft" ? "text-cream/65" : "text-goldsoft"
                    }`}
                  >
                    {n.status}
                  </span>
                </div>
                <h3 className="mt-2 text-[1.45rem] leading-tight">{n.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-cream/70">{n.text}</p>
                {n.href && (
                  <span className="mt-4 inline-block text-[0.9rem] font-semibold text-goldsoft">
                    Read the note <span aria-hidden="true">→</span>
                  </span>
                )}
              </>
            );
            return (
              <li key={n.title} className="border-t border-rule py-8">
                {n.href ? (
                  <a href={n.href} className="group block">
                    {inner}
                  </a>
                ) : (
                  <div>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        )}
      </div>
      <AiLab />
      {!isPublicBuild() && (
        <div className="mt-14 border-t border-rule pt-6">
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-cream/65">
            Vertical clips · script drafts, no video yet
          </p>
          <ul className="mt-4 grid gap-6 md:grid-cols-3">
            {CLIPS.map((c) => (
              <li key={c.slug} className="rounded-2xl border border-rule bg-card/50 p-5">
                <p className="font-display text-[1.15rem] italic text-cream">{c.title}</p>
                <p className="mt-1 text-[0.8rem] text-cream/55">{c.length}</p>
                <p className="mt-3 text-[0.9rem] text-cream/70">“{c.hook}”</p>
                <p className="mt-3 text-[0.8rem] text-cream/65">
                  Final question: {c.finalQuestion}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.8rem] text-cream/65">
            {VIDEO_CLIPS.length} slots reserved in client/src/content/v3.ts — add a file in client/public/media/ to
            publish each clip.
          </p>
        </div>
      )}
    </Section>
  );
}

function WorkWithMe() {
  return (
    <Section id="work-with-me" aria-labelledby="wwm-title">
      <div className="reveal flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Work with me</p>
          <h2 id="wwm-title" className="mt-6 max-w-[22ch] text-[2.6rem] md:text-[3.8rem]">
            One decision or <span className="display-italic">eight weeks together?</span>
          </h2>
        </div>
        <p className="max-w-[36ch] text-cream/65">
          Both start with one real decision of yours. Prices are on request — first we find out whether it’s the right fit.
        </p>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {PRODUCTS.map((p, i) => (
          <article
            key={p.id}
            id={`format-${p.id}`}
            className={`reveal relative flex flex-col overflow-hidden rounded-3xl border p-8 md:p-10 ${
              p.featured ? "border-gold/70 bg-gradient-to-b from-gold/10 to-transparent" : "border-rule bg-card/60"
            }`}
            style={{ ["--d" as string]: `${i * 90}ms` }}
          >
            <p className="font-display text-[0.95rem] italic text-goldsoft">{p.no}</p>
            <h3 className="mt-2 text-[2rem] md:text-[2.4rem]">{p.name}</h3>
            <p className="mt-1 text-cream/60">{p.duration}</p>
            <p className="mt-5 font-display text-[1.5rem] italic leading-snug text-cream">{p.line}</p>
            <p className="mt-3 text-[0.95rem] text-cream/70">{p.forWhom}</p>

            {p.weeks && (
              <ol className="mt-8 grid gap-x-6 gap-y-2.5 border-t border-rule pt-6 sm:grid-cols-2">
                {p.weeks.map((w) => (
                  <li key={w.no} className="flex gap-3 text-[0.98rem] text-cream/80">
                    <span className="font-display italic text-goldsoft">{w.no}</span>
                    {w.title}
                  </li>
                ))}
              </ol>
            )}

            {p.steps.length > 0 && (
              <dl className="mt-8 space-y-4 border-t border-rule pt-6">
                {p.steps.map(([k, v]) => (
                  <div key={k} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-goldsoft">{k}</dt>
                    <dd className="text-[0.98rem] text-cream/80">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {p.results && (
              <div className="mt-6">
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-goldsoft">What you leave with</p>
                <ul className="mt-3 space-y-2.5 text-[0.98rem] text-cream/80">
                  {p.results.map((r) => (
                    <li key={r} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="mt-8 border-t border-rule pt-6 font-display text-[2rem] leading-none gold-text lg:mt-auto lg:pt-6">{p.price}</p>
            <div className="mt-auto pt-6">
              <MoveDraft product={p} />
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 border-t border-rule pt-6">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-cream/65">In the works</p>
        <ul className="mt-3 space-y-1 text-[0.95rem] text-cream/75">
          {FUTURE_FORMATS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function About() {
  const theme = useTheme();
  return (
    <Section id="about" className="bg-night" aria-labelledby="about-title">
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
          <p className="mt-4 text-[0.9rem] text-cream/65">Mikhail Pritsker · South Florida</p>
        </div>
        <div className="reveal" style={{ ["--d" as string]: "120ms" }}>
          <p className="eyebrow">About · Chicago Booth MBA · CCIM</p>
          <h2 id="about-title" className="mt-6 text-[2.6rem] md:text-[3.6rem]">
            A little more <span className="display-italic">about me.</span>
          </h2>
          <p className="mt-6 text-cream/80">
            I’ve spent more than two decades working in real estate, from land and development projects to operating
            portfolios in the U.S. and internationally. I’ve worked on the early planning of a Caribbean resort and
            on the very immediate question of why an apartment is still vacant on Friday. I enjoy both scales of the
            business.
          </p>
          <p className="mt-5 text-cream/80">
            What I do now is different from the deal work. With executives and founders, the question is rarely about a
            property. It’s whether to take the bigger role, bring in a partner or build something of their own — and
            what to do about it on Monday.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-rule pt-8 sm:grid-cols-2">
            {[
              ["Now", "Co-Founder & Managing Partner, FoxRidge Equity Partners"],
              ["2021–2023", "Director of Development, Wainbridge Capital"],
              ["Tempo", "Oversaw a $250M+ multifamily and mixed-use portfolio across 11 states"],
              ["2011–2018", "Director, Asset Management, City Asset Management LLC"],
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
                I play guitar, write songs and spend a fair amount of time at hockey rinks. Writing songs is a useful
                exercise in taking feedback. If people don’t like the chorus, you find out immediately.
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
        <p className="eyebrow reveal justify-center">Contact</p>
        <h2 id="cta-title" className="reveal mx-auto mt-8 max-w-[20ch] text-[3rem] leading-[1.02] md:text-[5rem]">
          What are you <span className="display-italic">deciding</span> this week?
        </h2>
        <p className="reveal mx-auto mt-6 max-w-[44ch] text-[1.1rem] text-cream/75">
          Tell me in a few lines what you’re weighing. We’ll start with whether it’s worth working on together.
        </p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-4">
          <a href={`mailto:${SITE.email}`} className="btn btn-primary text-[1.05rem]">
            Email Mikhail <span aria-hidden="true">→</span>
          </a>
          <a href="#work-with-me" className="btn btn-outline">
            See the two formats
          </a>
        </div>
        <ul className="reveal mx-auto mt-14 max-w-[58ch] space-y-2 text-[0.95rem] text-cream/60">
          <li>
            Need an independent review of a U.S. multifamily deal?{" "}
            <a href={EXTERNAL.consultingPoint} target="_blank" rel="noopener noreferrer" className="link-quiet">
              Visit Consulting Point<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            Interested in a real estate partnership?{" "}
            <a href={EXTERNAL.foxridge} target="_blank" rel="noopener noreferrer" className="link-quiet">
              Visit FoxRidge Equity Partners<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Story />
      <Second />
      <Notes />
      <WorkWithMe />
      <About />
      <Cta />
    </>
  );
}
