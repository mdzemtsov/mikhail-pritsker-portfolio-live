import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { themeImage, themeSrcSet, useTheme } from "@/lib/theme";

export default function Thanks() {
  const [paid, setPaid] = useState(false);
  const theme = useTheme();
  useEffect(() => setPaid(new URLSearchParams(window.location.search).get("paid") === "1"), []);
  return (
    <section className="grain relative isolate flex min-h-[90svh] items-center overflow-hidden pb-20 pt-32" aria-labelledby="thanks-title">
      <img
        src={themeImage(theme, "/images/sales/office-day-900.webp", "/images/sales/office-view-900.webp")}
        srcSet={themeSrcSet(theme, "/images/sales/office-day.webp", "/images/sales/office-view.webp")}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="shade-photo absolute inset-0 -z-10" />
      <div className="container-site">
        <div className="glass mx-auto max-w-[44rem] rounded-3xl p-8 text-center md:p-14" role="status">
          <p className="eyebrow justify-center">{paid ? "Payment received" : "Thank you"}</p>
          <h1 id="thanks-title" className="mt-6 text-[2.8rem] md:text-[4rem]">
            {paid ? (
              <>
                Your time is <span className="display-italic">held.</span>
              </>
            ) : (
              <>
                Your request is <span className="display-italic">in.</span>
              </>
            )}
          </h1>
          <p className="mx-auto mt-5 max-w-[48ch] text-cream/80">
            {paid
              ? "Stripe will email you a receipt. Within one business day I’ll confirm the time, send the Zoom link and a short brief to fill in before we meet."
              : "I’ll be in touch shortly with the next steps."}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="/" className="btn btn-primary">
              Back to the site
            </a>
            <a href={`mailto:${SITE.email}`} className="btn btn-outline">
              Email Mikhail
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
