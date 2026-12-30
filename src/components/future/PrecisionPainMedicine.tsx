import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const GROUPS = [
  {
    x: 20,
    cx: 136,
    accent: FIG.muted,
    title: "Poor metabolizer",
    sub: "low enzyme activity",
    pct: 0.15,
    pctLabel: "little morphine",
    out1: "Less conversion –",
    out2: "relief may be limited",
  },
  {
    x: 282,
    cx: 398,
    accent: FIG.nerve,
    title: "Normal metabolizer",
    sub: "usual enzyme activity",
    pct: 0.55,
    pctLabel: "expected morphine",
    out1: "Typical conversion –",
    out2: "pain relief varies",
  },
  {
    x: 544,
    cx: 660,
    accent: FIG.signalDark,
    title: "Ultrarapid metabolizer",
    sub: "high enzyme activity",
    pct: 0.95,
    pctLabel: "too much morphine",
    out1: "Too much, too fast –",
    out2: "risk of dangerous toxicity",
  },
];

function MetabolizerFigure() {
  return (
    <Figure sources={figureSources.codeine} caption="The same dose of codeine, three different people. These examples illustrate how CYP2D6 activity affects conversion to morphine. The bars show relative amounts only.">
      <svg
        role="img"
        aria-labelledby="pgx-title pgx-desc"
        viewBox="0 0 780 250"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="pgx-title">CYP2D6 and codeine – the metabolizer spectrum</title>
        <desc id="pgx-desc">
          Three cards for poor, normal, and ultrarapid metabolizers, each showing
          how much morphine the body makes from the same codeine dose and the
          resulting outcome.
        </desc>
        {GROUPS.map((g) => (
          <g key={g.title}>
            <rect x={g.x} y="16" width="232" height="218" rx="14" fill={FIG.white} stroke={FIG.soft} />
            <rect x={g.x} y="16" width="232" height="6" rx="3" fill={g.accent} />
            <text x={g.cx} y="52" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={FIG.ink}>
              {g.title}
            </text>
            <text x={g.cx} y="72" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={g.accent}>
              {g.sub}
            </text>
            <text x={g.cx} y="104" textAnchor="middle" fontSize="12" fill={FIG.muted}>
              codeine → morphine
            </text>
            <rect x={g.x + 26} y="116" width="180" height="14" rx="7" fill={FIG.soft} />
            <rect x={g.x + 26} y="116" width={180 * g.pct} height="14" rx="7" fill={g.accent} />
            <text x={g.cx} y="152" textAnchor="middle" fontSize="12" fill={FIG.muted}>
              {g.pctLabel}
            </text>
            <text x={g.cx} y="188" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={FIG.ink}>
              {g.out1}
            </text>
            <text x={g.cx} y="206" textAnchor="middle" fontSize="13.5" fill={FIG.textMid}>
              {g.out2}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export default function PrecisionPainMedicine() {
  return (
    <div>
      <MetabolizerFigure />

      <KeyTakeaways
        items={[
          <>A genetic result can help explain <strong>why a drug may fail or cause harm</strong>.</>,
          <>A useful test should change a decision you and your clinician face.</>,
          <>Judge the plan by pain relief, side effects and what you can do each day.</>,
        ]}
      />

      <H2 id="genes">Why can the same dose of codeine affect people differently?</H2>
      <P>
        Pharmacogenomics studies how genes influence your response to medicines.
        The CYP2D6 gene provides instructions for an enzyme that converts
        codeine into morphine. People with very little enzyme activity
        (poor metabolizers) may get little relief. Ultrarapid metabolizers
        can make enough morphine to slow breathing dangerously.
      </P>
      <P>
        The Clinical Pharmacogenetics Implementation Consortium (CPIC)
        recommends avoiding codeine and tramadol in both groups. This
        guidance explains how to use a result you already have. Whether
        to order a test is a separate decision. Some medicines can slow
        this enzyme, so bring your current medication list along with your report.
      </P>
      <P>
        Because codeine and tramadol are opioids, one note belongs here as much
        as anywhere: if you or someone you love is struggling with opioid or
        other substance use, the SAMHSA National Helpline is free, confidential,
        and open 24/7 at <strong>1-800-662-HELP (4357)</strong>.
      </P>

      <H2 id="trials">Did genetic guidance improve chronic pain?</H2>
      <P>
        An <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/30670877/">early study</a>{" "}
        looked at 45 people taking tramadol or codeine who had intermediate
        or poor CYP2D6 activity. At three months, <strong>24% with guided
        care and 0% with usual care</strong> reported at least a 30% drop
        in their combined pain score. The small subgroup makes those
        percentages uncertain. People with normal activity showed no clear benefit.
      </P>
      <P>
        A <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/42878248/">larger randomized trial</a>{" "}
        enrolled 1,048 adults with chronic pain. Of those, 282 had results
        or medication interactions that prompted a prescribing recommendation.
        Here is what happened in that group.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li><strong>Prescribing.</strong> Treatment matched the guidance
          for 26.8% in the guided group and 27.1% in usual care.</li>
        <li><strong>Pain.</strong> At three months, average pain scores fell
          by 0.8 points with guidance and 0.7 with usual care. The researchers
          found no clear advantage.</li>
      </ul>
      <P>
        People whose treatment changed to match their results did better
        in a follow-up analysis. Researchers did not randomly assign who
        actually switched medicines, so other differences could explain that finding.
      </P>

      <H2 id="safety">Can a test help prevent a serious reaction?</H2>
      <P>
        Suppose your clinician suggests carbamazepine for{" "}
        <Link className="underline" href="/conditions/trigeminal-neuralgia">trigeminal neuralgia</Link>.
        A genetic variant called HLA-B*15:02 raises the risk of rare,
        potentially life-threatening skin reactions to carbamazepine and
        oxcarbazepine. CPIC recommends avoiding these drugs in people who
        carry the variant and have never taken the respective medicine.
        Ask whether screening applies to you before starting. A negative
        result cannot guarantee that a medicine is safe or will relieve pain.
      </P>

      <H2 id="mechanism">What can personalized care achieve without a DNA test?</H2>
      <P>
        Clinicians can use the <Link className="underline" href="/understanding-pain/types-of-pain">type of pain</Link>,
        symptoms and limits on activity to guide care. For example, two people
        with <Link className="underline" href="/conditions/low-back-pain">low back pain</Link>{" "}
        may need different levels of support to get back to work.
      </P>
      <P>
        In the UK STarT Back trial, clinicians matched care to the risk of
        lasting disability. Among 851 participants, the matched group improved
        by about one extra point on a 24-point disability scale at one year
        compared with usual best practice. The study also found a small gain
        in health-related quality of life.
      </P>
      <P>
        In the US MATCH trial, clinicians used a risk questionnaire for
        about half their patients and made similar treatment recommendations
        to before. Researchers found no clear improvement in pain or function.
        Ask what extra support a high risk score would make available.
      </P>

      <H2 id="biomarkers">Can a biomarker predict recovery?</H2>
      <P>
        A biomarker is a measurable biological feature. For example, researchers
        found <Link className="underline" href="/future-of-pain-medicine/epigenetics#surgery">DNA marks before surgery</Link>{" "}
        associated with persistent pain in a study of 166 adolescents.
        That finding leaves open whether using those marks to choose care
        helps patients recover. Your description of pain matters whatever
        a test shows.
      </P>

      <H2 id="ai">What if software recommends a treatment?</H2>
      <P>
        Ask whether researchers tested the prediction in people with your
        condition outside the group used to develop the software. A useful
        next question is how often the tool missed people who needed help.
      </P>

      <H2 id="fit">What should I ask before paying for testing?</H2>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li>Which medicine are we considering, and how would each result change the plan?</li>
        <li>Could a drug interaction or a previous reaction already explain my symptoms?</li>
        <li>What will I pay, and who will review the full report with me?</li>
        <li>When will we compare side effects, sleep and a daily goal such as walking to the store?</li>
      </ul>
      <P>
        Review results with a prescriber or pharmacist before changing a dose
        or stopping treatment. Bring a <Link className="underline" href="/understanding-pain/measuring-pain">record of pain and activity</Link>{" "}
        so you can judge together whether a change helped.
      </P>
    </div>
  );
}
