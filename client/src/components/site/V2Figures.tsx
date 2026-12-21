import { moveInsNeeded, leadsNeeded, Q1_EXAMPLE } from "@/lib/questions";

const NET = Q1_EXAMPLE.netTarget; // 10
const OUT = Q1_EXAMPLE.moveOuts; // 12
const MOVE_INS = moveInsNeeded(NET, OUT); // 22

const INK = "#132f30";
const VERM = "#ad381c";
const MIST = "#b7c5ba";
const RULE = "#d9d4c5";
const SERIF = "'Source Serif 4 Variable', Georgia, serif";
const SANS = "'Source Sans 3 Variable', Arial, sans-serif";

/** 22 squares: 12 hatched replacements, 10 solid net gain. Text equivalents included. */
export function MoveInsDots() {
  return (
    <figure className="mb-5">
      <div className="dots" aria-hidden="true">
        {Array.from({ length: MOVE_INS }).map((_, i) => (
          <i key={i} className={i >= OUT ? "gain" : undefined} />
        ))}
      </div>
      <p className="sr-only">
        Twenty-two squares. The first {OUT}, hatched, stand for move-ins that replace residents who leave. The last{" "}
        {NET}, solid orange, are the net gain of occupied apartments.
      </p>
      <figcaption className="text-[0.92rem] text-cream/85">
        <span>
          <span className="swatch repl" aria-hidden="true" />
          {OUT} replacements
        </span>
        <span aria-hidden="true"> + </span>
        <span>
          <span className="swatch gain" aria-hidden="true" />
          {NET} net gain
        </span>
        <span aria-hidden="true"> = </span>
        <strong className="font-semibold text-cream">{MOVE_INS} move-ins</strong>
      </figcaption>
    </figure>
  );
}

