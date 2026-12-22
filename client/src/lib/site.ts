// Single source of truth for site-wide facts and contact details.
// Phone numbers are intentionally absent. Never add one here.
export const SITE = {
  name: "Mikhail Pritsker",
  url: "https://mdpritsker.com",
  email: "mdpritsker@gmail.com",
  linkedin: "https://www.linkedin.com/in/mikhailpritsker",
  foxridge: "https://www.foxridgeequity.com/",
  title: "Mikhail Pritsker | From Professional to Principal",
  description:
    "Mikhail Pritsker is a real estate investment and asset management executive and Co-Founder and Managing Partner of FoxRidge Equity Partners. He works privately with executives and founders on their next career, partnership or business decision.",
  role: "Co-Founder and Managing Partner, FoxRidge Equity Partners",
  facts: ["South Florida", "Chicago Booth MBA", "CCIM"],
  // Kept as a constant so server-rendered and hydrated markup never differ.
  year: 2026,
} as const;

/** Prototype builds (the default) are noindex, show drafts and a private banner. */
export function isPublicBuild(): boolean {
  return import.meta.env.VITE_PUBLIC_BUILD === "1";
}

export function mailto(subject?: string): string {
  return subject
    ? `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${SITE.email}`;
}

export const CONTACT_TOPICS = [
  { label: "Reviewing a portfolio", subject: "Portfolio review" },
  { label: "Considering a partnership", subject: "Partnership discussion" },
  { label: "Building an investment team", subject: "Building an investment team" },
] as const;
