import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const link = "font-semibold text-brand-strong underline underline-offset-4";

const examples = [
  {
    products: [["Pain reliever", "Acetaminophen"], ["Cold remedy", "Acetaminophen, dextromethorphan"]],
    question: "Which ingredient appears twice?",
    answer: "Both products contain acetaminophen. The cold remedy counts toward the same daily total. FDA guidance warns against using more than one acetaminophen product at a time.",
  },
  {
    products: [["Pain reliever", "Ibuprofen"], ["Arthritis pain reliever", "Naproxen sodium"]],
    question: "Why could different ingredients still overlap?",
    answer: "Ibuprofen and naproxen are both NSAIDs. Combining them can increase the risk of stomach bleeding and kidney injury. Check the warnings and ask a pharmacist about overlapping drug classes.",
  },
];

function LabelExamples() {
  return (
    <div className="my-6 space-y-5">
      {examples.map(({ products, question, answer }) => (
        <div key={question} className="rounded-xl border border-line p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {products.map(([product, ingredients]) => (
              <div key={product} className="rounded-lg bg-note p-3">
                <p className="font-bold text-ink">{product}</p>
                <p className="mt-2 text-sm text-muted">Active ingredients</p>
                <p>{ingredients}</p>
              </div>
            ))}
          </div>
          <details className="mt-2">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold text-brand-strong">{question}</summary>
            <p>{answer}</p>
          </details>
        </div>
      ))}
    </div>
  );
}

export default function MedicationOrganSafety() {
  return (
    <div>
      <KeyTakeaways items={[
        "Check the active ingredients on pain, cold and sleep products for duplicates.",
        "Too much acetaminophen can cause severe liver damage even before you feel sick.",
        "Ibuprofen and naproxen can affect kidney function, blood pressure and the risk of stomach bleeding.",
      ]} />

      <H2 id="labels">Can you spot the overlap on two medicine labels?</H2>
      <P>
        Look for <strong>Active ingredient</strong> near the top of the US Drug
        Facts panel. Compare these simplified, fictional examples, then open
        each question to check your answer. Real labels also list the amount
        of each ingredient, warnings and directions.
      </P>
      <LabelExamples />
      <P>
        A prescription label may shorten acetaminophen to <strong>APAP</strong>.
        If you are unsure, show both packages to a pharmacist before using them.
        <Link className={link} href="/treatments/acetaminophen-and-nsaids"> Compare acetaminophen and NSAIDs</Link>.
      </P>

      <H2 id="the-map">How can pain medicines affect different organs?</H2>
      <P>
        Your liver breaks down acetaminophen. Too much can damage it.
        Nonsteroidal anti-inflammatory drugs (NSAIDs) ease pain by lowering
        chemicals called prostaglandins. Those same chemicals help protect your
        stomach and keep blood flowing to your kidneys.
      </P>
      <OrganMapFigure />

      <H2 id="liver">How does acetaminophen add up across products?</H2>
      <P>
        The FDA adult maximum of <strong>4,000 milligrams in 24 hours</strong>{" "}
        includes acetaminophen from every prescription and over-the-counter
        product combined. Product labels may set lower limits. The maximum is
        not a personal dosing recommendation. Liver disease and alcohol use
        can change the risk. See{" "}
        <Link href="/treatments/pain-medicines-and-liver-disease" className={link}>questions to ask about pain medicines and liver disease</Link>.
      </P>

      <H2 id="kidneys">When can NSAIDs affect kidney function?</H2>
      <P>
        NSAIDs can reduce blood flow to the kidneys. The risk is higher if you
        are dehydrated or have kidney disease or heart failure.
      </P>
      <P>
        One risky mix is called the <strong>triple whammy</strong>. It is an
        NSAID, a blood pressure medicine called an ACE inhibitor or ARB, and a
        water pill (diuretic). Together they can cause sudden kidney damage. Ask
        your pharmacist to check your prescriptions along with anything you buy
        without one. Learn more about{" "}
        <Link href="/treatments/pain-medicines-and-kidney-disease" className={link}>pain medicines and kidney disease</Link>.
      </P>

      <H2 id="heart">What does the heart warning mean?</H2>
      <P>
        Non-aspirin NSAIDs can raise blood pressure, worsen heart failure and
        increase the risk of heart attack or stroke. The risk can begin in the
        first weeks of use and may increase at higher doses or with longer use.
        People with existing heart disease have a higher starting risk.
      </P>

      <H2 id="gut">What are the warning signs of stomach bleeding?</H2>
      <P>
        <strong>Seek emergency care for black, tarry stools, bloody stools or
        vomit that contains blood or looks like coffee grounds.</strong>{" "}
        NSAIDs can cause ulcers and bleeding. Older age, a previous ulcer,
        blood thinners, corticosteroids and alcohol can increase the risk.
      </P>

      <H2 id="combinations">Which combinations should I ask about?</H2>
      <CombinationStackFigure />
      <P>
        Alongside duplicate ingredients and kidney risks, ask about medicines
        that affect alertness and breathing. Combining opioids with alcohol,
        benzodiazepines or other sedatives can slow or stop breathing.{" "}
        <strong>Call 911 if someone cannot be woken or is breathing slowly, and
        give naloxone if you have it.</strong>
        <Link href="/treatments/opioid-stewardship" className={link}> Read about opioid safety</Link>.
      </P>

      <H2 id="practical">What should I bring to a medication review?</H2>
      <P>
        Bring packages or clear photos of the labels for prescriptions,
        nonprescription medicines, cold remedies, sleep aids and supplements.
        Include occasional products. Ask your pharmacist, “Do any of these
        repeat an ingredient, work in the same way or interact with my other
        medicines?” Share the updated list with each prescriber.
      </P>
    </div>
  );
}

