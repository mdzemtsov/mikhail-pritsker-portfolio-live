// Editable Field Notes collection (V2).
// "The second question" is the recurring column. Only entries with status
// "approved" appear in public builds; drafts appear in the private prototype
// only. No publication dates are invented: `date` is internal only.
import { isPublicBuild } from "@/lib/site";

export type NoteStatus = "draft" | "approved";

export interface FieldNote {
  slug: string;
  series: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  category: string;
  readingMinutes: number;
  status: NoteStatus;
  /**
   * Which invitation to show after the note. Set by hand when adding a weekly
   * note: "advisory", "mentoring" or "none" (no invitation).
   */
  linkTopic: "advisory" | "mentoring" | "none";
  /** Visible article text. Paragraphs only. */
  body: string[];
}

export const NOTE_AD_SLUG = "how-many-apartments-does-a-3000-ad-buy";

export const FIELD_NOTES: FieldNote[] = [
  {
    slug: NOTE_AD_SLUG,
    series: "The second question · 01",
    title: "How many apartments does a $3,000 ad buy?",
    subtitle: "A short note on the difference between traffic and tenants.",
    author: "Mikhail Pritsker",
    date: "2026-12-21",
    category: "Asset management",
    readingMinutes: 2,
    status: "approved",
    linkTopic: "advisory",
    body: [
      "Suppose a property manager calls on Monday. We’re ten apartments short of our month-end target. Can we put another $3,000 into Google?",
      "I have nothing against Google. I’d just like to meet the ten people first.",
      "Start with the move-out list. If twelve households are leaving this month, filling ten apartments still leaves us two behind. We need twenty-two move-ins.",
      "Now work backward. If five out of every hundred qualified leads become residents in time, we need 440 qualified leads from a standing start. That last part matters. Some people have already toured. Others have signed a lease and are waiting for the keys.",
      "So I’d ask for one page. How many signed leases have a move-in date this month? How many tours are booked? Which apartments are ready to show? Which marketing channels brought in the residents who actually moved in?",
      "If seven apartments are waiting on a contractor, I may have a much better use for that $3,000.",
      "That’s the conversation I want to have on Monday.",
    ],
  },
  {
    slug: "the-land-you-already-own-has-a-price",
    series: "The second question · 02",
    title: "The land you already own has a price",
    subtitle: "Private draft.",
    author: "Mikhail Pritsker",
    date: "2026-12-21",
    category: "Land",
    readingMinutes: 3,
    status: "draft",
    linkTopic: "advisory",
    body: [],
  },
  {
    slug: "the-first-disagreement-i-want-to-have-with-a-partner",
    series: "The second question · 03",
    title: "The first disagreement I want to have with a partner",
    subtitle: "Private draft.",
    author: "Mikhail Pritsker",
    date: "2026-12-21",
    category: "Partnerships",
    readingMinutes: 3,
    status: "draft",
    linkTopic: "mentoring",
    body: [],
  },
];

/** Notes allowed in the current build. Drafts are hidden from public builds. */
export function visibleNotes(): FieldNote[] {
  const showDrafts = !isPublicBuild();
  return FIELD_NOTES.filter((n) => n.status === "approved" || showDrafts).sort((x, y) => y.date.localeCompare(x.date));
}

export function findVisibleNote(slug: string): FieldNote | undefined {
  return visibleNotes().find((n) => n.slug === slug);
}

export const NOTE_PATH = (slug: string) => `/notes/${slug}`;
