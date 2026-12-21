// The second question — three illustrative scenarios (fictional data).
// Copy is proposed writing for approval, not a verbatim quote.

export interface QuestionOption {
  label: string;
  answer: string;
}

export interface Question {
  id: string;
  no: string;
  prompt: string;
  options: QuestionOption[];
  reveal: string;
  link?: { href: string; label: string };
}

export const QUESTIONS: Question[] = [
  {
    id: "q-01",
    no: "01",
    prompt:
      "The building needs ten more occupied apartments this month. The manager wants another $3,000 for ads. What would you ask first?",
    options: [
      {
        label: "How much does a lead cost?",
        answer: "Useful. Now show me how many of those leads actually moved in.",
      },
      {
        label: "How many people are moving out?",
        answer: "That’s where I’d start. Ten is the net target.",
      },
      {
        label: "Can we cut the ad budget?",
        answer: "Possibly. First I’d want to know which channel produced the last signed leases.",
      },
    ],
    reveal:
      "If 12 residents leave, we need 22 move-ins to gain ten occupied apartments. At a 5% lead-to-move-in rate, that takes 440 leads. Before I spend another dollar, I want to know how many are already in the pipeline and where we lose people.",
    link: { href: "/notes/how-many-apartments-does-a-3000-ad-buy", label: "Read the note" },
  },
  {
    id: "q-02",
    no: "02",
    prompt:
      "A builder offers cash for your land. A second builder offers a share of the finished project. Which meeting do you take first?",
    options: [
      {
        label: "The cash buyer",
        answer: "A credible offer gives me a price for walking away today.",
      },
      {
        label: "The joint venture partner",
        answer: "I’d bring one question. Who writes the next check if approvals take another year?",
      },
    ],
    reveal:
      "I’d take both meetings. The cash bid puts a price on the land. The partnership asks me to invest that value again, along with time and possibly more capital. I want the cash offer on the same page as the JV model.",
    link: { href: "#chapter-land", label: "The City Asset Management story" },
  },
  {
    id: "q-03",
    no: "03",
    prompt: "Your prospective partner agrees with every assumption in the model. Good sign?",
    options: [
      {
        label: "We’re aligned",
        answer: "Maybe. I’d like to see us disagree once before we sign.",
      },
      {
        label: "Give the model a bad year",
        answer: "That’s my next step. Now we get to talk about who decides what.",
      },
    ],
    reveal:
      "Say the renovation runs late and the lender wants more equity. Who can approve the extra capital? What happens if one partner declines? The answer tells me more about the partnership than another dinner.",
    link: { href: "#chapter-foxridge", label: "The FoxRidge story" },
  },
];

/** Working backward from a net occupancy target. */
export function moveInsNeeded(netTarget: number, moveOuts: number): number {
  return netTarget + moveOuts;
}

/** Qualified leads needed from a standing start at a given lead-to-move-in rate. */
export function leadsNeeded(moveIns: number, leadToMoveInRate: number): number {
  if (leadToMoveInRate <= 0) return Infinity;
  return Math.ceil(moveIns / leadToMoveInRate);
}

export const Q1_EXAMPLE = { netTarget: 10, moveOuts: 12, rate: 0.05 } as const;

export function questionFromHash(hash: string): number {
  const h = hash.replace(/^#/, "");
  const i = QUESTIONS.findIndex((q) => q.id === h);
  return i === -1 ? 0 : i;
}
