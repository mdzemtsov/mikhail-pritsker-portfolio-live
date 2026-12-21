import { SITE, isPublicBuild } from "@/lib/site";
import { FIELD_NOTES, visibleNotes, NOTE_PATH, NOTE_AD_SLUG } from "@/content/field-notes";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** True only for public builds AND approved content. */
  indexable: boolean;
  ogImage?: string;
  ogType: "website" | "article";
  jsonLd: Record<string, unknown>[];
  /** Canonical target for redirect pages (old URLs). */
  canonicalPath?: string;
  refreshTo?: string;
}

export const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mikhail Pritsker",
  url: `${SITE.url}/`,
  jobTitle: "Co-Founder and Managing Partner",
  worksFor: {
    "@type": "Organization",
    name: "FoxRidge Equity Partners",
    url: SITE.foxridge,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Chicago Booth School of Business",
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "CCIM — Certified Commercial Investment Member",
  },
  homeLocation: { "@type": "Place", name: "South Florida" },
  sameAs: [SITE.linkedin],
};

export const ALIAS_MAP: Record<string, string> = {
  "/work/tempo": "/#chapter-tempo",
  "/work/foxridge": "/#chapter-foxridge",
  "/work/land": "/#chapter-land",
  "/work": "/#work",
  "/notes/what-is-the-lease-worth": NOTE_PATH(NOTE_AD_SLUG),
  "/second-question": "/#q-01",
};

function noteRoute(): RouteMeta | undefined {
  const note = FIELD_NOTES.find((n) => n.slug === NOTE_AD_SLUG);
  if (!note) return undefined;
  const isApproved = note.status === "approved";
  const article: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    alternativeHeadline: note.subtitle,
    description: note.subtitle,
    isPartOf: { "@type": "Blog", name: "The second question" },
    author: { "@type": "Person", name: SITE.name, url: `${SITE.url}/` },
    publisher: { "@type": "Person", name: SITE.name, url: `${SITE.url}/` },
    mainEntityOfPage: `${SITE.url}${NOTE_PATH(note.slug)}`,
    ...(isApproved ? { datePublished: note.date } : { dateCreated: note.date }),
  };
  return {
    path: NOTE_PATH(note.slug),
    title: `${note.title} | The second question by Mikhail Pritsker`,
    description: note.subtitle,
    indexable: isApproved,
    ogImage: "/og/note.jpg",
    ogType: "article",
    jsonLd: [article],
  };
}

export function normalizePath(p: string): string {
  const clean = p.split("#")[0].split("?")[0] || "/";
  if (clean.length > 1 && clean.endsWith("/")) return clean.slice(0, -1);
  return clean;
}

export function getRouteMeta(path: string): RouteMeta {
  const p = normalizePath(path);
  const pub = isPublicBuild();
  const all: RouteMeta[] = [
    {
      path: "/",
      title: "Mikhail Pritsker | Strategic counsel for real estate decisions",
      description:
        "Mikhail Pritsker — real estate investor and operator, Co-Founder & Managing Partner of FoxRidge Equity Partners, South Florida. Book a decision session, advisory month or mentoring program.",
      indexable: true,
      ogImage: "/og/home.jpg",
      ogType: "website",
      jsonLd: [],
    },
    {
      path: "/sessions",
      title: "Book a session | Mikhail Pritsker",
      description:
        "Decision Session, Advisory Month or Mentoring Program with Mikhail Pritsker. Pick a topic and a time, pay by card or request an invoice.",
      indexable: true,
      ogImage: "/og/sessions.jpg",
      ogType: "website",
      jsonLd: [],
    },
    ...(noteRoute() ? [noteRoute()!] : []),
  ];
  const found = all.find((r) => r.path === p);
  if (!found && p in ALIAS_MAP) {
    const to = ALIAS_MAP[p];
    return {
      path: p,
      title: `Moved | ${SITE.name}`,
      description: `This page has moved to ${to}.`,
      indexable: false,
      ogType: "website",
      jsonLd: [],
      canonicalPath: to.split("#")[0],
      refreshTo: `0; url=${to}`,
    };
  }
  const base = found ?? {
    path: p,
    title: `Page not found | ${SITE.name}`,
    description: "This page doesn't exist. Mikhail Pritsker — real estate investment and asset management.",
    indexable: false,
    ogType: "website" as const,
    jsonLd: [],
  };
  const isHome = base.path === "/";
  return {
    ...base,
    indexable: base.indexable && pub,
    jsonLd: isHome ? [PERSON_JSONLD, ...base.jsonLd] : base.jsonLd,
  };
}

/** Paths prerendered to static HTML at build time. */
export function prerenderPaths(): string[] {
  const paths = ["/", "/sessions", "/sessions/thanks", ...Object.keys(ALIAS_MAP)];
  for (const n of visibleNotes()) {
    if (n.status === "approved" || n.slug === NOTE_AD_SLUG) paths.push(NOTE_PATH(n.slug));
  }
  return paths;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderHead(meta: RouteMeta): string {
  const canonical = `${SITE.url}${meta.canonicalPath ?? (meta.path === "/" ? "/" : meta.path)}`;
  const robots = meta.indexable ? "index, follow" : "noindex, follow";
  const ld = meta.jsonLd
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`)
    .join("\n    ");
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.refreshTo ? `<meta http-equiv="refresh" content="${esc(meta.refreshTo)}" />` : "",
    `<link rel="canonical" href="${canonical}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    meta.ogImage
      ? `<meta property="og:image" content="${SITE.url}${meta.ogImage}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="${esc(meta.title)}" />`
      : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    meta.ogImage ? `<meta name="twitter:image" content="${SITE.url}${meta.ogImage}" />` : "",
    ld,
  ]
    .filter(Boolean)
    .join("\n    ");
}
