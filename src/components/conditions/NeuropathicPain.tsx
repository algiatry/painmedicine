import { figureSources } from "@/lib/figureSources";
import type { Article } from "@/lib/understanding";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import { NerveGuide } from "../science/NervePlate";
import GlossaryLink from "@/components/GlossaryLink";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export function WiringFigure() {
  return (
    <Figure sources={figureSources.nerveDamage}
      caption="A damaged nerve can send pain signals without a new injury. This example shows disrupted insulation around a nerve fiber, one of several possible changes in neuropathic pain."
      source={{ label: "Guide references", href: "/conditions/neuropathic-pain#refs-heading" }}>
      <NerveGuide kind="neuropathy" />
    </Figure>
  );
}

function StockingGloveFigure() {
  return (
    <Figure
      sources={figureSources.lengthDependent}
      caption="In length-dependent peripheral neuropathy, symptoms often begin in both feet and can spread up the legs. Hands may become involved later. Other forms of nerve damage can follow different patterns."
      source={{ label: "Guide references", href: "/conditions/neuropathic-pain#refs-heading" }}
    >
      <NerveGuide kind="distribution" />
    </Figure>
  );
}

export default function NeuropathicPain({ article }: { article: Article }) {
  return (
    <div>
      <P>
        If the weight of a bedsheet hurts your feet, tell your clinician.
        Pain from something that would usually feel harmless is called{" "}
        <strong><GlossaryLink>allodynia</GlossaryLink></strong>. Mention
        whether it affects one foot or both and whether you also notice
        numbness or weakness.
      </P>
      <KeyTakeaways
        items={[
          <>Studies suggest that roughly <strong>7 to 10% of adults</strong> have pain with neuropathic features.</>,
          <>Some forms of nerve damage begin in the <strong>toes and soles</strong>. Diabetes is one possible cause.</>,
          <>Agree on a <strong>daily activity to track</strong> with your clinician so you can tell whether treatment is helping.</>,
        ]}
      />

      <H2 id="broken-wiring">How can the same spot feel numb and painful?</H2>
      <WiringFigure />
      <P>
        Damaged nerves may carry fewer signals about ordinary touch.
        They can also send pain signals even when nothing is touching the
        skin. Changes in the spinal cord can amplify those signals. A clinician
        can check your sensation and look for clues that distinguish{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>
          different types of pain
        </Link>.
      </P>
      <P>
        <Link className={link} href="/understanding-pain/pain-and-sleep#night">
          Why can pain feel worse at night?
        </Link>{" "}
        Learn what to try when pain wakes you and when to get help.
      </P>

      <H2 id="feet-first">Why feet first</H2>
      <StockingGloveFigure />
      <P>
        The nerves serving your toes are the longest cells in your body –
        single fibers running from the spine to the foot. Length is
        vulnerability: a nerve struggling metabolically fails from its
        farthest tip backward, the way a city&rsquo;s outermost suburbs lose
        power first. So peripheral neuropathy classically announces itself in
        the toes and soles: burning, tingling, numbness, often worst at
        night, and creeps upward, with the hands joining once the damage
        reaches nerves of <em>their</em> length. <strong>Diabetes</strong> is
        the leading cause of this pattern in the developed world. But the
        list is long: shingles can leave lasting nerve pain in its wake
        (postherpetic neuralgia), chemotherapy agents injure nerve endings,
        alcohol and B-vitamin deficiency take their toll, compression does it
        locally –{" "}
        <Link href="/conditions/sciatica" className={link}>
          sciatica
        </Link>{" "}
        is neuropathic pain of a single nerve root, and central causes like
        stroke, multiple sclerosis, and spinal cord injury generate it from
        inside the cord and brain. And in a meaningful minority, a careful
        workup finds no cause at all. That is frustrating, common, and not a
        verdict on the pain&rsquo;s reality.
      </P>

      <H2 id="recognizing">How it&rsquo;s recognized</H2>
      <P>
        The diagnosis starts with vocabulary: burning, shooting, electric,
        pins and needles are pointing words, and with geography: neuropathic
        pain lives in nerve territory, whether a stocking, a single root&rsquo;s
        line down a leg, or a band of old shingles rash. The exam maps where
        sensation is heightened, lost, or both. Testing then works backward
        toward a cause: nerve-conduction studies assess the large, insulated
        fibers; a small skin biopsy can count the small fibers those studies
        miss; and blood work screens the treatable drivers: glucose,
        vitamin B12, thyroid, and others. The cause hunt matters, because
        the most effective move against neuropathic pain is often aimed at the cause
        rather than the pain.
      </P>

      <H2 id="prompt-care">When to move quickly</H2>
      <P>
        Most neuropathy evolves slowly, but some presentations deserve
        prompt medical attention: weakness that is new or spreading,
        symptoms advancing over days rather than months, trouble with
        balance out of proportion to numbness, or autonomic signs like
        fainting on standing. And numbness itself carries a quiet danger –
        feet that cannot feel are feet that get injured without noticing,
        which is why foot care and regular checks are a standing part of
        diabetic neuropathy care, pain or no pain.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="treatment" />
      <EvidenceTable table={article.studyTable} />
      <P>
        <Link href="/treatments/antidepressants-and-anticonvulsants#compare" className={link}>
          Compare four nerve pain medicines and their side effects
        </Link>.
      </P>
      <P>
        If a study reports one extra
        person helped for every nine treated, that counts the difference
        between the medicine and placebo groups. People in both groups may
        have felt better. A{" "}
        <Link href="/pain-diary" className={link}>weekly pain diary</Link>{" "}
        can help you describe changes in sleep and activity at your next visit.
      </P>
      <P>
        For pain in a small area, clinicians may consider lidocaine patches
        or high-concentration capsaicin applied in a clinic. Specialists
        generally reserve opioids for later because of their risks.
        If you or someone you love is struggling with opioid or other substance use, the SAMHSA National Helpline is free, confidential, and open 24/7 at 1-800-662-HELP (4357).
      </P>
      <P>
        For painful diabetic neuropathy, high-frequency{" "}
        <strong>spinal cord stimulation</strong> was tested in a randomized
        trial against continued medical management: about eight in ten
        stimulator patients achieved substantial relief at six months,
        versus roughly one in twenty with medication alone – among the
        clearest device results in pain medicine, and the reason neuropathic
        pain is now a leading destination for{" "}
        <Link href="/future-of-pain-medicine/neuromodulation" className={link}>
          neuromodulation
        </Link>
        .
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Neuropathic pain sits at the center of the field&rsquo;s most
        exciting science, because its mechanism names its target: the sodium
        channels that make damaged nerves fire. The first selective
        sodium-channel blocker reached patients in 2025 for acute pain, and
        successors aimed squarely at nerve pain are in trials – alongside
        gene-targeted approaches to the channel that, when mutated, can
        abolish or ignite pain on its own. The{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pipeline tracker
        </Link>{" "}
        follows all of it.
      </P>

      <P><Link className={link} href="/treatments/cannabis-and-cannabinoids#evidence">How much nerve pain relief did THC and CBD trials find?</Link></P>

      <P>
        <Link className={link} href="/understanding-pain/burning-tingling-pins-and-needles">When to seek help for burning, tingling or numbness</Link>
      </P>
      <P>
        <Link className={link} href="/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain#nerve">How nerve pain differs from muscle and joint pain</Link>
      </P>

      <H2 id="specialist">When to bring in a specialist</H2>
      <P>
        If nerve pain is still running your nights after a cause hunt and a
        fair first-line trial, or if the diagnosis itself is unclear, this
        is core{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          pain medicine
        </Link>{" "}
        territory: sorting mechanism, sequencing the medication trials,
        delivering the topical and procedural options, and judging when a
        stimulator conversation is warranted.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains where to start.
      </P>
    </div>
  );
}
