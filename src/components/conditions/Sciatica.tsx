import { figureSources } from "@/lib/figureSources";
import { NerveGuide } from "../science/NervePlate";
import VisitQuestions from "./VisitQuestions";
import Link from "next/link";
import { Callout, Figure, H2, KeyTakeaways, P } from "../science/Figure";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export function PathFigure() {
  return (
    <Figure sources={figureSources.sciatica}
      caption="A lower back nerve root can become irritated or compressed. Pain may travel through the buttock and down one leg, sometimes below the knee."
      source={{ label: "Guide references", href: "/conditions/sciatica#refs-heading" }}>
      <NerveGuide kind="sciatica" />
    </Figure>
  );
}

function ResorptionFigure() {
  return (
    <Figure
      caption="In a 2015 systematic review, follow-up scans showed how often disc material shrank in people treated without surgery. Shrinkage includes complete disappearance. The percentages describe imaging findings, not pain relief."
      source={{ label: "Chiu et al. (2015), systematic review · PMID 25009200", href: "https://pubmed.ncbi.nlm.nih.gov/25009200/" }}
    >
      <NerveGuide kind="disc" />
    </Figure>
  );
}

export default function Sciatica() {
  return (
    <div>
      <P>
        Sciatica is not a disease – it is a description, and a precise one:
        pain running along the territory of the sciatic nerve, the largest
        nerve in the body, from the lower back or buttock down the back of
        the leg. People who have had it rarely need the definition. The pain
        has a character all its own – electric, shooting, sometimes
        breathtaking, and it obeys a line, tracing the leg like a wire. That
        line is the clue to everything else on this page.
      </P>

      <KeyTakeaways
        items={[
          <>In roughly <strong>nine cases out of ten</strong>, a herniated disc presses on a nerve root where it leaves the spinal canal.</>,
          <>The leg is where sciatica is felt, <strong>not where it lives</strong> – treating the leg misses the address.</>,
          <>In one review, <strong>96%</strong> of free disc fragments shrank and <strong>43%</strong> disappeared completely.</>,
          <>Most episodes improve substantially within <strong>four to six weeks</strong> and resolve within about three months.</>,
        ]}
      />

      <H2 id="where-it-starts">Where sciatica starts</H2>
      <PathFigure />
      <P>
        The sciatic nerve is built from nerve roots that exit the lowest
        levels of the spine and merge in the pelvis before traveling down the
        leg. And that is where sciatica almost always begins: in roughly{" "}
        <strong>nine cases out of ten</strong>, a herniated disc is pressing
        on one of those roots where it leaves the spinal canal. Less often
        the culprit is spinal stenosis – an age-related narrowing of the
        nerve&rsquo;s exit passages, or a vertebra that has slipped forward
        on its neighbor. Rarely, the nerve is irritated further along its
        course. The practical point is counterintuitive and important:{" "}
        <strong>the leg is where sciatica is felt, not where it lives</strong>.
        Treating the leg misses the address.
      </P>

      <H2 id="pinch-plus-fire">Why it hurts: pinch plus fire</H2>
      <P>
        For decades sciatica was explained as pure mechanics – a disc
        physically squashing a nerve. The modern picture is richer. Herniated
        disc material does press, but it also <em>leaks</em>: the disc&rsquo;s
        inner core is chemically inflammatory, and when it escapes it bathes
        the nerve root in irritant molecules that make the nerve fire at
        provocations it would normally ignore. This is why imaging finds disc
        herniations in plenty of people with no pain at all (compression
        without inflammation can be silent) and why a modest-looking
        herniation can hurt ferociously. It also explains sciatica&rsquo;s
        character: this is{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>
          neuropathic pain
        </Link>{" "}
        – pain from an irritated nerve itself, which is why it burns and
        shoots rather than aches, and why it answers to different treatments
        than ordinary back pain.
      </P>

      <H2 id="recognizing">How clinicians recognize it</H2>
      <P>
        The diagnosis usually rests on the story and the exam, not the
        scanner. Leg-dominant pain radiating below the knee is the core
        feature; which line it follows tells the examiner which root is
        involved – pain into the big toe and the top of the foot points to
        one level, pain along the outer foot and calf to another. Numbness
        and tingling trace the same map, coughing or sneezing can fire the
        pain, and raising the straightened leg while lying down, the
        straight-leg-raise test, stretches the inflamed root and reproduces
        it. Imaging is not needed to recognize sciatica; per the same logic
        as{" "}
        <Link href="/conditions/low-back-pain" className={link}>
          low back pain
        </Link>
        , scans are reserved for red flags, significant weakness, or the
        point where their result would change the plan.
      </P>

      <H2 id="disappearing-disc">How often do herniated discs shrink?</H2>
      <ResorptionFigure />
      <P>
        A disc fragment can get smaller without disappearing. In the review,{" "}
        <strong>96%</strong> of free fragments shrank and <strong>43%</strong>
        {" "}disappeared completely. For extrusions, the corresponding figures
        were <strong>70%</strong> and <strong>15%</strong>. The smaller group
        is included in the larger one. These scans cannot tell you how soon
        your symptoms will improve.
      </P>

      <H2 id="red-flags">When is sciatica an emergency?</H2>
      <Callout tone="caution" title="Go to an emergency department immediately">
        Seek emergency care for any one of these signs with sciatica.
        They can signal pressure on nerves that control bladder and bowel function.
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Pain shooting down both legs at once.</li>
          <li>New numbness around the genitals, anus or inner thighs.</li>
          <li>New trouble starting to urinate, inability to pass urine or loss of bladder control.</li>
          <li>New loss of bowel control or difficulty sensing when you need to pass stool.</li>
          <li>Worsening leg weakness or severe numbness in both legs.</li>
        </ul>
      </Callout>
      <P>
        Do not wait for several symptoms to appear. See the{" "}
        <a className={link} href="https://www.nhs.uk/conditions/sciatica/">NHS emergency guidance for sciatica</a>.
      </P>

      <H2 id="treatment">How sciatica is treated today</H2>
      <P>
        The first-line playbook is patience with structure: stay as active as
        the pain reasonably allows, keep walking, and let the biology above
        do its work, most sciatica is a condition you outlast, not one you
        defeat. The medication picture is humbler than most people
        expect. Ordinary anti-inflammatory painkillers help some people but
        have surprisingly thin trial evidence for sciatica specifically, and
        in a rigorous randomized trial, pregabalin, a mainstay for other
        nerve pain, worked no better than placebo for sciatica while causing
        more dizziness. Clinicians still use{" "}
        <Link href="/treatments/medications-for-pain" className={link}>
          nerve-pain medications
        </Link>{" "}
        case by case, but nobody should feel like a failure when pills
        underwhelm; for this condition, they often do.
      </P>
      <P>
        When pain is severe or persistent, an epidural steroid injection can
        deliver anti-inflammatory medication directly to the inflamed root –
        trials show modest, mostly short-term relief, which can still matter
        if it carries you through the worst weeks. And then there is surgery,
        where a landmark randomized trial produced one of the most useful
        results in spine medicine: early microdiscectomy relieved leg pain{" "}
        <strong>faster</strong> than continued conservative care, but by one
        year, <strong>both groups had recovered at essentially the same
        rate</strong>. These group results cannot predict your recovery.
        If pain remains disabling, discuss the possible benefit of earlier relief,
        surgical risks and expected recovery time with your care team.
        The <a href="#red-flags" className={link}>emergency signs above</a>{" "}
        need immediate assessment.
      </P>

      <P>
        If your symptoms extend beyond one leg, compare{" "}
        <Link className={link} href="/understanding-pain/pain-on-one-side-of-the-body">
          other patterns of pain on one side of the body
        </Link>.
      </P>

      <H2 id="visit-questions">What should I tell my clinician?</H2>
      <P>
        For a routine visit, give an example from your day.
        “Pain runs from my left buttock to my calf. Sitting for ten minutes brings it on, and my toes sometimes tingle.”
        A <Link className={link} href="/pain-diary">weekly pain diary</Link>{" "}
        can help you remember what changed.
      </P>
      <VisitQuestions questions={[
        "Does the path of my pain match what you found on my nerve exam?",
        "What changes in strength or sensation need emergency attention?",
        "Would imaging change what we do next?",
        "How much relief might an injection provide and for how long?",
        "What are the benefits and risks of waiting compared with surgery?",
      ]} />

      <P>
        <Link className={link} href="/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain#compare">How to describe leg pain that feels muscular or travels along a nerve</Link>
      </P>

      <H2 id="specialist">When to bring in a specialist</H2>
      <P>
        If leg pain still limits daily life after four to six weeks of care,
        ask about a specialist assessment. Seek care sooner for new weakness
        or pain you cannot manage. A{" "}
        <Link href="/what-is-pain-medicine" className={link}>pain specialist</Link>{" "}
        can discuss when imaging, an injection or a surgical opinion might help.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains how to start.
      </P>
    </div>
  );
}
