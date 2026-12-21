import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { SITE, isPublicBuild } from "@/lib/site";
import { getRouteMeta } from "@/lib/route-meta";

const NAV = [
  { label: "Work", hash: "work" },
  { label: "Notes", hash: "notes" },
  { label: "About", hash: "about" },
  { label: "Get in touch", hash: "contact" },
] as const;

export function navItems(_hasNotes: boolean) {
  return NAV;
}

function Header({ isHome }: { isHome: boolean; hasNotes: boolean }) {
  const href = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);
  return (
    <header className="border-b border-ink">
      <div className="container-site flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 md:py-5">
        <a
          href="/"
          className="font-display text-[1.55rem] leading-none tracking-tight md:text-[1.75rem]"
          aria-label="Mikhail Pritsker, home"
        >
          {SITE.name}
        </a>
        <nav aria-label="Main">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:gap-x-8">
            {NAV.map((n) => (
              <li key={n.hash}>
                <a href={href(n.hash)} className="text-[0.95rem] font-bold hover:text-vermilion">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Footer({ isHome }: { isHome: boolean; hasNotes: boolean }) {
  const href = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);
  return (
    <footer className="mt-16 border-t border-ink">
      <div className="container-site flex flex-wrap items-end justify-between gap-6 py-8">
        <div>
          <p className="font-display text-[1.35rem]">{SITE.name}</p>
          <p className="mt-1 text-[0.95rem] text-mutedtext">
            Real estate investment &amp; asset management · South Florida
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-bold">
            {NAV.map((n) => (
              <li key={n.hash}>
                <a href={href(n.hash)} className="hover:text-vermilion">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="text-[0.95rem] font-bold hover:text-vermilion">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="container-site border-t border-rule py-4 text-[0.85rem] text-mutedtext">
        © {SITE.year} {SITE.name}
      </div>
    </footer>
  );
}

function PrototypeBanner() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <div
      className="fixed bottom-3 right-3 z-50 flex max-w-[18rem] items-start gap-3 border-l-4 border-vermilion bg-ink px-3 py-2 text-xs leading-snug text-cream shadow-md print:hidden"
      role="note"
    >
      <span>Private prototype · not for publication. Draft notes and redirect pages are visible only here.</span>
      <button
        type="button"
        onClick={() => setHidden(true)}
        className="shrink-0 px-1.5 py-0.5 font-semibold underline underline-offset-2 hover:text-peach"
        aria-label="Hide the prototype notice"
      >
        Hide
      </button>
    </div>
  );
}

function usePageMeta(path: string) {
  useEffect(() => {
    const meta = getRouteMeta(path);
    document.title = meta.title;
    const canonical = `${SITE.url}${meta.canonicalPath ?? (meta.path === "/" ? "/" : meta.path)}`;
    const set = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
      if (!el) {
        el = document.createElement(selector.startsWith("link") ? "link" : "meta");
        if (selector.startsWith("link")) (el as HTMLLinkElement).rel = "canonical";
        else (el as HTMLMetaElement).name = "description";
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", meta.description);
    set('meta[name="robots"]', "content", meta.indexable ? "index, follow" : "noindex, follow");
    set("link[rel=canonical]", "href", canonical);
  }, [path]);
}

export default function Layout({
  children,
  hasNotes,
}: {
  children: ReactNode;
  hasNotes: boolean;
}) {
  const [location] = useLocation();
  usePageMeta(location);
  const isHome = location === "/";
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header isHome={isHome} hasNotes={hasNotes} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer isHome={isHome} hasNotes={hasNotes} />
      {!isPublicBuild() && <PrototypeBanner />}
    </>
  );
}
