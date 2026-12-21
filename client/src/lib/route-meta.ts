import { SITE, isPublicBuild } from "@/lib/site";
import { FIELD_NOTES, visibleNotes, NOTE_PATH } from "@/content/field-notes";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** True only for public builds AND approved content. */
  indexable: boolean;
  ogImage?: string;
  ogType: "website" | "article";
  jsonLd: Record<string, unknown>[];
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
  image: `${SITE.url}/images/mikhail-pritsker-portrait.webp`,
  email: `mailto:${SITE.email}`,
  sameAs: [SITE.linkedin],
};

const WORK_ROUTES: RouteMeta[] = [
  {
    path: "/work/tempo",
    title: "Tempo: comparing 50 properties run by different managers | Mikhail Pritsker",
    description:
      "How I worked with more than ten property management firms on a $250M+ multifamily and mixed-use portfolio to establish common reporting standards with our GP partners.",
    indexable: true,
    ogImage: "/og/tempo.jpg",
    ogType: "article",
    jsonLd: [],
  },
  {
    path: "/work/foxridge",
    title: "FoxRidge: building an investment business from the ground up | Mikhail Pritsker",
    description:
      "How an acquisition moves through FoxRidge Equity Partners — broker coverage, screening, underwriting review, the capital partner decision and operating oversight.",
    indexable: true,
    ogImage: "/og/foxridge.jpg",
    ogType: "article",
    jsonLd: [],
  },
  {
    path: "/work/land",
    title: "Land: when should a landowner sell or bring in a developer? | Mikhail Pritsker",
    description:
      "A framework for comparing a land sale with a homebuilder joint venture — timing of proceeds, control, development obligations and risk — from asset management of a 15,000+ hectare land portfolio.",
    indexable: true,
    ogImage: "/og/land.jpg",
    ogType: "article",
    jsonLd: [],
  },
];

function noteRoute(): RouteMeta | undefined {
  const note = FIELD_NOTES.find((n) => n.slug === "what-is-the-lease-worth");
  if (!note) return undefined;
  const isApproved = note.status === "approved";
  const article: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.summary,
    author: { "@type": "Person", name: SITE.name, url: `${SITE.url}/` },
    publisher: { "@type": "Person", name: SITE.name, url: `${SITE.url}/` },
    mainEntityOfPage: `${SITE.url}${NOTE_PATH(note.slug)}`,
    ...(isApproved ? { datePublished: note.date } : { dateCreated: note.date }),
  };
  return {
    path: NOTE_PATH(note.slug),
    title: `${note.title} | Mikhail Pritsker`,
    description: note.summary,
    indexable: isApproved,
    ogImage: "/og/lease-worth.jpg",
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
      title: SITE.title,
      description: SITE.description,
      indexable: true,
      ogImage: "/og/home.jpg",
      ogType: "website",
      jsonLd: [],
    },
    ...WORK_ROUTES,
    ...(noteRoute() ? [noteRoute()!] : []),
  ];
  const found = all.find((r) => r.path === p);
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
  const paths = ["/", ...WORK_ROUTES.map((r) => r.path)];
  for (const n of visibleNotes()) paths.push(NOTE_PATH(n.slug));
  return paths;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function renderHead(meta: RouteMeta): string {
  const canonical = `${SITE.url}${meta.path === "/" ? "/" : meta.path}`;
  const robots = meta.indexable ? "index, follow" : "noindex, nofollow";
  const ld = meta.jsonLd
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`)
    .join("\n    ");
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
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
