import { useEffect, useRef, useState } from "react";
import { SQ_SCENARIOS, sqFromHash } from "@/content/v3";

/**
 * "The second question" card (V3). Each option is a native <details name>
 * element, so every answer reads without JavaScript. JS adds scenario tabs,
 * #sq-01… links, a polite live region and focus for "Try a decision".
 * The "one agreement" box lives in component state only — nothing is saved or sent.
 */
let startFn: (() => void) | null = null;

export function startSecondQuestion() {
  startFn?.();
}

export default function SecondQuestion() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [announce, setAnnounce] = useState("");
  const [agreement, setAgreement] = useState("");
  const optionRefs = useRef<Record<string, HTMLElement | null>>({});
  const activeRef = useRef(0);
  activeRef.current = active;

  useEffect(() => {
    setReady(true);
    const fromHash = () => setActive(sqFromHash(window.location.hash));
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    startFn = () => {
      const el = document.getElementById("second-question");
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(
        () => optionRefs.current[`${activeRef.current}-0`]?.querySelector("summary")?.focus({ preventScroll: true }),
        350,
      );
    };
    return () => {
      startFn = null;
    };
  }, []);

  const select = (i: number, moveFocus = false) => {
    setActive(i);
    setAnnounce("");
    if (typeof window !== "undefined" && window.location.hash !== `#${SQ_SCENARIOS[i].id}`) {
      history.replaceState(null, "", `#${SQ_SCENARIOS[i].id}`);
    }
    if (moveFocus) {
      window.setTimeout(() => optionRefs.current[`${i}-0`]?.querySelector("summary")?.focus(), 0);
    }
  };

  return (
    <aside id="second-question" aria-labelledby="second-question-title" className="q-card rounded-3xl p-6 sm:p-8 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow eyebrow-peach" id="second-question-title">
          The second question
        </p>
        <div role="tablist" aria-label="Choose a scenario" className="flex flex-wrap gap-1.5">
          {SQ_SCENARIOS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={i === active}
              aria-controls={item.id}
              tabIndex={i === active ? 0 : -1}
              className="q-tab"
              title={item.short}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  const next = (i + (e.key === "ArrowRight" ? 1 : SQ_SCENARIOS.length - 1)) % SQ_SCENARIOS.length;
                  select(next);
                  document.getElementById(`tab-${SQ_SCENARIOS[next].id}`)?.focus();
                }
              }}
            >
              {item.no} <span className="ml-1.5 hidden sm:inline">{item.short}</span>
            </button>
          ))}
        </div>
      </div>

      {SQ_SCENARIOS.map((item, i) => (
        <div
          key={item.id}
          role="tabpanel"
          id={item.id}
          aria-labelledby={`tab-${item.id}`}
          hidden={ready && i !== active}
          className={`border-t border-slate pt-6 ${i === 0 ? "mt-6" : "mt-10"}`}
        >
          <h3 className="text-[1.55rem] leading-[1.15] md:text-[1.9rem]">
            <span className="sr-only">Scenario {item.no}. </span>
            {item.prompt}
          </h3>

          <ol className="mt-5">
            {item.options.map((opt, j) => (
              <li key={opt.label}>
                <details
                  ref={(el) => {
                    optionRefs.current[`${i}-${j}`] = el;
                  }}
                  name={item.id}
                  className="q-option"
                  onToggle={(e) => {
                    if ((e.currentTarget as HTMLDetailsElement).open) {
                      setAnnounce(`${opt.label} — ${opt.answer}`);
                    }
                  }}
                >
                  <summary>
                    <span>{opt.label}</span>
                    <span aria-hidden="true" className="q-mark">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 pr-6 text-[1.05rem] leading-relaxed text-cream">{opt.answer}</p>
                </details>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-goldsoft">The second question</p>
            <p className="mt-2 font-display text-[1.35rem] italic leading-snug text-cream md:text-[1.5rem]">
              {item.secondQuestion}
            </p>
          </div>

          <details className="q-reveal mt-1">
            <summary>My take on it ↓</summary>
            <p className="pb-5 text-[1rem] leading-relaxed text-cream/90">{item.reveal}</p>
          </details>
        </div>
      ))}

      <div className="mt-6 border-t border-slate pt-6">
        <label htmlFor="sq-agreement" className="text-[0.95rem] text-cream/85">
          Before your next meeting, write down one agreement. For example, who decides when the two of you disagree.
        </label>
        <textarea
          id="sq-agreement"
          rows={2}
          value={agreement}
          onChange={(e) => setAgreement(e.target.value)}
          placeholder="We agree that…"
          className="mt-3 w-full rounded-xl border border-slate bg-transparent px-4 py-3 text-[1rem] text-cream placeholder:text-cream/40"
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[0.85rem] text-cream/60">
          <span>This box lives on your screen only. Nothing is saved or sent.</span>
          {agreement && (
            <button
              type="button"
              onClick={() => setAgreement("")}
              className="font-semibold text-goldsoft underline underline-offset-4"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate pt-4 text-[0.92rem] text-cream/75">
        <span>Illustrative scenarios · Pick a scenario above.</span>
        <a
          href={`#${SQ_SCENARIOS[(active + 1) % SQ_SCENARIOS.length].id}`}
          className="font-semibold text-goldsoft underline underline-offset-4"
          onClick={(e) => {
            e.preventDefault();
            select((active + 1) % SQ_SCENARIOS.length, true);
          }}
        >
          Next scenario <span aria-hidden="true">→</span>
        </a>
      </div>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </aside>
  );
}
