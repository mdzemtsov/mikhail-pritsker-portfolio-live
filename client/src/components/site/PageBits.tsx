import type { ReactNode } from "react";
import { mailto, isPublicBuild } from "@/lib/site";

export function Section({
  id,
  children,
  tone = "paper",
}: {
  id?: string;
  children: ReactNode;
  tone?: "paper" | "rule" | "dark";
}) {
  const toneClass =
    tone === "rule" ? "border-t border-rule bg-card/60" : tone === "dark" ? "section-dark" : "";
  return (
    <section id={id} className={`py-14 md:py-20 ${toneClass}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, id }: { eyebrow?: string; title: string; id?: string }) {
  return (
    <div className="mb-8 md:mb-10">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 id={id} className="text-[1.9rem] leading-tight md:text-[2.4rem]">
        {title}
      </h2>
    </div>
  );
}

/** Employer attribution for any claim on the page. Keep it next to the claim. */
export function WorkMeta({ items }: { items: string[] }) {
  return (
    <p className="rounded-sm border-l-4 border-teal bg-mist/70 px-4 py-3 text-[0.92rem] leading-snug text-ink">
      {items.map((it, i) => (
        <span key={it}>
          {i > 0 && <span aria-hidden="true" className="px-2 text-teal">·</span>}
          <span>{it}</span>
        </span>
      ))}
    </p>
  );
}

export function Breadcrumb({ trail }: { trail: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.95rem]">
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map((t, i) => (
          <li key={t.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-mutedtext">/</span>}
            {i < trail.length - 1 ? (
              <a href={t.href} className="link-quiet">
                {t.label}
              </a>
            ) : (
              <span aria-current="page" className="text-mutedtext">
                {t.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CaseCta({ label, subject }: { label: string; subject: string }) {
  return (
    <aside className="mt-14 rounded-sm border border-rule bg-card p-6 md:p-8">
      <p className="font-display text-xl text-ink md:text-2xl">Working through something similar?</p>
      <p className="mt-2 max-w-[56ch] text-ink/90">
        A few lines of context are enough to start. Write directly, or use the subject line so the message is easy
        to find.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a className="btn btn-primary" href={mailto(subject)}>
          {label}
        </a>
        <a className="btn btn-secondary" href="/#contact">
          Other ways to get in touch
        </a>
      </div>
    </aside>
  );
}

/** Visible only in the private prototype build. */
export function PrototypeOnly({ children }: { children: ReactNode }) {
  if (isPublicBuild()) return null;
  return (
    <div className="mt-8 rounded-sm border-2 border-dashed border-[#a4262c]/70 bg-[#a4262c]/5 p-4 text-[0.95rem] text-ink">
      <p className="mb-1 font-semibold text-[#8a1f24]">Prototype note — removed from the public build</p>
      {children}
    </div>
  );
}

/** Illustrative imagery band for case and note pages. */
export function CaseFigure({
  name,
  alt,
  caption = "Illustrative image, not the actual property.",
  className = "aspect-[21/9]",
}: {
  name: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure>
      <div className={`media-frame rounded-sm ${className}`}>
        <img
          src={`/images/editorial/${name}-800.webp`}
          srcSet={`/images/editorial/${name}-800.webp 800w, /images/editorial/${name}.webp 1600w`}
          sizes="(min-width: 1240px) 1200px, 100vw"
          width={1600}
          height={900}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption className="mt-2 text-[0.85rem] text-mutedtext">{caption}</figcaption>
    </figure>
  );
}
