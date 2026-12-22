import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { SITE, isPublicBuild } from "@/lib/site";
import { getRouteMeta } from "@/lib/route-meta";
import { toggleTheme, useTheme } from "@/lib/theme";

const NAV = [
  { label: "Story", href: "/#story" },
  { label: "The second question", href: "/#second-question" },
  { label: "Notes", href: "/#notes" },
  { label: "Work with me", href: "/#work-with-me" },
  { label: "About", href: "/#about" },
] as const;

export function navItems(_hasNotes: boolean) {
  return NAV;
}

function Mark() {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-full border border-gold/60 font-display text-[0.95rem] italic text-goldsoft"
      >
        MP
      </span>
      <span className="font-display text-[1.15rem] leading-none tracking-tight text-cream">Mikhail Pritsker</span>
    </span>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[1.15rem] w-[1.15rem]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[1.15rem] w-[1.15rem]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
    </svg>
  );
}

function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const dark = theme === "dark";
  const label = dark ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-goldsoft hover:text-goldsoft ${className}`}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function Header({ hasNotes }: { isHome: boolean; hasNotes: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "glass header-shell" : "bg-transparent"
      }`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <a href="/" aria-label="Mikhail Pritsker, home" onClick={() => setOpen(false)}>
          <Mark />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-[0.95rem] font-medium text-cream/75 transition-colors hover:text-goldsoft"
                  aria-current={location === n.href ? "page" : undefined}
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/#work-with-me" className="btn btn-primary btn-small">
                Work with me
              </a>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
        <div className="relative z-10 flex items-center gap-3 lg:hidden">
        <ThemeToggle />
        <button
          type="button"
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-cream transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
            />
            <span
              className={`absolute left-0 top-[6px] h-px w-5 bg-cream transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-0 top-[12px] h-px w-5 bg-cream transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
            />
          </span>
        </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-rule lg:hidden">
          <nav aria-label="Mobile" className="container-site py-6">
            <ul className="space-y-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-display text-[2rem] text-cream transition-colors hover:text-goldsoft"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="/#work-with-me" onClick={() => setOpen(false)} className="btn btn-primary mt-6 w-full">
              Work with me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-rule bg-ink pb-10 pt-16">
      <div className="container-site">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Mark />
            <p className="mt-5 max-w-[34ch] text-[1rem] text-mutedtext">
              Real estate investment &amp; asset management executive · Co-Founder &amp; Managing Partner of FoxRidge
              Equity Partners · South Florida. From professional to principal.
            </p>
            <a href="/#work-with-me" className="btn btn-primary btn-small mt-7">
              Work with me
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-cream/80 transition-colors hover:text-goldsoft">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4">Connect</p>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${SITE.email}`} className="text-cream/80 transition-colors hover:text-goldsoft">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 transition-colors hover:text-goldsoft"
                >
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.foxridge}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 transition-colors hover:text-goldsoft"
                >
                  FoxRidge Equity Partners<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.consulting-point.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 transition-colors hover:text-goldsoft"
                >
                  Consulting Point<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-[0.85rem] text-mutedtext">
          <p>
            © {SITE.year} {SITE.name}. All rights reserved.
          </p>
          <a href="#top" className="transition-colors hover:text-goldsoft">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function PrototypeBanner() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <div
      className="fixed bottom-3 right-3 z-50 flex max-w-[18rem] items-start gap-3 rounded-lg border-l-4 border-vermilion bg-night px-3 py-2 text-xs leading-snug text-cream shadow-md print:hidden"
      role="note"
    >
      <span>Private prototype · not for publication. Draft notes and redirect pages are visible only here.</span>
      <button
        type="button"
        onClick={() => setHidden(true)}
        className="shrink-0 px-1.5 py-0.5 font-semibold underline underline-offset-2 hover:text-goldsoft"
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

/** Adds .is-in to .reveal elements as they enter the viewport. */
function useReveal(path: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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
  const isHome = location === "/";
  usePageMeta(location);
  useReveal(location);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <span id="top" className="absolute top-0" aria-hidden="true" />
      <Header isHome={isHome} hasNotes={hasNotes} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      {!isPublicBuild() && <PrototypeBanner />}
    </>
  );
}
