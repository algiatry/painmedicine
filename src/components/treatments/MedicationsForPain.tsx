import { figureSources } from "@/lib/figureSources";
import MedicineComparison from "./MedicineComparison";
import Link from "next/link";
import { JournalSequence } from "@/components/science/JournalFigure";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import TreatmentPathwayInteractive from "../science/TreatmentPathwayInteractive";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function MapFigure() {
  return (
    <JournalSequence
      title="Where pain medications act"
      source={{ label: "Sources: medication reviews and guidelines", href: "#refs-heading" }}
      description="Examples by site and mechanism along the pain pathway: anti-inflammatory medications at tissue, signal blockers at the nerve, medications affecting spinal signaling, and centrally acting medications."
      sources={figureSources.medicationSites}
      caption="These examples show where medicines can affect pain signals. Some drugs act at several sites, and researchers are still studying how acetaminophen works. The location of pain alone cannot tell you which medicine will help."
      stages={[
        { name: "Tissue", lines: ["NSAIDs reduce inflammatory signaling."] },
        { name: "Nerve", lines: ["Suzetrigine blocks signal transmission.", "Topicals include lidocaine and capsaicin."] },
        { name: "Spinal cord", lines: ["Gabapentinoids calm sensitized signaling.", "SNRIs and tricyclics affect pain control."] },
        { name: "Brain", lines: ["Opioids act centrally.", "Acetaminophen: mechanism debated."] },
      ]}
    />
  );
}

/**
 * Figure 2 – match the mechanism: which families fit which pain type,
 * including the notable poor fit in each column.
 */
function MatchFigure() {
  const cols = [
    {
      title: "Nociceptive",
      sub: "tissue & inflammation",
      fits: ["NSAIDs", "Acetaminophen", "Topical NSAIDs"],
      miss: "Nerve-pain drugs",
    },
    {
      title: "Neuropathic",
      sub: "nerve damage",
      fits: ["Gabapentinoids", "SNRIs · tricyclics", "Topical lidocaine"],
      miss: "NSAIDs",
    },
    {
      title: "Nociplastic",
      sub: "sensitized pain system",
      fits: ["Exercise & brain-targeted care", "Duloxetine (modest)"],
      miss: "Opioids",
    },
  ];
  return (
    <Figure caption="Different types of pain tend to respond to different treatments. Each column also shows one that is usually a poor fit. Many people have more than one type of pain, so a plan may combine treatments (Finnerup 2015; ACP; CDC 2022).">
      <dl className="grid gap-3 text-sm text-slate-800 sm:grid-cols-3">
        {cols.map(({ title, sub, fits, miss }) => (
          <div key={title} className="rounded-md border border-slate-300 bg-white/60 p-3">
            <dt className="font-semibold">{title}</dt>
            <dd>
              <p className="text-slate-700">{sub}</p>
              <ul className="my-2 list-disc space-y-1 ps-4 marker:text-teal-700">
                {fits.map((fit) => <li key={fit}>{fit}</li>)}
              </ul>
              <p className="border-t border-slate-300 pt-2"><strong>Poor fit:</strong> {miss}</p>
            </dd>
          </div>
        ))}
      </dl>
    </Figure>
  );
}

