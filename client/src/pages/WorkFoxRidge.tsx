import { Breadcrumb, CaseCta, PrototypeOnly, WorkMeta, CaseFigure } from "@/components/site/PageBits";
import { FoxRidgeFlow } from "@/components/site/Figures";

export default function WorkFoxRidge() {
  return (
    <article>
      <header className="container-site pb-10 pt-10 md:pt-14">
        <Breadcrumb
          trail={[
            { href: "/", label: "Home" },
            { href: "/#work", label: "Selected work" },
            { href: "/work/foxridge", label: "FoxRidge" },
          ]}
        />
        <p className="eyebrow mt-8">FoxRidge</p>
        <h1 className="mt-3 max-w-[24ch] text-[2.1rem] font-medium leading-[1.08] md:text-[3.1rem]">
          Building an investment business from the ground up.
        </h1>
        <div className="mt-6 max-w-[75ch]">
          <WorkMeta items={["FoxRidge Equity Partners", "Co-Founder and Managing Partner", "Present"]} />
        </div>
      </header>

      <div className="container-site mb-12">
        <CaseFigure name="foxridge-build" alt="A mid-rise residential building under construction at dusk" />
      </div>

      <div className="container-site">
        <div className="note-body max-w-[70ch]">
          <h2>The decision</h2>
          <p>
            How do you build an investment business so that every opportunity is screened, underwritten and approved
            the same way — and so that performance is still watched after closing?
          </p>

          <h2>Scope and my responsibility</h2>
          <p>
            At FoxRidge Equity Partners we pursue multifamily acquisitions in Texas and South Florida. We invest
            alongside our capital partners and agree on how major decisions will be made before closing. As
            Co-Founder and Managing Partner, I helped build the way an opportunity moves from first contact to
            post-closing oversight.
          </p>

          <h2>How an acquisition moves through the firm</h2>
          <div className="my-6">
            <FoxRidgeFlow />
          </div>
          <p>
            The solid steps are processes I helped build: broker coverage, the screening criteria and the
            underwriting review. The capital partner decision and operating oversight are shared. Thresholds and
            decision rules are agreed in advance, and after closing the reporting goes to partners and lenders.
          </p>

          <h2>What changed</h2>
          <p>
            The process exists: the way opportunities are sourced, tested and monitored is written down and shared,
            not carried in one person's head. That matters when partners, brokers and property managers change.
          </p>

          <h2>What remains uncertain</h2>
          <p>
            One real decision that changed during diligence would show this process at work. Deal-specific details
            — financing, partners and properties — are not discussed here.
          </p>
          <PrototypeOnly>
            <p>
              Placeholder for Mikhail: describe one real decision that changed during diligence — what came up, what
              changed and who decided. It will be added to the public page only after you confirm it.
            </p>
          </PrototypeOnly>

          <h2>Related note</h2>
          <p>Who can approve the next capital call? In preparation for Field Notes.</p>
        </div>

        <div className="max-w-[70ch]">
          <CaseCta label="Discuss a partnership" subject="Partnership discussion" />
        </div>
      </div>
    </article>
  );
}
