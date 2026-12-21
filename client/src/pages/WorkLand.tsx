import { Breadcrumb, CaseCta, WorkMeta, CaseFigure } from "@/components/site/PageBits";
import { LandFramework } from "@/components/site/Figures";

export default function WorkLand() {
  return (
    <article>
      <header className="container-site pb-10 pt-10 md:pt-14">
        <Breadcrumb
          trail={[
            { href: "/", label: "Home" },
            { href: "/#work", label: "Selected work" },
            { href: "/work/land", label: "Land" },
          ]}
        />
        <p className="eyebrow mt-8">City Asset Management</p>
        <h1 className="mt-3 max-w-[24ch] text-[2.1rem] font-medium leading-[1.08] md:text-[3.1rem]">
          When should a landowner sell or bring in a developer?
        </h1>
        <div className="mt-6 max-w-[75ch]">
          <WorkMeta
            items={[
              "City Asset Management LLC",
              "Director, Asset Management",
              "2011 – 2018",
              "15,000+ hectares under management",
            ]}
          />
        </div>
      </header>

      <div className="container-site mb-12">
        <CaseFigure name="land-fields" alt="Aerial view of open land parcels divided by country roads" />
      </div>

      <div className="container-site">
        <div className="note-body max-w-[70ch]">
          <h2>The decision</h2>
          <p>
            A landowner holds more than 15,000 hectares. Sell the land now, or stay in the deal with a homebuilder and
            share the development?
          </p>

          <h2>Scope and my responsibility</h2>
          <p>
            As Director, Asset Management at City Asset Management LLC from 2011 to 2018, I oversaw asset management of
            the land portfolio: acquisitions, rezoning, entitlements, utilities and monetization. I structured joint
            ventures with homebuilders.
          </p>

          <h2>Sale or joint venture: a framework</h2>
          <div className="my-6">
            <LandFramework />
          </div>
          <p>
            The right answer depends on how long the owner can wait, how much control matters and how much execution
            work the owner can carry.
          </p>

          <h2>The question I'd ask</h2>
          <p>
            Which obligations can the owner realistically carry — funding, timing, entitlement work and the
            partnership — for the years the deal will last? A sale prices the land once. A joint venture prices it
            many times over, and every price depends on the next milestone.
          </p>

          <h2>What this page is not</h2>
          <p>
            The 15,000+ hectares describes the land portfolio under management at City Asset Management LLC between
            2011 and 2018. It is not the firm's net assets, and it is not a count of transactions closed.
          </p>

          <h2>Related note</h2>
          <p>Sell the land or stay in the deal? In preparation for Field Notes.</p>
        </div>

        <div className="max-w-[70ch]">
          <CaseCta label="Discuss a joint venture" subject="Joint venture discussion" />
        </div>
      </div>
    </article>
  );
}