export default function MedicationsForPain() {
  return (
    <div>
      <H2 id="types">Common pain relievers by class, use and risk</H2>
      <P>
        Find the active ingredient on your package or prescription. Look for
        it in the table, then follow the group name for the full guide.
        A group can describe how a drug works or how you use it. For example,
        diclofenac gel is both a topical treatment and an anti-inflammatory
        medicine called an NSAID.
      </P>
      <MedicineComparison />
      <P>
        <Link className={link} href="/treatments/pain-medicines-and-kidney-disease">
          How does kidney disease affect my choice of pain medicine?
        </Link>{" "}
        Learn why a pharmacist may ask about your latest kidney test.
      </P>
      <P>
        Two products for different symptoms can contain the same ingredient.
        Different ingredients can also carry overlapping risks.{" "}
        <Link className={link} href="/treatments/medication-organ-safety#labels">Practice comparing two Drug Facts labels</Link>{" "}
        and ask a pharmacist to check your full list before combining medicines.
      </P>

      <P>
        Compare{" "}
        <Link className={link} href="/treatments/pain-management-without-opioids">
          nonopioid options for chronic pain
        </Link>{" "}
        by condition, including movement, behavioral therapies and medicines.
      </P>

      <H2 id="what-are-pain-medications">What are pain medications?</H2>
      <P>
        Pain medications, also called analgesics, can reduce pain by changing
        inflammation or the way nerves, the spinal cord and the brain process
        signals. Some are sold over the counter and others require a prescription.
        Even products sold without a prescription can cause serious side effects.
      </P>
      <KeyTakeaways items={[
        "The cause of pain, other medicines and health conditions all affect which options make sense.",
        "Ask what improvement to expect, when to check progress and what side effects need attention.",
        "A treatment plan may include movement, rehabilitation and other ways to improve daily function.",
      ]} />
      <P>
        The <Link href="/treatments/comparing-your-options" className={link}>treatment comparison guide</Link>{" "}
        explains how medicines fit alongside other approaches.
      </P>
      <TreatmentPathwayInteractive />

      <H2 id="the-map">Where do pain medicines work?</H2>
      <MapFigure />
      <P>
        Pain signals travel from the body, along nerves, to the spinal cord and
        brain. Medicines can act at different points:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>In the sore area:</strong> anti-inflammatory medicines lower the chemicals that cause pain and swelling.</li>
        <li><strong>In the nerves:</strong> numbing medicines and suzetrigine block signals on the way.</li>
        <li><strong>In the spinal cord:</strong> gabapentin and pregabalin calm signals. Some antidepressants boost the body&rsquo;s own pain control.</li>
        <li><strong>In the brain:</strong> opioids change how pain feels. Acetaminophen seems to work here too, but how is not fully understood.</li>
      </ul>
      <P>
        Learn more about{" "}
        <Link className={link} href="/understanding-pain/how-pain-works">how pain works</Link>.
      </P>

      <H2 id="everyday">Which pain relievers reduce inflammation?</H2>
      <P>
        Ibuprofen and naproxen are nonsteroidal anti-inflammatory drugs
        (NSAIDs). They can relieve pain and reduce inflammation. Diclofenac
        gel is also an NSAID. Other topical medicines, such as lidocaine
        and capsaicin, work differently.
      </P>
      <P>
        Acetaminophen (paracetamol) relieves pain and lowers fever but has
        little effect on inflammation. Too much can damage the liver.
        NSAIDs can cause stomach bleeding and can affect the kidneys and heart.
        Compare <Link href="/treatments/acetaminophen-and-nsaids" className={link}>
          acetaminophen and NSAIDs
        </Link>{" "}
        or review <Link href="/treatments/medication-organ-safety" className={link}>
          risks and overlapping ingredients
        </Link> with a pharmacist.
      </P>

      <H2 id="topicals">How do topical pain medicines work?</H2>
      <P>
        You put a topical medicine on the skin over the sore area. Less of it
        reaches the rest of your body than with a pill. It works best for joints
        near the surface, such as a knee or hand. A hip is too deep.
      </P>
      <P>
        Read about{" "}
        <Link className={link} href="/treatments/topicals-for-pain">diclofenac gel, lidocaine and capsaicin</Link>.
      </P>

      <H2 id="nerve-pain">Which medicines can help nerve pain?</H2>
      <P>
        Gabapentin and pregabalin are seizure medicines that can also help
        with some types of nerve pain. Duloxetine and amitriptyline are
        antidepressants that clinicians may prescribe for pain even when
        someone has no depression. The cause matters. A medicine that helps
        after shingles may do little for sciatica.
      </P>
      <P>
        <Link href="/treatments/antidepressants-and-anticonvulsants#compare" className={link}>
          Compare four medicines for nerve pain
        </Link>{" "}
        and see what to ask about dizziness, sleepiness and interactions
        with other medicines.
      </P>

      <H2 id="muscle-relaxants">Is there a best pain reliever for muscle pain?</H2>
      <P>
        Muscle soreness and a painful spasm can feel different. Ask what
        might be causing your symptoms before choosing a medicine.
        Clinicians sometimes consider
        a short course for painful muscle spasms. Some medicines in this
        group cause drowsiness that can affect driving.
      </P>
      <P>
        In an emergency department trial of adults with recent low back pain
        without pain radiating down the leg, adding cyclobenzaprine to naproxen
        did not improve function at one week compared with adding a placebo.
        The study cannot answer the same question for every type of muscle pain.
        Read more about{" "}
        <Link href="/treatments/muscle-relaxants-for-pain" className={link}>muscle relaxants and back pain</Link>.
      </P>

      <H2 id="opioids">When are opioids considered for pain?</H2>
      <P>
        A clinician may consider opioids for severe pain after surgery,
        cancer pain or comfort at the end of life. For long-term pain,
        the benefits and risks can change over time. Read about{" "}
        <Link href="/treatments/opioids-for-acute-pain" className={link}>short-term relief</Link>,{" "}
        <Link href="/treatments/opioid-stewardship" className={link}>safer opioid use</Link>{" "}
        and how a clinician can help with{" "}
        <Link href="/treatments/tapering-opioids" className={link}>gradual dose reductions</Link>. If use has become hard to control, the
        SAMHSA helpline is 1-800-662-4357.
      </P>

      <H2 id="new-class">How does suzetrigine work?</H2>
      <P>
        In January 2025 the FDA approved{" "}
        <Link href="/treatments/suzetrigine" className={link}>
          suzetrigine (Journavx)
        </Link>{" "}
        for moderate to severe acute pain in adults. It blocks a channel
        called NaV1.8 that helps nerves carry pain signals. The{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pipeline
        </Link>{" "}
        tracks other treatments in development. To see how researchers assessed
        relief, compare the <Link href="/research-observatory/pain-after-surgery" className={link}>pain measures in four surgical trials</Link>.
      </P>

      <H2 id="good-pain-reliever">What is a good pain reliever?</H2>
      <P>
        A good pain reliever is not simply the strongest one. It should:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>
          <strong>Fit your type of pain.</strong> An anti-inflammatory may help a
          sprain or sore joint. Burning or shooting nerve pain often needs a
          different medicine.
        </li>
        <li>
          <strong>Be safe enough for you.</strong> This depends on your liver,
          kidneys, heart and stomach, and on your other medicines.
        </li>
        <li>
          <strong>Have a clear goal and end point.</strong> Know what should
          improve, and when to stop if it does not.
        </li>
      </ul>
      <P>
        For <strong>new low back pain</strong>, the American College of Physicians
        suggests starting with heat, massage or other care without medicine. If you
        want a medicine, it lists anti-inflammatories or muscle relaxants. For back
        pain that has lasted more than 12 weeks, it suggests exercise and other care
        first, then anti-inflammatories.
      </P>

      <H2 id="right-for-you">Which pain reliever is right for you?</H2>
      <P>
        Only a clinician or pharmacist who knows your history can help you choose.
        Think about these questions before you talk with them:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>
          <strong>What kind of pain is it?</strong> Aching and swelling can point to
          inflammation. Burning, shooting or tingling can point to{" "}
          <Link className={link} href="/conditions/neuropathic-pain">nerve pain</Link>. Pain all over, with poor
          sleep and fatigue, may come from a{" "}
          <Link className={link} href="/understanding-pain/types-of-pain">sensitive nervous system</Link>, and
          movement may help more than medicine.
        </li>
        <li>
          <strong>What is your health history?</strong> Liver disease or regular
          alcohol use can make acetaminophen riskier. Kidney or heart disease, high
          blood pressure, past ulcers, blood thinners and older age can make NSAIDs
          riskier. See our guides to{" "}
          <Link className={link} href="/treatments/pain-medicines-and-kidney-disease">kidney disease</Link> and{" "}
          <Link className={link} href="/treatments/pain-medicines-and-liver-disease">liver disease</Link>.
        </li>
        <li>
          <strong>Where is the pain?</strong> A gel or patch may suit one small area,
          such as a knee. It will not help pain all over.
        </li>
        <li>
          <strong>What else do you take?</strong> Many products contain
          acetaminophen. NSAIDs can interact with blood pressure medicines and blood
          thinners. A pharmacist can check.
        </li>
        <li>
          <strong>How long has it hurt?</strong> If pain has lasted more than three
          months, ask for a fresh look at the cause.
        </li>
      </ul>
      <P>
        If your first choices are not safe or have not helped, you still have
        options. A{" "}
        <Link className={link} href="/what-is-pain-medicine">pain specialist</Link> can help you work through them.
      </P>

      <H2 id="strongest">Does a stronger painkiller give more relief?</H2>
      <MatchFigure />
      <P>
        A medicine can be potent at a small dose and still do little for
        your particular pain. For example, an anti-inflammatory may help a
        swollen joint but have little effect on burning from an injured nerve.
        If you have{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>
          more than one type of pain
        </Link>, ask which symptom each treatment aims to improve.
      </P>

      <H2 id="ask">Questions to ask your clinician</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>What do you think is causing my pain, and does this medicine treat it?</li>
        <li>What should get better, and by when?</li>
        <li>What are the risks with my health and my other medicines?</li>
        <li>Could a gel or patch work instead?</li>
        <li>How and when would I stop?</li>
      </ul>
      <P>
        If you have taken the same medicines for a long time, ask for a review. They
        may no longer be the right fit. Do not stop a prescribed medicine suddenly
        without advice.
      </P>
    </div>
  );
}
