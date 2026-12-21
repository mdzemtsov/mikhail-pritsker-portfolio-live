import { useState } from "react";
import {
  DEFAULT_A,
  DEFAULT_B,
  compareLeases,
  formatCents,
  formatMoney,
  parseLease,
  type Leader,
  type LeaseErrors,
  type LeaseField,
  type LeaseInput,
} from "@/lib/lease";
import MonthlyScheduleChart from "@/components/site/MonthlyScheduleChart";
import { NOTE_PATH } from "@/content/field-notes";

function Field({
  id,
  label,
  value,
  onChange,
  error,
  step,
  kind,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  step: string;
  kind: "money" | "months";
}) {
  const errId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        {kind === "money" && (
          <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-mutedtext">
            $
          </span>
        )}
        <input
          id={id}
          className={`field-input tnum ${kind === "money" ? "pl-6" : ""}`}
          type="number"
          inputMode={kind === "money" ? "decimal" : "numeric"}
          min={0}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
        />
      </div>
      {error && (
        <p id={errId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

function LeaseFieldset({
  name,
  input,
  setInput,
  errors,
  prefix,
}: {
  name: string;
  input: LeaseInput;
  setInput: (v: LeaseInput) => void;
  errors: LeaseErrors | null;
  prefix: string;
}) {
  return (
    <fieldset className="rounded-sm border border-rule bg-card p-4 md:p-5">
      <legend className="px-1 font-display text-lg font-semibold text-ink">{name}</legend>
      <div className="grid gap-4">
        <Field
          id={`${prefix}-rent`}
          label="Monthly rent"
          value={input.rent}
          onChange={(v) => setInput({ ...input, rent: v })}
          error={errors?.rent}
          step="0.01"
          kind="money"
        />
        <div className="grid grid-cols-2 gap-4">
          <Field
            id={`${prefix}-free`}
            label="Free months"
            value={input.free}
            onChange={(v) => setInput({ ...input, free: v })}
            error={errors?.free}
            step="1"
            kind="months"
          />
          <Field
            id={`${prefix}-term`}
            label="Term (months)"
            value={input.term}
            onChange={(v) => setInput({ ...input, term: v })}
            error={errors?.term}
            step="1"
            kind="months"
          />
        </div>
      </div>
    </fieldset>
  );
}

const errs = (r: ReturnType<typeof parseLease>): LeaseErrors | null => (r.ok ? null : r.errors);

export default function LeaseCalculator({ variant = "full" }: { variant?: "full" | "compact" }) {
  // Deterministic id prefix: must be identical on the server and after hydration.
  const uid = variant === "compact" ? "calc-home" : "calc-note";
  const [a, setA] = useState<LeaseInput>(DEFAULT_A);
  const [b, setB] = useState<LeaseInput>(DEFAULT_B);
  const [choice, setChoice] = useState<Leader | null>(null);

  const pa = parseLease(a);
  const pb = parseLease(b);
  const cmp = pa.ok && pb.ok ? compareLeases(pa.value, pb.value) : null;
  const compact = variant === "compact";

  const diffText =
    cmp &&
    (cmp.leader === "tie"
      ? "Both leases pay the same over the term."
      : cmp.leader === "b"
        ? `Over the term, Lease B brings ${formatCents(Math.abs(cmp.difference))} more than Lease A.`
        : `Over the term, Lease A brings ${formatCents(Math.abs(cmp.difference))} more than Lease B.`);

  const reset = () => {
    setA(DEFAULT_A);
    setB(DEFAULT_B);
    setChoice(null);
  };

  const d0 = compareLeases(
    { rent: Number(DEFAULT_A.rent), freeMonths: Number(DEFAULT_A.free), termMonths: Number(DEFAULT_A.term) },
    { rent: Number(DEFAULT_B.rent), freeMonths: Number(DEFAULT_B.free), termMonths: Number(DEFAULT_B.term) },
  );

  return (
    <div className={`rounded-sm border border-rule bg-paper ${compact ? "p-4 md:p-5" : "p-5 md:p-7"}`}>
      <noscript>
        <p className="mb-4 rounded-sm bg-mist p-3 text-[0.95rem]">
          JavaScript is off, so the inputs can't be changed. With the default terms: Lease A pays{" "}
          {formatMoney(d0.a.total)} over 12 months ({formatCents(d0.a.effectiveMonthly)} a month effective). Lease B
          pays {formatMoney(d0.b.total)} over 12 months ({formatCents(d0.b.effectiveMonthly)} a month effective). Lease B
          brings {formatCents(d0.difference)} more over the year.
        </p>
      </noscript>

      <div className="grid gap-4 md:grid-cols-2">
        <LeaseFieldset name="Lease A" input={a} setInput={setA} errors={errs(pa)} prefix={`${uid}-a`} />
        <LeaseFieldset name="Lease B" input={b} setInput={setB} errors={errs(pb)} prefix={`${uid}-b`} />
      </div>

      <div className="mt-6">
        <p id={`${uid}-q`} className={`font-display text-ink ${compact ? "text-lg" : "text-xl md:text-2xl"}`}>
          Which lease would you sign?
        </p>
        <div className="mt-3 flex flex-wrap gap-3" role="group" aria-labelledby={`${uid}-q`}>
          {(["a", "b"] as const).map((k) => (
            <button
              key={k}
              type="button"
              className={`btn ${choice === k ? "btn-primary" : "btn-secondary"}`}
              aria-pressed={choice === k}
              onClick={() => setChoice(k)}
            >
              Lease {k.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="mt-5 rounded-sm border-l-4 border-teal bg-mist/60 p-4 text-[0.98rem] md:text-base">
        {cmp ? (
          <>
            <p className="tnum">
              <strong>Lease A:</strong> {formatMoney(cmp.a.total)} over {pa.ok ? pa.value.termMonths : ""} months —{" "}
              {formatCents(cmp.a.effectiveMonthly)} a month effective.
            </p>
            <p className="tnum">
              <strong>Lease B:</strong> {formatMoney(cmp.b.total)} over {pb.ok ? pb.value.termMonths : ""} months —{" "}
              {formatCents(cmp.b.effectiveMonthly)} a month effective.
            </p>
            {pa.ok && pb.ok && pa.value.termMonths !== pb.value.termMonths && (
              <p className="mt-2">
                The two leases have different terms. The totals cover the full term of each lease, not the same period.
              </p>
            )}
            {choice && (
              <p className="mt-2">
                <strong>You chose Lease {choice.toUpperCase()}.</strong> {diffText}
              </p>
            )}
          </>
        ) : (
          <p>Fix the highlighted fields to see the totals.</p>
        )}
      </div>

      {cmp && pa.ok && pb.ok ? (
        <MonthlyScheduleChart
          compact={compact}
          rows={[
            { label: "Lease A", lease: pa.value },
            { label: "Lease B", lease: pb.value },
          ]}
        />
      ) : (
        <p className="mt-6 text-mutedtext">The monthly schedule appears when both leases have valid terms.</p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="button" className="btn btn-secondary btn-small" onClick={reset}>
          Reset to the default comparison
        </button>
        {compact && (
          <a href={NOTE_PATH("what-is-the-lease-worth")} className="link-quiet text-[0.98rem]">
            Open the full note and explanation
          </a>
        )}
      </div>
    </div>
  );
}
