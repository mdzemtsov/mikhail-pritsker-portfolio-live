import { useEffect, useId, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { buildDraft, offerById, type OfferId } from "@/lib/offers";

/**
 * Inline "draft your request" block. Opens below the trigger, never as a popup.
 * The draft (subject, context, question) is local: nothing is stored, uploaded
 * or sent. "Copy draft" copies the text; the email link only opens the visitor's
 * own mail app with the text prefilled — they decide whether to send it.
 */
export default function DraftRequest({
  offer,
  variant = "light",
  label,
}: {
  offer: OfferId;
  variant?: "light" | "dark";
  label?: string;
}) {
  const o = offerById(offer);
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState(o.draft.subject);
  const [context, setContext] = useState(o.draft.context);
  const [question, setQuestion] = useState(o.draft.question);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const panelId = useId();
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) window.setTimeout(() => firstField.current?.focus(), 0);
  }, [open]);

  const text = buildDraft(o, { subject, context, question });
  const dark = variant === "dark";
  const field = dark
    ? "w-full border border-slate bg-transparent px-3 py-2 text-[1rem] text-cream placeholder:text-cream/50"
    : "w-full border border-input bg-card px-3 py-2 text-[1rem] text-ink placeholder:text-slate";
  const lab = dark ? "text-[0.85rem] font-bold uppercase tracking-wider text-peach" : "text-[0.85rem] font-bold uppercase tracking-wider text-vermilion";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    window.setTimeout(() => setCopied("idle"), 2500);
  };

  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${context}\n\n${question}`)}`;

  return (
    <div>
      <button
        type="button"
        className={dark ? "font-semibold text-peach underline underline-offset-4" : "link-quiet font-semibold text-left"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        {label ?? o.cta} <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={`mt-4 border p-4 md:p-5 ${dark ? "border-slate bg-ink/60" : "border-ink bg-card shadow-[6px_6px_0_#d9d4c5]"}`}
      >
        <p className={dark ? "text-[0.95rem] text-cream/85" : "text-[0.95rem] text-mutedtext"}>
          Draft your note to Mikhail below. Edit anything. Nothing is sent from this site.
        </p>
        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor={`${panelId}-s`} className={lab}>
              Subject
            </label>
            <input ref={firstField} id={`${panelId}-s`} className={`mt-1 ${field}`} value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          <div>
            <label htmlFor={`${panelId}-c`} className={lab}>
              Context
            </label>
            <textarea id={`${panelId}-c`} rows={2} className={`mt-1 ${field}`} value={context} onChange={(e) => setContext(e.target.value)} />
          </div>
          <div>
            <label htmlFor={`${panelId}-q`} className={lab}>
              Question
            </label>
            <textarea id={`${panelId}-q`} rows={2} className={`mt-1 ${field}`} value={question} onChange={(e) => setQuestion(e.target.value)} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button type="button" className="btn btn-primary btn-small" onClick={copy}>
            Copy draft
          </button>
          <a href={mail} className={dark ? "font-semibold text-peach underline underline-offset-4" : "link-quiet font-semibold"}>
            Open in your email app
          </a>
          <span aria-live="polite" className={dark ? "text-[0.9rem] text-cream/80" : "text-[0.9rem] text-mutedtext"}>
            {copied === "ok" && "Draft copied."}
            {copied === "fail" && "Couldn’t copy automatically. Select the text and copy it."}
          </span>
        </div>
        <p className={dark ? "mt-3 text-[0.85rem] text-cream/70" : "mt-3 text-[0.85rem] text-mutedtext"}>
          Anonymized examples are enough. Please don’t send confidential documents by email.
        </p>
      </div>
    </div>
  );
}