/** Annotated investment memo with three margin questions. Illustrative text only. */
export function MemoAnnotated() {
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-labelledby="memo-title memo-desc"
      className="h-auto w-full"
      fontFamily={SANS}
    >
      <title id="memo-title">An investment memo with three margin questions</title>
      <desc id="memo-desc">
        An illustrative one-page memo lists purchase price, rent assumptions, renovation scope and exit. Three
        margin questions point at the rows: What has to go right? What can we control? Who decides?
      </desc>
      <defs>
        <pattern id="memo-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#ebe6d8" />
          <line x1="0" y1="0" x2="0" y2="6" stroke={MIST} strokeWidth="2" />
        </pattern>
      </defs>
      {/* sheet */}
      <g transform="rotate(-1.5 375 215)">
        <rect x="255" y="40" width="240" height="350" fill="#fffcf5" stroke={INK} strokeWidth="1.5" />
        <text x="275" y="72" fontFamily={SERIF} fontSize="17" fill={INK}>
          Investment memo
        </text>
        <text x="275" y="90" fontSize="11" fill="#4f625f">
          Illustrative page · fictional data
        </text>
        <line x1="275" y1="102" x2="475" y2="102" stroke={INK} strokeWidth="1" />
        {[
          ["Purchase price", 130],
          ["Rent assumptions", 175],
          ["Renovation scope", 220],
          ["Operating budget", 265],
          ["Exit", 310],
        ].map(([label, y], i) => (
          <g key={String(label)}>
            <text x="275" y={Number(y)} fontSize="12.5" fontWeight="600" fill={INK}>
              {label}
            </text>
            <line x1="275" y1={Number(y) + 8} x2="475" y2={Number(y) + 8} stroke={MIST} strokeWidth="1" />
            <rect x="275" y={Number(y) + 12} width={70 + (i * 23) % 90} height="6" fill="url(#memo-hatch)" />
          </g>
        ))}
      </g>
      {/* margin questions */}
      {[
        ["What has to go right?", 130, 112],
        ["What can we control?", 220, 212],
        ["Who decides?", 310, 322],
      ].map(([q, yRow, yText]) => (
        <g key={String(q)}>
          <text x="30" y={Number(yText)} fontFamily={SERIF} fontSize="17" fill={INK}>
            {q}
          </text>
          <path
            d={`M 32 ${Number(yText) + 8} C 120 ${Number(yText) + 8}, 190 ${Number(yRow) + 16}, 253 ${Number(yRow) + 16}`}
            fill="none"
            stroke={VERM}
            strokeWidth="1.4"
          />
          <circle cx={253} cy={Number(yRow) + 16} r="3" fill={VERM} />
        </g>
      ))}
      {/* handwritten-style mark */}
      <g transform="rotate(-8 505 120)">
        <text x="505" y="120" fontFamily={SERIF} fontStyle="italic" fontSize="17" fill={VERM} textAnchor="middle">
          pass first
        </text>
        <path d="M 468 130 q 37 9 74 -2" fill="none" stroke={VERM} strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/** Sample reporting row. Fictional data; all scale figures belong to Tempo copy, not this table. */
export function ReportingRow() {
  return (
    <svg
      viewBox="0 0 560 330"
      role="img"
      aria-labelledby="row-title row-desc"
      className="h-auto w-full"
      fontFamily={SANS}
    >
      <title id="row-title">A sample monthly reporting row</title>
      <desc id="row-desc">
        Fictional reporting row with columns Metric, Variance, Next action, Owner and Review date. One entry:
        economic occupancy, 3.1 points below plan, re-walk the vacant units, property manager lead, 12 February.
      </desc>
      <rect x="10" y="10" width="540" height="310" fill="#fffcf5" stroke={INK} strokeWidth="1.5" />
      <text x="28" y="40" fontFamily={SERIF} fontSize="17" fill={INK}>
        Monthly review · one row
      </text>
      <text x="28" y="58" fontSize="11" fill="#4f625f">
        Illustrative reporting format · fictional data
      </text>
      {(() => {
        const cols = [
          ["Metric", 28, 150],
          ["Variance", 168, 100],
          ["Next action", 265, 130],
          ["Owner", 398, 60],
          ["Review date", 458, 70],
        ] as const;
        return (
          <g>
            {cols.map(([h, x, w]) => (
              <text key={h} x={x} y={88} fontSize="10.5" fontWeight="700" letterSpacing="0.8" fill={VERM}>
                {h.toUpperCase()}
              </text>
            ))}
            <line x1="28" y1="96" x2="532" y2="96" stroke={INK} strokeWidth="1.2" />
            {["Economic occupancy", "−3.1 pts vs plan", "Re-walk vacant units", "PM lead", "12 Feb"].map((v, i) => (
              <text
                key={v}
                x={cols[i][1]}
                y={122}
                fontSize="12.5"
                fontWeight={i === 0 ? 600 : 400}
                fill={i === 1 ? VERM : INK}
              >
                {v}
              </text>
            ))}
            <line x1="28" y1="136" x2="532" y2="136" stroke={RULE} strokeWidth="1" />
          </g>
        );
      })()}
      {/* decision mark */}
      <g>
        <text x="28" y="178" fontFamily={SERIF} fontSize="16" fill={INK}>
          Leave the review with:
        </text>
        {[
          ["a decision", 196],
          ["a name", 230],
          ["a date", 264],
        ].map(([t, y]) => (
          <g key={String(t)}>
            <path d={`M 40 ${Number(y) + 5} l 5 6 l 10 -13`} fill="none" stroke={VERM} strokeWidth="2" />
            <text x="64" y={Number(y)} fontSize="14" fill={INK}>
              {t}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Parcel diagram: one parcel splitting into a sale and a joint venture. Conceptual illustration. */
export function ParcelSplit() {
  return (
    <svg
      viewBox="0 0 560 360"
      role="img"
      aria-labelledby="parcel-title parcel-desc"
      className="h-auto w-full"
      fontFamily={SANS}
    >
      <title id="parcel-title">One land parcel, two routes</title>
      <desc id="parcel-desc">
        Conceptual illustration: a single parcel splits into two paths. Sale: cash today, the owner leaves. Joint
        venture: share of the finished project, shared decisions, more capital and time at risk.
      </desc>
      <defs>
        <pattern id="parcel-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#ebe6d8" />
          <line x1="0" y1="0" x2="0" y2="7" stroke={MIST} strokeWidth="2.5" />
        </pattern>
      </defs>
      {/* parcel */}
      <polygon points="30,60 170,40 200,150 120,230 30,200" fill="url(#parcel-hatch)" stroke={INK} strokeWidth="1.5" />
      <text x="112" y="140" fontFamily={SERIF} fontSize="16" fill={INK} textAnchor="middle">
        Land
      </text>
      <text x="112" y="158" fontSize="11" fill="#4f625f" textAnchor="middle">
        the owner’s parcel
      </text>
      <path d="M 205 135 C 240 135, 250 90, 285 90" fill="none" stroke={INK} strokeWidth="1.4" />
      <path d="M 205 135 C 240 135, 250 250, 285 250" fill="none" stroke={INK} strokeWidth="1.4" />
      {/* sale */}
      <g>
        <rect x="290" y="45" width="245" height="95" fill="#fffcf5" stroke={INK} strokeWidth="1.5" />
        <text x="306" y="74" fontFamily={SERIF} fontSize="18" fill={INK}>
          Sale
        </text>
        {["Cash today", "The owner leaves", "Price set by the offer"].map((t, i) => (
          <text key={t} x="306" y={96 + i * 17} fontSize="12.5" fill="#4f625f">
            {t}
          </text>
        ))}
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={505} cy={72 + i * 20} r="7" fill="none" stroke={VERM} strokeWidth="1.6" />
        ))}
      </g>
      {/* joint venture */}
      <g>
        <rect x="290" y="205" width="245" height="110" fill="#fffcf5" stroke={INK} strokeWidth="1.5" />
        <text x="306" y="234" fontFamily={SERIF} fontSize="18" fill={INK}>
          Joint venture
        </text>
        {["Share of the finished project", "Shared decisions", "More capital and time at risk"].map((t, i) => (
          <text key={t} x="306" y={256 + i * 17} fontSize="12.5" fill="#4f625f">
            {t}
          </text>
        ))}
        <polygon points="470,225 505,225 505,260 470,260" fill="url(#parcel-hatch)" stroke={VERM} strokeWidth="1.6" />
        <polygon points="482,237 517,237 517,272 482,272" fill="#f6f3ea" stroke={VERM} strokeWidth="1.6" />
      </g>
      <text x="30" y="300" fontSize="11" fill="#4f625f">
        Conceptual illustration · no specific transaction
      </text>
    </svg>
  );
}

/** Small original line drawing: a guitar pick on a hockey rink diagram. */
export function GuitarPickRink() {
  return (
    <svg viewBox="0 0 260 170" role="img" aria-labelledby="rink-title" className="h-auto w-full" fontFamily={SANS}>
      <title id="rink-title">Line drawing of a guitar pick resting on a hockey rink diagram</title>
      <rect x="10" y="10" width="240" height="150" rx="34" fill="none" stroke={INK} strokeWidth="1.4" />
      <line x1="130" y1="10" x2="130" y2="160" stroke={VERM} strokeWidth="1.2" />
      <circle cx="130" cy="85" r="22" fill="none" stroke={INK} strokeWidth="1.2" />
      {[
        [58, 50],
        [202, 50],
        [58, 120],
        [202, 120],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="14" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="3 3" />
      ))}
      <g transform="rotate(-18 130 85)">
        <path d="M 130 58 C 152 58, 158 74, 152 92 C 148 104, 140 114, 130 116 C 120 114, 112 104, 108 92 C 102 74, 108 58, 130 58 Z" fill="#fffcf5" stroke={VERM} strokeWidth="1.8" />
        <line x1="130" y1="76" x2="130" y2="100" stroke={VERM} strokeWidth="1.2" />
        <line x1="122" y1="80" x2="138" y2="80" stroke={VERM} strokeWidth="1.2" />
      </g>
      <text x="130" y="150" fontSize="10.5" fill="#4f625f" textAnchor="middle">
        pick · rink
      </text>
    </svg>
  );
}

export const Q1_LEADS = leadsNeeded(MOVE_INS, Q1_EXAMPLE.rate);
