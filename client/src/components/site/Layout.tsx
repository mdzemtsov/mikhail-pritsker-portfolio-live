import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { SITE, isPublicBuild } from "@/lib/site";
import { getRouteMeta } from "@/lib/route-meta";

const NAV = [
  { label: "Selected work", hash: "work" },
  { label: "Field Notes", hash: "field-notes", needsNotes: true },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
] as const;

export function navItems(hasNotes: boolean) {
  return NAV.filter((n) => !("needsNotes" in n && n.needsNotes) || hasNotes);
}

function Header({ isHome, hasNotes }: { isHome: boolean; hasNotes: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(true);
  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);
  const over = isHome && !scrolled && !open;
  const items = navItems(hasNotes);
  const href = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        over ? "border-transparent bg-transparent" : "border-rule bg-paper/95 backdrop-blur-sm"
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between gap-6 md:h-[76px]">
        <a
          href="/"
          className={`font-display text-[1.35rem] font-semibold tracking-tight md:text-[1.5rem] ${
            over ? "text-paper" : "text-ink"
          }`}
          aria-label="Mikhail Pritsker, home"
        >
          {SITE.name}
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {items.map((n) => (
              <li key={n.hash}>
                <a
                  href={href(n.hash)}
                  className={`text-[0.98rem] font-medium ${
                    over ? "text-paper/90 hover:text-paper" : "text-ink hover:text-teal"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className={`btn btn-small md:hidden ${over ? "btn-outline-light" : "btn-secondary"}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main, mobile" className="border-t border-rule md:hidden">
          <ul className="container-site flex flex-col py-2">
            {items.map((n) => (
              <li key={n.hash} className="border-b border-rule/60 last:border-0">
                <a
                  href={href(n.hash)}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[1.05rem] font-medium text-ink hover:text-teal"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Footer({ isHome, hasNotes }: { isHome: boolean; hasNotes: boolean }) {
  const items = navItems(hasNotes);
  const href = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);
  return (
    <footer className="mt-24 border-t border-white/10 bg-[#0e1b20] text-paper">
      <div className="container-site py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl text-paper">{SITE.name}</p>
            <p className="mt-2 max-w-xs text-[0.98rem] text-paper/65">
              Real estate investment and asset management. South Florida.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-2">
              {items.map((n) => (
                <li key={n.hash}>
                  <a href={href(n.hash)} className="link-light">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${SITE.email}`} className="link-light">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-light"
                >
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.foxridge}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-light"
                >
                  FoxRidge Equity Partners<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-sm text-paper/65">
          © {SITE.year} {SITE.name}
        </p>
      </div>
    </footer>
  );
}

function PrototypeBanner() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <div
      className="fixed bottom-3 right-3 z-50 flex max-w-[17rem] items-start gap-3 rounded-sm border-l-4 border-teal bg-ink px-3 py-2 text-xs leading-snug text-paper shadow-md print:hidden"
      role="note"
    >
      <span>
        Private prototype · not for publication. Draft pages and placeholders are visible only here.
      </span>
      <button
        type="button"
        onClick={() => setHidden(true)}
        className="shrink-0 rounded-sm px-1.5 py-0.5 font-semibold text-paper underline underline-offset-2 hover:text-mist"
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
    const set = (selector: string, attr: string, value: string, match: string) => {
      let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
      if (!el) {
        el = document.createElement(selector.startsWith("link") ? "link" : "meta");
        if (selector.startsWith("link")) (el as HTMLLinkElement).rel = "canonical";
        else (el as HTMLMetaElement).name = match;
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", meta.description, "description");
    set('meta[name="robots"]', "content", meta.indexable ? "index, follow" : "noindex, nofollow", "robots");
    set("link[rel=canonical]", "href", `${SITE.url}${meta.path === "/" ? "/" : meta.path}`, "");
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
