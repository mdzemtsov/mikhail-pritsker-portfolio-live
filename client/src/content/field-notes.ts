// Editable Field Notes collection.
// Only entries with status "approved" appear in public builds. Drafts are
// visible in the private prototype only and are excluded from public builds,
// feeds, sitemaps and share cards. See docs/editing-guide (delivered outside
// the repository).
import { isPublicBuild } from "@/lib/site";

export type NoteStatus = "draft" | "approved";

export interface FieldNote {
  slug: string;
  title: string;
  summary: string;
  author: string;
  /** ISO date. For drafts this is the preparation date until publication. */
  date: string;
  dateLabel: string;
  category: string;
  readingMinutes: number;
  relatedCase: { path: string; title: string };
  status: NoteStatus;
}

export const FIELD_NOTES: FieldNote[] = [
  {
    slug: "what-is-the-lease-worth",
    title: "Would you sign the $2,000 lease?",
    summary:
      "Two twelve-month leases for the same unit. Pick one, check the math, then change the terms and see when the decision flips.",
    author: "Mikhail Pritsker",
    date: "2026-12-21",
    dateLabel: "Prepared 21 December 2026",
    category: "Leasing",
    readingMinutes: 6,
    relatedCase: {
      path: "/work/tempo",
      title: "Tempo | How do you compare 50 properties run by different managers?",
    },
    status: "draft",
  },
];

/** Notes allowed in the current build. Drafts are hidden from public builds. */
export function visibleNotes(): FieldNote[] {
  const showDrafts = !isPublicBuild();
  return FIELD_NOTES.filter((n) => n.status === "approved" || showDrafts).sort((x, y) =>
    y.date.localeCompare(x.date),
  );
}

export function findVisibleNote(slug: string): FieldNote | undefined {
  return visibleNotes().find((n) => n.slug === slug);
}

export const NOTE_PATH = (slug: string) => `/notes/${slug}`;
