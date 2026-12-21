import { formatMoney, type LeaseValue } from "@/lib/lease";

interface Row {
  label: string;
  lease: LeaseValue;
}

/**
 * Two-row monthly cash schedule (free months first).
 * Pure SVG so it renders identically on the server and after hydration.
 */
export default function MonthlyScheduleChart({ rows, compact = false }: { rows: Row[]; compact?: boolean }) {
  const maxMonths = Math.max(...rows.map((r) => r.lease.termMonths), 1);
  const maxRent = Math.max(...rows.map((r) => r.lease.rent), 1);
  const step = compact ? 24 : maxMonths <= 12 ? 40 : 30;
  const barW = compact ? 17 : maxMonths <= 12 ? 30 : 22;
  const left = 74;
  const width = Math.max(320, left + maxMonths * step + 12);
  const top = 26;
  const plotH = compact ? 96 : 130;
  const baseline = top + plotH;
  const rowGap = 64;
  const height = baseline + rows.length * rowGap + 22;
  const showValues = maxMonths <= 14;

  const alt = rows
    .map(({ label, lease }) => {
      const paid = lease.termMonths - lease.freeMonths;
      const parts = [
        lease.freeMonths > 0
          ? `${lease.freeMonths} month${lease.freeMonths === 1 ? "" : "s"} at $0`
          : null,
        paid > 0 ? `${paid} month${paid === 1 ? "" : "s"} at ${formatMoney(lease.rent)}` : null,
      ].filter(Boolean);
      return `${label}: ${parts.join(", then ")}.`;
    })
    .join(" ");

  return (
    <figure className="mt-6">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label={`Illustrative lease terms, monthly rent paid by month. ${alt}`}
        className="block h-auto"
        style={{ maxWidth: width }}
      >
        {rows.map(({ label, lease }, ri) => {
          const yBase = baseline + ri * rowGap;
          return (
            <g key={label}>
              <text x={0} y={yBase - 8} fontSize="15" fontWeight="600" fill="#16252b" fontFamily="Source Sans 3 Variable, Arial, sans-serif">
                {label}
              </text>
              <line x1={left - 8} x2={width - 8} y1={yBase} y2={yBase} stroke="#16252b" strokeWidth="1" />
              {Array.from({ length: lease.termMonths }, (_, i) => {
                const month = i + 1;
                const free = month <= lease.freeMonths;
                const h = free ? plotH * 0.18 : Math.max(4, (lease.rent / maxRent) * plotH);
                const x = left + i * step;
                return (
                  <g key={month}>
                    <rect
                      x={x}
                      y={yBase - h}
                      width={barW}
                      height={h}
                      fill={free ? "#F8F6F0" : "#14574F"}
                      stroke={free ? "#14574F" : "#14574F"}
                      strokeWidth="1.5"
                      strokeDasharray={free ? "3 3" : undefined}
                    />
                    {showValues && month === lease.freeMonths + 1 && (
                      <text x={x + barW / 2} y={yBase - h - 5} fontSize="11.5" textAnchor="middle" fill="#16252b" fontFamily="Source Sans 3 Variable, Arial, sans-serif" className="tnum">
                        {formatMoney(lease.rent)}
                      </text>
                    )}
                    {showValues && free && month === 1 && (
                      <text x={x + barW / 2} y={yBase - h - 5} fontSize="11.5" textAnchor="middle" fill="#16252b" fontFamily="Source Sans 3 Variable, Arial, sans-serif">
                        free
                      </text>
                    )}
                    {(maxMonths <= 12 || (month - 1) % 3 === 0) && (
                      <text x={x + barW / 2} y={yBase + 15} fontSize="11" textAnchor="middle" fill="#4e5b60" fontFamily="Source Sans 3 Variable, Arial, sans-serif" className="tnum">
                        {month}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
        <text x={0} y={14} fontSize="12" fill="#4e5b60" fontFamily="Source Sans 3 Variable, Arial, sans-serif">
          Month →
        </text>
      </svg>
      <figcaption className="mt-3 text-sm text-mutedtext">
        Illustrative lease terms. Each bar is the rent paid in one month; dashed bars are free months.
      </figcaption>
    </figure>
  );
}
