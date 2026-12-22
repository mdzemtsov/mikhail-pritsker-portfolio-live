import { useEffect, useId, useRef, useState } from "react";
import type { Product } from "@/content/v3";

/**
 * Local draft for "The Next Move" and "Think Like an Owner".
 * Three questions: role, decision, desired result. Nothing is stored, sent or
 * submitted anywhere — "Copy" only puts the text on the visitor's clipboard.
 */
export default function MoveDraft({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState("");
  const [decision, setDecision] = useState("");
  const [outcome, setOutcome] = useState("");
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const id = useId();
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) window.setTimeout(() => first.current?.focus(), 0);
  }, [open]);

  const text = [
    `${product.name} · ${product.duration}`,
    "",
    `My role today: ${role || "…"}`,
    `The decision: ${decision || "…"}`,
    `What a good result looks like: ${outcome || "…"}`,
  ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    window.setTimeout(() => setCopied("idle"), 2500);
  };

  const field =
    "w-full border border-rule bg-card/60 px-3 py-2 text-[1rem] text-cream placeholder:text-cream/40";
  const lab = "text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-goldsoft";

  return (
    <div>
      <button
        type="button"
        className={`btn w-full ${product.featured ? "btn-primary" : "btn-outline"}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {product.cta} <span aria-hidden="true">{open ? "−" : "→"}</span>
      </button>

      <div id={id} hidden={!open} className="mt-5 border border-rule bg-cream/[0.03] p-4 md:p-5">
        <p className="text-[0.95rem] text-mutedtext">
          Three short questions. In the real version this note goes to me before we decide whether it’s a fit.
        </p>
        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor={`${id}-role`} className={lab}>
              Your role today
            </label>
            <input
              ref={first}
              id={`${id}-role`}
              className={`mt-1 ${field}`}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Director of operations at a 3,000-unit portfolio"
            />
          </div>
          <div>
            <label htmlFor={`${id}-decision`} className={lab}>
              The decision
            </label>
            <textarea
              id={`${id}-decision`}
              rows={2}
              className={`mt-1 ${field}`}
              value={decision}
              onChange={(e) => setDecision(e.target.value)}
              placeholder="What you’re weighing — a bigger role, a partnership, a business of your own"
            />
          </div>
          <div>
            <label htmlFor={`${id}-outcome`} className={lab}>
              What a good result looks like
            </label>
            <textarea
              id={`${id}-outcome`}
              rows={2}
              className={`mt-1 ${field}`}
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              placeholder="Six months from now, what would make this decision feel right?"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button type="button" className="btn btn-primary btn-small" onClick={copy}>
            Copy my draft
          </button>
          <span aria-live="polite" className="text-[0.9rem] text-mutedtext">
            {copied === "ok" && "Copied to your clipboard."}
            {copied === "fail" && "Couldn’t copy automatically. Select the text and copy it."}
          </span>
        </div>
        <p className="mt-3 text-[0.85rem] text-mutedtext">
          Private preview: nothing is sent, stored or scheduled. A few lines of context are enough.
        </p>
      </div>
    </div>
  );
}
