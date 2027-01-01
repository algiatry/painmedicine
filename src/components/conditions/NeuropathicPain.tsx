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

      <H2 id="feet-first">Why it often starts in the feet</H2>
      <StockingGloveFigure />
      <P>
        The nerves that reach your toes are the longest in your body. When an
        illness affects many nerves, the longest are often damaged first. Burning,
        tingling or numbness may start in the toes and soles, then move up the legs.
        The hands may be affected later.
      </P>
      <P>
        <strong>Diabetes</strong> is the most common cause of this pattern. Others
        include some chemotherapy medicines, heavy alcohol use over many years and
        low vitamin B12. Sometimes no cause is found, even after careful testing.
        That does not make the pain less real.
      </P>
      <P>
        Nerve pain can also affect one area. A pressed nerve in the back can cause{" "}
        <Link className={link} href="/conditions/sciatica">sciatica</Link>. Shingles can leave pain where the
        rash was. A stroke, multiple sclerosis or a spinal cord injury can cause
        nerve pain too.
      </P>

      <H2 id="recognizing">How it&rsquo;s diagnosed</H2>
      <P>
        Your clinician will ask what the pain feels like and where it is. Burning,
        shooting, electric shocks and pins and needles can all point to a nerve. They
        will also check where you feel too much, too little or nothing at all.
      </P>
      <P>
        Blood tests can look for causes such as diabetes and low vitamin B12. You may
        also have a <strong>nerve conduction test</strong>. It checks large nerve
        fibers, so it can be normal when only small fibers are damaged. A small skin
        sample can help in that case. Finding the cause matters, because some causes
        can be treated.
      </P>

      <H2 id="prompt-care">When to get help quickly</H2>
      <P>
        Nerve damage often develops slowly. Get medical help promptly if you have:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>new or spreading weakness</li>
        <li>symptoms that get worse over days, not months</li>
        <li>new trouble with balance</li>
        <li>fainting when you stand up</li>
        <li>a wound on a numb foot that is not healing</li>
      </ul>
      <P>
        If your feet are numb, you can hurt them without noticing. Check them every
        day, and ask about regular foot checks if you have diabetes.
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
        <strong>Spinal cord stimulation</strong> uses a small implanted device to
        change pain signals. One trial tested it in people with painful diabetic
        nerve damage who had not had enough relief from medicines. After three
        months, 79% of people with the device had at least half their pain relieved.
        With usual care alone, it was 5%.
      </P>
      <P>
        Everyone in the trial knew which treatment they had, which can affect how
        people rate their pain. The device also needs surgery, and 2% had it removed
        because of infection. Learn more about{" "}
        <Link className={link} href="/future-of-pain-medicine/neuromodulation">neuromodulation</Link>.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Damaged nerves send pain signals through tiny gates called sodium channels.
        A medicine that blocks one of these gates was approved in 2025, but for
        short-term pain, not nerve pain. Researchers are testing similar medicines
        for nerve pain. The{" "}
        <Link className={link} href="/future-of-pain-medicine/pipeline">pipeline tracker</Link> follows them.
      </P>

      <P><Link className={link} href="/treatments/cannabis-and-cannabinoids#evidence">How much nerve pain relief did THC and CBD trials find?</Link></P>

      <P>
        <Link className={link} href="/understanding-pain/burning-tingling-pins-and-needles">When to seek help for burning, tingling or numbness</Link>
      </P>
      <P>
        <Link className={link} href="/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain#nerve">How nerve pain differs from muscle and joint pain</Link>
      </P>

      <H2 id="specialist">When to see a specialist</H2>
      <P>
        Ask about <Link className={link} href="/what-is-pain-medicine">pain medicine</Link> if nerve pain still keeps you up at night after you have
        tried treatment, or if the cause is not clear. A specialist can review your
        medicines, offer skin patches or procedures, and discuss whether a
        stimulator makes sense. <Link className={link} href="/find-help">Finding pain care near you</Link> explains where to start.
      </P>
    </div>
  );
}
