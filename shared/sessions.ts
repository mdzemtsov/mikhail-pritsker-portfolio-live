// Session catalog. Shared by the site and the serverless payment API so the
// price charged is always the one defined here, never the one sent by the browser.
// Prices are proposals pending Mikhail's approval before launch.

export type SessionId = "decision" | "advisory" | "mentoring";

export interface Session {
  id: SessionId;
  no: string;
  name: string;
  duration: string;
  price: number; // USD cents
  priceLabel: string;
  tagline: string;
  description: string;
  includes: string[];
  forWhom: string;
  image: string; // dark theme
  imageLight: string; // light theme (default)
  featured?: boolean;
}

export const SESSIONS: Session[] = [
  {
    id: "decision",
    no: "01",
    name: "Decision Session",
    duration: "90 minutes · video call",
    price: 150000,
    priceLabel: "$1,500",
    tagline: "One real decision, worked through properly.",
    description:
      "Bring one decision you are facing — a deal, a budget, a partner, a report that doesn’t add up. We test the assumptions, weigh the trade-offs and leave with a short list of what to check next and who owns it.",
    includes: [
      "Pre-read: your one-page brief, reviewed before the call",
      "90-minute working session on Zoom",
      "A written recap within 48 hours",
      "One follow-up question by email",
    ],
    forWhom: "Owners, investors and executives facing a specific high-stakes decision.",
    image: "/images/sales/room-dusk.webp",
    imageLight: "/images/sales/room-day.webp",
  },
  {
    id: "advisory",
    no: "02",
    name: "Advisory Month",
    duration: "4 sessions over 30 days",
    price: 600000,
    priceLabel: "$6,000",
    tagline: "A second mind at the table for a month.",
    description:
      "For a portfolio, a team or a transaction that will not wait. Weekly 60-minute sessions, working documents between meetings, and a clear point of view on every decision you bring.",
    includes: [
      "Four 60-minute sessions, scheduled around your calendar",
      "Email and voice-message access on business days",
      "Review of memos, budgets and reports you share",
      "Decision log kept through the month",
    ],
    forWhom: "Owners and teams running a portfolio, a capital raise or an active transaction.",
    image: "/images/sales/office-view.webp",
    imageLight: "/images/sales/office-day.webp",
    featured: true,
  },
  {
    id: "mentoring",
    no: "03",
    name: "Mentoring Program",
    duration: "6 weekly sessions",
    price: 300000,
    priceLabel: "$3,000",
    tagline: "For the person now responsible for the portfolio.",
    description:
      "Taking over your first portfolio or investment function? Bring the report you will have to defend on Monday. We work through the questions an owner is likely to ask — and how to answer them with the numbers in front of you.",
    includes: [
      "Six 45-minute sessions over six weeks",
      "Report and memo review between sessions",
      "Mock owner review at week four",
      "A personal checklist for your first 90 days",
    ],
    forWhom: "Analysts, associates and new portfolio leads stepping up.",
    image: "/images/sales/topic-mentoring.webp",
    imageLight: "/images/sales/topic-mentoring-day.webp",
  },
];

export function findSession(id: string): Session | undefined {
  return SESSIONS.find((s) => s.id === id);
}

export interface Topic {
  id: string;
  title: string;
  text: string;
  image: string; // dark theme
  imageLight: string; // light theme (default)
}

export const TOPICS: Topic[] = [
  {
    id: "ai",
    title: "AI in real estate",
    text: "Where automation actually saves an investment team time: underwriting, reporting, leasing and asset management — and where it quietly creates new risk.",
    image: "/images/sales/topic-ai.webp",
    imageLight: "/images/sales/topic-ai-day.webp",
  },
  {
    id: "strategy",
    title: "Strategic decisions",
    text: "Acquire, hold, refinance or sell. How to frame the choice, what the spreadsheet leaves out, and how to commit without regret.",
    image: "/images/sales/topic-strategy.webp",
    imageLight: "/images/sales/topic-strategy-day.webp",
  },
  {
    id: "capital",
    title: "Capital & investors",
    text: "Raising equity, keeping LPs informed, explaining a bad quarter before they ask. Structure, communication and trust.",
    image: "/images/sales/topic-capital.webp",
    imageLight: "/images/sales/topic-capital-day.webp",
  },
  {
    id: "asset",
    title: "Asset management",
    text: "Occupancy, expenses, stabilization. Making sure ten property managers and one owner are looking at the same numbers.",
    image: "/images/sales/topic-asset.webp",
    imageLight: "/images/sales/topic-asset-day.webp",
  },
  {
    id: "partners",
    title: "Partnerships & JVs",
    text: "Homebuilder JVs, GP agreements, the first disagreement. What to agree on paper before the money moves.",
    image: "/images/sales/topic-partners.webp",
    imageLight: "/images/sales/topic-partners-day.webp",
  },
  {
    id: "land",
    title: "Land & development",
    text: "The land you already own, and whether it is worth investing in it again. Entitlements, timing and the cost of waiting.",
    image: "/images/sales/land-aerial.webp",
    imageLight: "/images/sales/topic-land-day.webp",
  },
];

export const BOOKING_EMAIL = "mdpritsker@gmail.com";
