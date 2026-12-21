import { Breadcrumb, CaseFigure } from "@/components/site/PageBits";
import LeaseCalculator from "@/components/site/LeaseCalculator";
import { findVisibleNote, FIELD_NOTES } from "@/content/field-notes";
import { formatMoney, oneWeekOfRent } from "@/lib/lease";
import { mailto } from "@/lib/site";
import NotFound from "@/pages/NotFound";

export default function NoteLeaseWorth() {
  const note = findVisibleNote("what-is-the-lease-worth");
  if (!note) return <NotFound />;
  const raw = FIELD_NOTES.find((n) => n.slug === note.slug)!;

  return (
    <article>
      <header className="container-site pb-8 pt-10 md:pt-14">
        <Breadcrumb
          trail={[
            { href: "/", label: "Home" },
            { href: "/#field-notes", label: "Field Notes" },
            { href: "/notes/what-is-the-lease-worth", label: "Leasing" },
          ]}
        />
        <p className="eyebrow mt-8">Field Notes · Leasing</p>
        <h1 className="mt-3 max-w-[22ch] text-[2.1rem] font-medium leading-[1.08] md:text-[3.2rem]">
          {note.title}
        </h1>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-mutedtext">
          <span>{note.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={note.date}>{note.dateLabel}</time>
          <span aria-hidden="true">·</span>
          <span>{note.readingMinutes} min read</span>
          {raw.status === "draft" && (
            <span className="rounded-sm bg-mist px-2 py-0.5 text-[0.8rem] font-semibold text-teal">
              Draft — not published
            </span>
          )}
        </p>
      </header>

      <div className="container-site mb-12">
        <CaseFigure name="note-detail" alt="A lease document, pen and keys on a desk at dusk" caption="Illustrative image." />
      </div>

      <div className="container-site">
        <div className="note-body max-w-[76ch]">
          <p className="text-[1.125rem] md:text-[1.2rem]">
            Two twelve-month leases for the same unit. Lease A is $2,000 a month with two months free. Lease B is
            $1,700 a month with no concession. Rent is the headline number; the total is the number that matters.
          </p>

          <div className="my-8">
            <LeaseCalculator variant="full" />
          </div>

          <h2>The question I'd ask</h2>
          <p>
            I'd ask when each tenant can move in. A week of additional vacancy could change this decision.
          </p>
          <p>
            If Lease B's tenant needs a week longer to move in, one week of rent disappears: $1,700 × 7/30 ≈{" "}
            {formatMoney(Math.round(oneWeekOfRent(1700)))}. That is almost the entire {formatMoney(400)} advantage.
          </p>

          <h2>What the model leaves out</h2>
          <ul>
            <li>Credit risk and collection losses</li>
            <li>Fees, such as application or administrative fees</li>
            <li>Downtime beyond the move-in date</li>
            <li>Renewals and what each tenant might pay in year two</li>
            <li>Discounting — a dollar today is worth more than a dollar in month twelve</li>
          </ul>
          <p>
            The model does not measure NOI. Nothing on this page reflects an actual investment result; it is an
            illustrative comparison of two lease terms.
          </p>

          <h2>Where this came from</h2>
          <p>
            At Tempo Family of Funds &amp; Syndications (2023 – July 2025) I reviewed leasing reports across a $250M+
            portfolio run by more than ten property management firms. Rent and effective rent were easy to compare.
            Move-in dates usually were not.
          </p>
          <p>
            <a href="/work/tempo" className="link-quiet font-semibold">
              Read the Tempo case <span aria-hidden="true">→</span>
            </a>
          </p>

          <h2>Ask a question</h2>
          <p>
            If your leasing report shows something different, I'd like to hear about it.{" "}
            <a href={mailto("Field Notes question")} className="link-quiet font-semibold">
              Email a question for Field Notes
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
