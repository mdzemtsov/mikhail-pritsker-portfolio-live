import { SITE, mailto } from "@/lib/site";
import { findVisibleNote, NOTE_AD_SLUG } from "@/content/field-notes";
import NotFound from "@/pages/NotFound";
import DraftRequest from "@/components/site/DraftRequest";
import { NOTE_INVITE } from "@/lib/offers";

export default function NoteAdBuy() {
  const note = findVisibleNote(NOTE_AD_SLUG);
  if (!note) return <NotFound />;
  return (
    <article className="pb-6 pt-10 md:pt-14">
      <header className="container-site">
        <nav aria-label="Breadcrumb" className="text-[0.95rem]">
          <a href="/#notes" className="link-quiet">
            Notes
          </a>
          <span aria-hidden="true" className="px-2 text-mutedtext">/</span>
          <span className="text-mutedtext">{note.series}</span>
        </nav>
        <p className="eyebrow mt-10">{note.series}</p>
        <h1 className="mt-3 max-w-[20ch] text-[2.3rem] leading-[1.05] md:text-[3.6rem]">{note.title}</h1>
        <p className="mt-4 font-display text-[1.25rem] text-cream/75 md:text-[1.4rem]">{note.subtitle}</p>
        <p className="mt-6 inline-block border border-vermilion px-2 py-0.5 text-[0.8rem] font-bold uppercase tracking-wider text-vermilion">
          Illustrative example
        </p>
      </header>
      <div className="container-site mt-10">
        <div className="note-body max-w-[64ch] font-display text-[1.25rem] leading-relaxed md:text-[1.4rem]">
          {note.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="font-body text-[1.05rem]">
            <a href="/#q-01" className="link-quiet font-semibold">
              Try the decision <span aria-hidden="true">→</span>
            </a>
          </p>
        </div>
        {note.linkTopic !== "none" && (
          <div className="mt-12 max-w-[64ch]">
            <DraftRequest offer={note.linkTopic} label={NOTE_INVITE[note.linkTopic]} />
          </div>
        )}
        <aside className="mt-12 max-w-[64ch] border-t border-rule pt-6">
          <p className="font-display text-[1.3rem]">What would you check first?</p>
          <p className="mt-2">
            Send me the short version.{" "}
            <a href={mailto("What I would check first")} className="link-quiet font-semibold">
              Write to {SITE.name.split(" ")[0]}
            </a>
            .
          </p>
        </aside>
      </div>
    </article>
  );
}
