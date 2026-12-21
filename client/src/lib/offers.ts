// V2B: two ways to work through a decision. Proposed copy for approval.
// No prices, payments, calendars, testimonials or promises.
// Nothing on the site sends, stores or collects a request: drafts are local.

export type OfferId = "advisory" | "mentoring";

export interface Offer {
  id: OfferId;
  no: string;
  title: string;
  text: string;
  example: string;
  cta: string;
  draft: { subject: string; context: string; question: string };
}

export const OFFERS: Offer[] = [
  {
    id: "advisory",
    no: "01",
    title: "Advisory for owners & teams",
    text: "Bring one decision you need to make. We’ll test the assumptions, weigh the trade-offs and identify what to check next.",
    example: "Example: working through a revenue shortfall before changing the property management company.",
    cta: "Discuss a decision",
    draft: {
      subject: "A decision I’m working through",
      context: "[Owner, team or property type · the situation in a few lines]",
      question: "[The one decision you need to make, and what makes it difficult]",
    },
  },
  {
    id: "mentoring",
    no: "02",
    title: "One-on-one mentoring",
    text: "Taking responsibility for your first portfolio? Bring the report you’ll have to defend on Monday. We’ll work through the questions an owner is likely to ask.",
    example: "Bring an anonymized example. No documents need to be uploaded or attached.",
    cta: "Ask about mentoring",
    draft: {
      subject: "A report I have to defend",
      context: "[Your role, the type of portfolio, how long you’ve had it]",
      question: "[The questions you expect the owner to ask]",
    },
  },
];

export const offerById = (id: OfferId) => OFFERS.find((o) => o.id === id)!;

/** Invitation shown after each interactive answer. */
export const QUESTION_INVITE: Record<string, { offer: OfferId; label: string }> = {
  "q-01": { offer: "advisory", label: "Facing a similar budget decision? Let’s work through it." },
  "q-02": { offer: "advisory", label: "Weighing a sale against a partnership? Let’s work through it." },
  "q-03": { offer: "mentoring", label: "Taking responsibility for a portfolio? Ask about mentoring." },
};

/** Invitation shown after a note, chosen by the note's link topic. */
export const NOTE_INVITE: Record<Exclude<OfferId, never>, string> = {
  advisory: "Facing a similar budget decision? Let’s work through it.",
  mentoring: "Have to defend this kind of report? Ask about mentoring.",
};

export function buildDraft(offer: Offer, overrides?: Partial<Offer["draft"]>): string {
  const d = { ...offer.draft, ...overrides };
  return `Subject: ${d.subject}\n\nContext: ${d.context}\n\nQuestion: ${d.question}`;
}
