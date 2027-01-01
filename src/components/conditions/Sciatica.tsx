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
        Sciatica is pain that starts in the lower back or buttock and runs down the
        leg. It can feel sharp, burning or like an electric shock. Most people get
        better over weeks to months without surgery. A few signs need emergency care.
      </P>

      <KeyTakeaways
        items={[
          <>A <strong>herniated disc</strong> pressing on a nerve in the lower back is the most common cause.</>,
          <>Most people improve within <strong>a few weeks to a few months</strong>. It can last longer or come back.</>,
          <>Keep moving as much as you can. <strong>Medicines often help less than people expect.</strong></>,
          <>Pain down <strong>both legs</strong>, groin numbness, or new bladder or bowel trouble is an emergency.</>,
        ]}
      />

      <H2 id="where-it-starts">Where sciatica starts</H2>
      <PathFigure />
      <P>
        The sciatic nerve is formed by nerve roots that leave the lower spine and join
        together. It then runs down the back of each leg. The pain is in your leg, but
        the problem is usually in your back.
      </P>
      <P>
        The most common cause is a <strong>herniated disc</strong>. This is when the
        soft center of a disc pushes out and presses on a nerve root. Other causes are{" "}
        <Link className={link} href="/conditions/spinal-stenosis">spinal stenosis</Link>, which narrows the space
        around the nerves, and a bone in the spine that has slipped forward. Less
        often, the nerve is irritated outside the spine.
      </P>

      <H2 id="pinch-plus-fire">Why it hurts</H2>
      <P>
        Pressure is only part of it. Material from inside a disc can also inflame the
        nerve root. An inflamed nerve can send pain signals very easily.
      </P>
      <P>
        This helps explain why some people have a herniated disc on a scan and no pain,
        while a small one can hurt a lot. It is a type of{" "}
        <Link className={link} href="/understanding-pain/types-of-pain">nerve pain</Link>, which is why it can burn
        or shoot.
      </P>

      <H2 id="recognizing">How clinicians recognize it</H2>
      <P>
        Your clinician will ask where the pain goes and examine you. With sciatica, leg
        pain is often worse than back pain and may go below the knee. You may also have
        numbness or tingling. Coughing or sneezing can make it worse.
      </P>
      <P>
        The path of the pain can show which nerve root is affected. Your clinician may
        raise your straight leg while you lie down, to see if that brings on the pain.
      </P>
      <P>
        Most people do not need a scan right away. As with{" "}
        <Link className={link} href="/conditions/low-back-pain">low back pain</Link>, scans are mainly for
        emergency signs, marked weakness, or when the result would change your
        treatment.
      </P>

      <H2 id="disappearing-disc">How often do herniated discs shrink?</H2>
      <ResorptionFigure />
      <P>
        Many do. In one review, <strong>96%</strong> of disc pieces that had broken
        off got smaller on later scans, and <strong>43%</strong> disappeared. When the
        disc had pushed out but was still attached, <strong>70%</strong> got smaller
        and <strong>15%</strong> disappeared. Smaller bulges were less likely to
        shrink. A scan cannot tell you how soon you will feel better.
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
        <strong>Keep moving.</strong> Carry on with normal activities as much as you
        can, and start gentle exercise when you are able.
      </P>
      <P>
        <strong>Medicines</strong> often help less than people expect. A Cochrane
        review could not show that anti-inflammatory medicines ease sciatica pain
        better than placebo, and it rated the evidence very low quality. In another
        trial, pregabalin worked no better than placebo and caused more dizziness.
        Your clinician may still suggest{" "}
        <Link className={link} href="/treatments/medications-for-pain">a nerve pain medicine</Link>. If it does not
        help, tell them.
      </P>
      <P>
        <strong>Steroid injections</strong> near the nerve probably ease leg pain a
        little in the short term. The average benefit was about 5 points on a
        100-point scale.
      </P>
      <P>
        <strong>Surgery</strong> can relieve leg pain faster. In one trial, people with
        severe sciatica had either early surgery or continued care without it. After a
        year, 95% of both groups said they had recovered. But 39% of the group that
        waited had surgery in the end. Talk with your care team about how much faster
        relief matters to you, and about the risks.
      </P>
      <P>
        The <a href="#red-flags" className={link}>emergency signs above</a>{" "}
        need care right away.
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
