import { visibleNotes, NOTE_PATH } from "@/content/field-notes";
import { mailto } from "@/lib/site";

export default function NotFound() {
  const notes = visibleNotes();
  return (
    <section className="container-site py-20 md:py-28">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-3 text-[2.2rem] md:text-[3rem]">This page doesn't exist.</h1>
      <p className="mt-5 max-w-[58ch]">
        The link may be old, or the page may have moved. These pages do exist:
      </p>
      <ul className="mt-6 space-y-2">
        <li>
          <a href="/" className="link-quiet">Home</a>
        </li>
        <li>
          <a href="/#work" className="link-quiet">Selected work</a>
        </li>
        {notes[0] && (
          <li>
            <a href={NOTE_PATH(notes[0].slug)} className="link-quiet">Field Notes</a>
          </li>
        )}
        <li>
          <a href="/#contact" className="link-quiet">Contact</a>
        </li>
      </ul>
      <p className="mt-10 text-mutedtext">
        If you expected something here,{" "}
        <a href={mailto("Broken link")} className="link-quiet">let me know</a>.
      </p>
    </section>
  );
}
