import { useState } from "react";

/**
 * My AI Lab — teaching demo on synthetic numbers. No API, no real data,
 * no underwriting product. "Check the numbers" reveals the arithmetic locally.
 */
const EX = {
  units: 100,
  occupied: 95,
  rent: 2000,
  concessions: 10000,
  unpaid: 6000,
};
const potential = EX.units * EX.rent; // 200,000
const occupiedRent = EX.occupied * EX.rent; // 190,000
const billed = occupiedRent - EX.concessions; // 180,000
const collected = billed - EX.unpaid; // 174,000
const fmt = (n: number) => "$" + n.toLocaleString("en-US");
const pct = (n: number) => ((n / potential) * 100).toFixed(0) + "%";

export default function AiLab() {
  const [open, setOpen] = useState(false);

  return (
    <div id="ai-lab" className="reveal mt-20 scroll-mt-28 border-t border-rule pt-12" aria-labelledby="ai-lab-title">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow">Notes · My AI Lab</p>
          <h3 id="ai-lab-title" className="mt-5 text-[2.2rem] leading-tight md:text-[2.8rem]">
            Would you <span className="display-italic">trust this AI summary?</span>
          </h3>
          <p className="mt-5 max-w-[40ch] text-cream/70">
            A property manager pastes a rent roll and asks the assistant for the highlights. One click on “Check the
            numbers” shows what the headline leaves out.
          </p>
          <p className="mt-6 text-[0.85rem] text-cream/60">
            Teaching demo on synthetic numbers. No API calls, no real data — and nothing here is an underwriting
            service for sale.
          </p>
        </div>

        <div className="rounded-3xl border border-rule bg-card/60 p-6 md:p-8">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/60 font-display text-[0.85rem] italic text-goldsoft"
            >
              AI
            </span>
            <div className="rounded-2xl rounded-tl-md bg-cream/[0.04] px-5 py-4">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream/55">AI highlights</p>
              <p className="mt-1 font-display text-[1.6rem] leading-snug text-cream md:text-[1.8rem]">
                Property is 95% occupied. Rent collections look strong.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="btn btn-primary btn-small"
              aria-expanded={open}
              aria-controls="ai-lab-numbers"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Hide the numbers" : "Check the numbers"} <span aria-hidden="true">{open ? "−" : "→"}</span>
            </button>
            <span className="text-[0.85rem] text-cream/55">Synthetic example · March rent roll · 100 units</span>
          </div>

          <div id="ai-lab-numbers" hidden={!open} className="mt-6 border-t border-rule pt-6">
            <table className="w-full text-[0.98rem]">
              <caption className="sr-only">Same month, three different answers</caption>
              <tbody className="divide-y divide-[var(--rule)]">
                {[
                  ["Units", "100"],
                  ["Occupied", "95"],
                  ["Monthly rent per unit", fmt(EX.rent)],
                  ["Potential rent · 100 × $2,000", fmt(potential)],
                  ["Rent on occupied units · 95 × $2,000", fmt(occupiedRent)],
                  ["Concessions", "−" + fmt(EX.concessions)],
                  ["Billed", fmt(billed)],
                  ["Unpaid after concessions", "−" + fmt(EX.unpaid)],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <td className="py-2 pr-4 text-cream/75">{k}</td>
                    <td className="py-2 text-right font-semibold tabular-nums text-cream">{v}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 pr-4 font-semibold text-cream">Collected</td>
                  <td className="py-2 text-right font-display text-[1.25rem] tabular-nums gold-text">{fmt(collected)}</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["95%", "occupied", `${EX.occupied} ÷ ${EX.units}`],
                [Math.round((collected / occupiedRent) * 100) + "%", "of occupied rent collected", `${fmt(collected)} ÷ ${fmt(occupiedRent)}`],
                [Math.round((collected / potential) * 100) + "%", "of potential rent collected", `${fmt(collected)} ÷ ${fmt(potential)}`],
              ].map(([big, label, calc]) => (
                <div key={label} className="rounded-2xl border border-rule p-4">
                  <p className="font-display text-[1.5rem] leading-none text-goldsoft">{big}</p>
                  <p className="mt-2 text-[0.85rem] text-cream/75">{label}</p>
                  <p className="mt-1 text-[0.78rem] tabular-nums text-cream/55">{calc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-goldsoft">Same month, three answers</p>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-cream/80">
                  The headline changes with the denominator. 95 ÷ 100 is physical occupancy. $174,000 ÷ $190,000 is the
                  share of occupied rent collected (about 92%). $174,000 ÷ $200,000 is what an owner would see: 13% of
                  the rent roll never arrived, because five units sat empty, $10,000 went to concessions and $6,000 was
                  never paid.
                </p>
              </div>
              <div>
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-goldsoft">What I’d ask the manager</p>
                <ul className="mt-3 space-y-2 text-[0.98rem] text-cream/80">
                  <li>Are those five vacant units leased, on notice or simply empty?</li>
                  <li>Are the concessions one-time move-in deals or recurring on the lease?</li>
                  <li>Is the $6,000 one tenant or twenty — and how old is it?</li>
                  <li>What did the same report show last month?</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
