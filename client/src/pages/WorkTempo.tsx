import { Breadcrumb, CaseCta, WorkMeta, CaseFigure } from "@/components/site/PageBits";

const REVIEW_ROWS = [
  "Physical occupancy",
  "Economic occupancy",
  "Concessions (% of gross potential rent)",
  "Delinquency and collections",
  "Controllable expenses per unit",
  "NOI vs underwritten",
];

export default function WorkTempo() {
  return (
    <article>
      <header className="container-site pb-10 pt-10 md:pt-14">
        <Breadcrumb
          trail={[
            { href: "/", label: "Home" },
            { href: "/#work", label: "Selected work" },
            { href: "/work/tempo", label: "Tempo" },
          ]}
        />
        <p className="eyebrow mt-8">Tempo</p>
        <h1 className="mt-3 max-w-[24ch] text-[2.1rem] font-medium leading-[1.08] md:text-[3.1rem]">
          How do you compare 50 properties run by different managers?
        </h1>
        <div className="mt-6 max-w-[75ch]">
          <WorkMeta
            items={[
              "Tempo Family of Funds & Syndications",
              "Director, Asset Management",
              "2023 – July 2025",
              "$250M+ multifamily and mixed-use portfolio",
            ]}
          />
        </div>
      </header>

      <div className="container-site mb-12">
        <CaseFigure name="tempo-community" alt="Garden-style apartment buildings with lit windows at dusk" />
      </div>

      <div className="container-site">
        <div className="note-body max-w-[70ch]">
          <h2>The decision</h2>
          <p>
            A $250M+ portfolio of multifamily and mixed-use properties, most of it in lease-up or stabilization, run
            day to day by more than ten different property management firms. Each firm reported a little differently:
            different occupancy definitions, different expense lines, different timing. The question was how to tell,
            property by property, whether performance was on track — and who owned the next action when it wasn't.
          </p>

          <h2>Scope and my responsibility</h2>
          <p>
            As Director, Asset Management at Tempo Family of Funds &amp; Syndications from 2023 to July 2025, I owned
            the quarterly and ad hoc investor reporting, validated the monthly cash-flow distributions to LPs, built
            the variance, forecasting and cash-flow dashboards, and designed and controlled the CapEx programs. The
            property management firms ran the assets. My job was to make their performance comparable and to see that
            follow-up happened.
          </p>

          <h2>What changed</h2>
          <p>
            I worked with more than ten property management firms and established common reporting standards with our
            GP partners. In my view, I contributed to occupancy recovery, lower operating expenses and closer
            alignment between actual and underwritten NOI. That is my account of my contribution, not a claim for the
            whole result.
          </p>

          <h2>Evidence: an operating review</h2>
          <p>The table below is the format used for a monthly review. It is illustrative; no property data is shown.</p>
          <div className="my-6 overflow-x-auto">
            <table className="data-table min-w-[680px]">
              <caption>
                Illustrative review format. Plan, actual and variance values would come from the property management
                firm's monthly report and are deliberately left blank here.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Metric</th>
                  <th scope="col">Plan</th>
                  <th scope="col">Actual</th>
                  <th scope="col">Variance</th>
                  <th scope="col">Action owner</th>
                  <th scope="col">Review date</th>
                </tr>
              </thead>
              <tbody>
                {REVIEW_ROWS.map((m) => (
                  <tr key={m}>
                    <th scope="row">{m}</th>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Each line has one owner and one date. If a line is off plan, the review ends with the action and the
            person who takes it — not with the explanation.
          </p>

          <h2>What remains uncertain</h2>
          <p>
            Property-level results, portfolio totals and LP outcomes are not shown here. What this page documents is
            the reporting standard, the review routine and the coordination between firms.
          </p>

          <h2>Related note</h2>
          <p>What I ask when a property misses budget. In preparation for Field Notes.</p>
        </div>

        <div className="max-w-[70ch]">
          <CaseCta label="Discuss a portfolio" subject="Portfolio review" />
        </div>
      </div>
    </article>
  );
}