function OrganMapFigure() {
  const organs: {
    y: number;
    name: string;
    drug: string;
    note: string;
    tone: "nerve" | "signal" | "caution";
  }[] = [
    { y: 0, name: "Liver", drug: "acetaminophen", note: "4,000 mg/24 h – all products combined", tone: "signal" },
    { y: 1, name: "Kidneys", drug: "NSAIDs", note: "blood-flow prostaglandins · the triple whammy", tone: "caution" },
    { y: 2, name: "Heart & vessels", drug: "NSAIDs", note: "2015 FDA warning · BP elevation", tone: "caution" },
    { y: 3, name: "Stomach", drug: "NSAIDs", note: "mucosal shield · ulcer & bleed risk", tone: "signal" },
  ];
  const colors = {
    nerve: { edge: FIG.nerve, ground: FIG.nerveGround, text: FIG.nerveDark },
    signal: { edge: FIG.signalDark, ground: FIG.signalGround, text: FIG.signalTextDark },
    caution: { edge: FIG.cautionEdge, ground: FIG.cautionGround, text: FIG.cautionText },
  } as const;

  return (
    <Figure
      sources={figureSources.organ}
      caption="Acetaminophen and NSAIDs have different risks. Product labels and individual limits may be lower than the FDA adult maximum shown here."
    >
      <svg
        role="img"
        aria-labelledby="organ-map-title organ-map-desc"
        viewBox="0 0 740 340"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="organ-map-title">
          Organ-by-organ safety map for common pain medications
        </title>
        <desc id="organ-map-desc">
          Four stacked cards (liver, kidneys, heart and vessels, stomach)
          showing which medication class stresses each organ and its key
          safety boundary.
        </desc>
        {organs.map((o) => {
          const top = 16 + o.y * 80;
          const c = colors[o.tone];
          return (
            <g key={o.name}>
              <rect
                x="20"
                y={top}
                width="700"
                height="64"
                rx="10"
                fill={c.ground}
                stroke={c.edge}
                strokeOpacity="0.7"
              />
              <text x="44" y={top + 27} fontSize="15" fontWeight="700" fill={FIG.ink}>
                {o.name}
              </text>
              <text x="44" y={top + 47} fontSize="12" fill={FIG.textMid}>
                {o.drug}
              </text>
              <text x="700" y={top + 37} textAnchor="end" fontSize="12.5" fontWeight="600" fill={c.text}>
                {o.note}
              </text>
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

function CombinationStackFigure() {
  return (
    <Figure
      sources={figureSources.combinations}
      caption="Three combinations to review with a pharmacist, including products sold without a prescription."
    >
      <svg
        role="img"
        aria-labelledby="stack-title stack-desc"
        viewBox="0 0 740 210"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="stack-title">Three dangerous combination patterns</title>
        <desc id="stack-desc">
          Three cards: hidden acetaminophen stacking across cold and pain
          products; the NSAID plus blood-pressure pill plus diuretic triple
          whammy; and opioids or sedatives combined with benzodiazepines,
          sleep aids, or alcohol.
        </desc>
        {[
          {
            x: 20,
            title: "Hidden acetaminophen",
            lines: ["Rx combination painkiller", "+ cold / sleep product", "→ excess acetaminophen"],
            ground: FIG.signalGround,
            edge: FIG.signalDark,
            text: FIG.signalTextDark,
          },
          {
            x: 267,
            title: "The triple whammy",
            lines: ["NSAID", "+ ACE inhibitor / ARB", "+ diuretic → kidney strain"],
            ground: FIG.cautionGround,
            edge: FIG.cautionEdge,
            text: FIG.cautionText,
          },
          {
            x: 513,
            title: "Slowed breathing",
            lines: ["opioid or sedative", "+ benzodiazepine / alcohol", "→ breathing suppression"],
            ground: FIG.cautionGround,
            edge: FIG.caution,
            text: FIG.cautionTextDark,
          },
        ].map((card) => (
          <g key={card.title}>
            <rect x={card.x} y="20" width="207" height="170" rx="10" fill={card.ground} stroke={card.edge} />
            <text x={card.x + 103} y="52" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
              {card.title}
            </text>
            {card.lines.map((l, i) => (
              <text
                key={l}
                x={card.x + 103}
                y={86 + i * 26}
                textAnchor="middle"
                fontSize="12"
                fontWeight={i === 2 ? 700 : 400}
                fill={i === 2 ? card.text : FIG.textMid}
              >
                {l}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </Figure>
  );
}
