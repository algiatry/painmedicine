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
    <Figure caption="Match the mechanism: what tends to help each pain type, and the famous poor fit in each column. Mixed pain is common, which is why real regimens are often combinations (Finnerup 2015; ACP; CDC 2022).">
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

      <H2 id="the-map">The map: where each family acts</H2>
      <MapFigure />
      <P>
        Reading the map from top to bottom: at the <strong>tissue</strong>,
        anti-inflammatory drugs blunt the chemical alarm of injury. At the{" "}
        <strong>nerve</strong>, local anesthetics, and now a new drug class,
        quiet the signal in transit. At the <strong>spinal cord</strong>, some
        medications calm sensitized signaling while others strengthen the
        body&rsquo;s own descending &ldquo;brakes.&rdquo; And in the{" "}
        <strong>brain</strong>, opioids and acetaminophen work on how loudly
        the alarm is experienced. The stations are the same ones described in{" "}
        <Link href="/understanding-pain/how-pain-works" className={link}>
          how pain works
        </Link>{" "}
        – every pain medication ever made is an intervention somewhere on that
        pathway.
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
        Some of the most quietly useful pain medications never have to
        travel through the stomach. The{" "}
        <Link href="/treatments/topicals-for-pain" className={link}>
          topical treatments
        </Link>{" "}
        page covers diclofenac gel, lidocaine, and capsaicin in depth:
        which joints they can reach, what the osteoarthritis trials add
        over rubbing, and why a hip is not a knee.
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
        A good pain reliever is defined by three things, and none of them is
        potency. It <strong>matches the mechanism</strong> of your pain: for a
        sprain, a sore joint, a dental ache, or a back strain, that is usually
        acetaminophen or an NSAID – the American College of Physicians lists
        them first among medications for low back pain, and nothing stronger
        does that job better. For burning, shooting, or electric nerve pain it
        is usually a nerve-pain medication, and the everyday painkillers
        underperform. It carries the <strong>lowest risk for your body</strong>{" "}
        – which depends on your liver, kidneys, heart, stomach, and the other
        medicines you take, not on the drug alone. And it is used{" "}
        <strong>for a defined purpose and period</strong>, with a plan for
        what &ldquo;working&rdquo; looks like and when to stop. A modest drug
        that fits all three beats a powerful one that fits none.
      </P>

      <H2 id="right-for-you">Which pain reliever is right for you?</H2>
      <P>
        This page can describe the match; only a clinician or pharmacist who
        knows your history can make it. But the questions they will ask are
        knowable in advance, and arriving with the answers makes the
        conversation better.
      </P>
      <ul className="mt-4 mb-6 space-y-3 text-body">
        <li className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>
          <strong>What kind of pain is it?</strong> Aching, throbbing,
          swollen, worse with use – that points to tissue and inflammation,
          where acetaminophen and the NSAIDs fit. Burning, shooting, electric,
          with numbness or tingling – that points to{" "}
          <Link href="/conditions/neuropathic-pain" className={link}>
            nerve pain
          </Link>
          , where the nerve-pain medications fit. Widespread, exhausting,
          worse with poor sleep – that points to a{" "}
          <Link href="/understanding-pain/types-of-pain" className={link}>
            sensitized pain system
          </Link>
          , where movement and brain-targeted care outperform any pill.
          </span>
        </li>
        <li className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>
          <strong>What does your health history rule out?</strong> Liver
          disease or regular alcohol use argues for caution with
          acetaminophen. Kidney disease, heart disease, high blood pressure,
          a history of ulcers or stomach bleeding, or a blood thinner argues
          for caution with NSAIDs. Age past the mid-sixties raises both sets of
          cautions. If you have{" "}
          <Link href="/treatments/pain-medicines-and-kidney-disease" className={link}>kidney disease</Link>{" "}
          or <Link href="/treatments/pain-medicines-and-liver-disease" className={link}>liver disease</Link>,
          use the relevant guide to prepare questions for your pharmacist.
          </span>
        </li>
        <li className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>
          <strong>Where is the pain?</strong> One findable place (a knee, a
          patch of post-shingles skin) may suit a topical, which keeps the
          risk local. Pain that is everywhere does not.
          </span>
        </li>
        <li className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>
          <strong>What else are you taking?</strong> Acetaminophen hides in
          hundreds of combination products; NSAIDs interact with blood
          pressure medicines, blood thinners, and each other. A pharmacist
          can check this in minutes.
          </span>
        </li>
        <li className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>
          <strong>How long has it hurt?</strong> A short course for a new
          injury and a plan for a problem that has lasted months are different
          decisions. Pain that persists past three months deserves a
          mechanism-based look, not a longer prescription of the same thing.
          </span>
        </li>
      </ul>
      <P>
        If the answers point in different directions (nerve-type pain in
        someone who cannot use NSAIDs and has not responded to a first
        nerve-pain drug, for example) that is not a dead end. It is the
        situation a{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          pain physician
        </Link>{" "}
        exists to work through.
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

      <H2 id="ask">Questions worth bringing to your clinician</H2>
      <P>
        This page describes; your clinician prescribes. The conversation goes
        further if you arrive with the right questions: <em>Which mechanism
        do you think is driving my pain, and does this medication target
        it? What should improve, by when, and how will we decide whether
        it&rsquo;s working? What are the risks with my other medications and
        my health history? Is a topical option worth trying first? What is
        the plan for stopping?</em> A medication trial with a defined goal
        and an exit plan is modern pain medicine working as designed, and if
        your current regimen has grown without ever being re-examined, that
        review is exactly what{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          a pain specialist
        </Link>{" "}
        is for.
      </P>
    </div>
  );
}
