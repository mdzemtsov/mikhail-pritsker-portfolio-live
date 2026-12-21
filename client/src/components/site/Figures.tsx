import { compareLeases, formatCents, formatMoney, type LeaseValue } from "@/lib/lease";
import { NOTE_PATH } from "@/content/field-notes";
import MonthlyScheduleChart from "@/components/site/MonthlyScheduleChart";

const LEASE_A: LeaseValue = { rent: 2000, freeMonths: 2, termMonths: 12 };
const LEASE_B: LeaseValue = { rent: 1700, freeMonths: 0, termMonths: 12 };

/** Type-led hero graphic: the original lease comparison. */
export function LeaseComparisonFigure({ linkToNote }: { linkToNote: boolean }) {
  const d = compareLeases(LEASE_A, LEASE_B);
  return (
    <figure className="rounded-sm border border-rule bg-card p-5 md:p-7">
      <p className="eyebrow">Illustrative lease terms</p>
      <p className="mt-3 font-display text-[1.6rem] leading-tight text-ink md:text-[1.85rem]">
        Would you sign the $2,000 lease?
      </p>
      <p className="mt-2 text-[0.98rem] text-mutedtext">
        Same unit. Twelve months. Two ways to price the deal.
      </p>
      <MonthlyScheduleChart
        compact
        rows={[
          { label: "Lease A", lease: LEASE_A },
          { label: "Lease B", lease: LEASE_B },
        ]}
      />
      <dl className="mt-2 grid grid-cols-2 gap-4 border-t border-rule pt-4 text-[0.95rem]">
        <div>
          <dt className="font-semibold text-ink">Lease A</dt>
          <dd className="tnum text-ink">
            {formatMoney(d.a.total)} total
            <span className="block text-mutedtext">{formatCents(d.a.effectiveMonthly)} a month effective</span>
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Lease B</dt>
          <dd className="tnum text-ink">
            {formatMoney(d.b.total)} total
            <span className="block text-mutedtext">{formatCents(d.b.effectiveMonthly)} a month effective</span>
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-[0.98rem] text-ink">
        Over the year, Lease B brings {formatCents(d.difference)} more — before move-in timing.
      </p>
      {linkToNote && (
        <p className="mt-4">
          <a href={NOTE_PATH("what-is-the-lease-worth")} className="link-quiet font-semibold">
            Try the calculator
          </a>
        </p>
      )}
    </figure>
  );
}

type Ownership = "built" | "shared";

interface Stage {
  title: string;
  body: string;
  ownership: Ownership;
}

export const FOXRIDGE_STAGES: Stage[] = [
  {
    title: "Broker coverage",
    body: "Relationships with brokers in target markets, so the pipeline is broad before anything is underwritten.",
    ownership: "built",
  },
  {
    title: "Screening",
    body: "A first test against the investment criteria. Most opportunities stop here.",
    ownership: "built",
  },
  {
    title: "Underwriting review",
    body: "Assumptions are tested and challenged before anything goes to a capital partner.",
    ownership: "built",
  },
  {
    title: "Capital partner decision",
    body: "Shared with partners: thresholds and the way decisions will be made are agreed in advance.",
    ownership: "shared",
  },
  {
    title: "Operating oversight",
    body: "After closing, performance is monitored and reported to partners and lenders.",
    ownership: "shared",
  },
];

/** Acquisition flow diagram for /work/foxridge. The ordered list is the text equivalent. */
export function FoxRidgeFlow() {
  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-4 w-6 border-l-4 border-teal bg-mist" />
          Process I helped build
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-4 w-6 border-l-4 border-dashed border-ink bg-card" />
          Shared with partners
        </span>
      </div>
      <ol className="mt-5 grid gap-3 md:grid-cols-5 md:gap-2">
        {FOXRIDGE_STAGES.map((s, i) => (
          <li
            key={s.title}
            className={`rounded-sm p-4 ${
              s.ownership === "built"
                ? "border-l-4 border-teal bg-mist"
                : "border border-dashed border-ink bg-card"
            }`}
          >
            <p className="text-[0.8rem] font-semibold tracking-[0.08em] text-mutedtext">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 font-display text-[1.15rem] font-semibold leading-snug text-ink">{s.title}</p>
            <p className="mt-2 text-[0.95rem] leading-snug text-ink/85">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const LAND_FRAMEWORK = [
  {
    row: "Timing of proceeds",
    sale: "Cash at closing. No further upside from the land.",
    jv: "Little or nothing at signing. Proceeds come over years as parcels are developed or sold.",
  },
  {
    row: "Control",
    sale: "The owner leaves the deal. Decisions move to the buyer.",
    jv: "The owner keeps a stake and some decision rights.",
  },
  {
    row: "Development obligations",
    sale: "The buyer carries entitlement, utilities and construction.",
    jv: "The owner may share entitlement work, infrastructure funding and timing.",
  },
  {
    row: "Risk",
    sale: "Mostly price risk. Little execution risk after closing.",
    jv: "Execution, market and partner risk stay with the owner for longer.",
  },
] as const;

/** Sale vs homebuilder JV comparison. A framework, not a specific transaction. */
export function LandFramework() {
  return (
    <div className="overflow-x-auto">
      <table className="data-table min-w-[640px]">
        <caption>
          A framework for comparing a sale with a homebuilder joint venture, not a description of a specific
          transaction.
        </caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Question</span>
            </th>
            <th scope="col">Sell the land</th>
            <th scope="col">Homebuilder joint venture</th>
          </tr>
        </thead>
        <tbody>
          {LAND_FRAMEWORK.map((r) => (
            <tr key={r.row}>
              <th scope="row">{r.row}</th>
              <td>{r.sale}</td>
              <td>{r.jv}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
