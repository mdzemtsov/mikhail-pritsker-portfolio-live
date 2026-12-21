import { useEffect, useRef, useState } from "react";
import { QUESTIONS, questionFromHash, moveInsNeeded, leadsNeeded, Q1_EXAMPLE } from "@/lib/questions";
import { MoveInsDots } from "@/components/site/V2Figures";
import DraftRequest from "@/components/site/DraftRequest";
import { QUESTION_INVITE } from "@/lib/offers";

/**
 * "The second question" card. Each option is a native <details name> element,
 * so every answer and the full reasoning read without JavaScript. JS adds:
 * question tabs, permanent #q-01/#q-02/#q-03 links, a polite live region,
 * focus for "Try a decision" and the "Next question" link.
 */
let startFn: (() => void) | null = null;

/** Used by the "Try a decision" button: scroll to the card and focus the first option. */
export function startSecondQuestion() {
  startFn?.();
}

export default function SecondQuestion() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [announce, setAnnounce] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLElement | null>>({});
  const activeRef = useRef(0);
  activeRef.current = active;

  useEffect(() => {
    setReady(true);
    const fromHash = () => setActive(questionFromHash(window.location.hash));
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
    if (typeof window !== "undefined" && window.location.hash !== `#${QUESTIONS[i].id}`) {
      history.replaceState(null, "", `#${QUESTIONS[i].id}`);
    }
    if (moveFocus) {
      window.setTimeout(() => optionRefs.current[`${i}-0`]?.querySelector("summary")?.focus(), 0);
    }
  };

  const q = QUESTIONS[active];
  const moveIns = moveInsNeeded(Q1_EXAMPLE.netTarget, Q1_EXAMPLE.moveOuts);
  const leads = leadsNeeded(moveIns, Q1_EXAMPLE.rate);

  return (
    <aside
      ref={cardRef}
      id="second-question"
      aria-labelledby="second-question-title"
      className="q-card p-6 sm:p-8 md:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow eyebrow-peach" id="second-question-title">
          The second question
        </p>
        <div role="tablist" aria-label="Choose a question" className="flex gap-1.5">
          {QUESTIONS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={i === active}
              aria-controls={item.id}
              tabIndex={i === active ? 0 : -1}
              className="q-tab"
              onClick={() => select(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  const next = (i + (e.key === "ArrowRight" ? 1 : QUESTIONS.length - 1)) % QUESTIONS.length;
                  select(next);
                  document.getElementById(`tab-${QUESTIONS[next].id}`)?.focus();
                }
              }}
            >
              {item.no}
            </button>
          ))}
        </div>
      </div>

      {QUESTIONS.map((item, i) => (
        <div
          key={item.id}
          role="tabpanel"
          id={item.id}
          aria-labelledby={`tab-${item.id}`}
          hidden={ready && i !== active}
          className={`border-t border-slate pt-6 ${i === 0 ? "mt-6" : "mt-10"}`}
        >
          <h2 className="text-[1.55rem] leading-[1.15] md:text-[1.9rem]">
            <span className="sr-only">Question {item.no}. </span>
            {item.prompt}
          </h2>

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

          <details className="q-reveal mt-1">
            <summary>Show me the reasoning ↓</summary>
            <div className="pb-5 text-[1rem] leading-relaxed text-cream/90">
              {item.id === "q-01" && <MoveInsDots />}
              <p>{item.reveal}</p>
              {item.id === "q-01" && (
                <p className="mt-3 text-[0.92rem] text-cream/75">
                  The {leads} figure assumes no existing pipeline and comparable timing: {moveIns} move-ins at a{" "}
                  {Math.round(Q1_EXAMPLE.rate * 100)}% lead-to-move-in rate.
                </p>
              )}
              {item.link && (
                <p className="mt-4">
                  <a href={item.link.href} className="font-semibold text-peach underline underline-offset-4">
                    {item.link.label} <span aria-hidden="true">→</span>
                  </a>
                </p>
              )}
              {QUESTION_INVITE[item.id] && (
                <div className="mt-6 border-t border-slate pt-4">
                  <p className="mb-2 text-[0.92rem] text-cream/80">Have a decision like this one?</p>
                  <DraftRequest
                    offer={QUESTION_INVITE[item.id].offer}
                    variant="dark"
                    label={QUESTION_INVITE[item.id].label}
                  />
                </div>
              )}
            </div>
          </details>
        </div>
      ))}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate pt-4 text-[0.92rem] text-cream/75">
        <span>Illustrative scenario · Pick a question above.</span>
        <a
          href={`#${QUESTIONS[(active + 1) % QUESTIONS.length].id}`}
          className="font-semibold text-peach underline underline-offset-4"
          onClick={(e) => {
            e.preventDefault();
            select((active + 1) % QUESTIONS.length, true);
          }}
        >
          Next question <span aria-hidden="true">→</span>
        </a>
      </div>

      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </aside>
  );
}
