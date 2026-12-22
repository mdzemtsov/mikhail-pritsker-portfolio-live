import { useEffect } from "react";

/** Old or short URLs kept working: a static redirect page that needs no JavaScript. */
export function RedirectPage({ to }: { to: string }) {
  return (
    <section className="container-site py-16">
      <p className="eyebrow">Moved</p>
      <h1 className="mt-3 text-[2rem] md:text-[2.6rem]">This page has moved.</h1>
      <p className="mt-4">
        Continue to{" "}
        <a href={to} className="link-quiet font-semibold">
          {to.startsWith("/#") ? "the home page section" : to}
        </a>
        .
      </p>
    </section>
  );
}

export const ALIASES: Record<string, string> = {
  "/work/tempo": "/#chapter-tempo",
  "/work/foxridge": "/#chapter-foxridge",
  "/work/land": "/#chapter-land",
  "/work": "/#story",
  "/notes/what-is-the-lease-worth": "/notes/how-many-apartments-does-a-3000-ad-buy",
  "/second-question": "/#sq-01",
};

/** Old URLs from the retired booking flow: send visitors straight to the new section. */
export function AutoRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return <RedirectPage to={to} />;
}
