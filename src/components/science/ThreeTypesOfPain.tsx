import GlossaryLink from "@/components/GlossaryLink";
import Link from "next/link";
import { H2, KeyTakeaways, P } from "./Figure";
import { PainMechanismsFigure } from "./MedicalDiagrams";

export default function ThreeTypesOfPain() {
  return (
    <div>
      <PainMechanismsFigure />

      <P>
        Not all pain is the same kind of pain, and the difference is not just
        where it hurts, but <em>why</em>. Modern pain medicine sorts pain into
        three mechanism-based types. Knowing which one you have is one of the
        most useful things you and your clinician can work out, because
        different mechanisms respond to different treatments.
      </P>

      <KeyTakeaways
        items={[
          <>
            Pain falls into <strong>three mechanism-based types</strong>:
            nociceptive, neuropathic, and nociplastic.
          </>,
          <>
            Nociplastic pain, recognized in <strong>2017</strong>, is real pain
            from a changed, over-sensitive pain system.
          </>,
          <>
            Many people have <strong>more than one type at once</strong>.
          </>,
          <>
            The type points toward <strong>what tends to help</strong>, because
            different mechanisms respond to different treatments.
          </>,
        ]}
      />

      <H2 id="nociceptive">1. Nociceptive pain – the familiar kind</H2>
      <P>
        This is the pain most people picture. It comes from{" "}
        <strong>actual or threatened damage to body tissue</strong>, detected by
        the nerve endings called nociceptors. A sprained ankle, a burn, a
        surgical wound, and the ache of arthritis are all nociceptive. It tends
        to be well-localized and to make sense. It eases as the tissue heals,
        and it maps to something you can point to.
      </P>

      <H2 id="neuropathic">2. Neuropathic pain – a fault in the wiring</H2>
      <P>
        Neuropathic pain is caused by{" "}
        <strong>damage or disease in the nervous system itself</strong> – the
        nerves, spinal cord, or brain, rather than in the tissue those nerves
        report on. Because the wiring is the problem, it feels different:
        burning, shooting, electric, or stabbing, often with numbness, tingling,
        or a patch of skin that feels wrong to the touch. Sciatica, diabetic
        neuropathy, and the lingering pain after shingles are common examples.
      </P>

      <H2 id="nociplastic">3. Nociplastic pain – the newest category</H2>
      <P>
        The third type is the one most people, and many older resources, have
        never heard named. In <strong>2017</strong> the International Association
        for the Study of Pain formally recognized{" "}
        <strong><GlossaryLink>nociplastic pain</GlossaryLink></strong>: real pain that arises from a{" "}
        <em>changed, over-sensitive pain system</em>, without the clear tissue
        damage of nociceptive pain or the nerve injury of neuropathic pain.
      </P>
      <P>
        It is closely tied to the central sensitization described in{" "}
        <Link
          href="/understanding-pain/how-pain-works"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          how pain works
        </Link>{" "}
        – the nervous system&rsquo;s gain turned up and stuck. Fibromyalgia is
        the textbook example, and nociplastic mechanisms are thought to
        contribute to many cases of long-standing widespread pain. Naming it
        matters: for years these patients were told nothing was wrong because
        scans looked normal. The mechanism is different, but the pain is no less
        real.
      </P>

      <P>
        <Link className="text-brand underline underline-offset-4" href="/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain#compare">Compare nerve, muscle and joint symptoms side by side</Link>
      </P>

      <H2 id="mixed">Most real pain is a mix</H2>
      <P>
        These categories are a lens, not rigid boxes. Plenty of people have{" "}
        <strong>more than one type at once</strong>. Chronic low back pain, for
        instance, can carry nociceptive features from the joints and discs,
        neuropathic features from an irritated nerve root, and nociplastic
        features from a sensitized system, all together. That overlap is a big
        reason some pain is hard to treat and benefits from a specialist&rsquo;s
        assessment.
      </P>

      <H2 id="why-it-guides-treatment">Why the type guides treatment</H2>
      <P>
        The reason clinicians bother sorting pain this way is practical: the
        mechanism points toward what tends to help. Broadly, nociceptive pain
        often responds to treatments aimed at the tissue and inflammation;
        neuropathic pain often responds to medicines that calm nerve signaling;
        and nociplastic pain often responds best to approaches that turn down a
        sensitized nervous system, such as exercise, sleep, and
        pain-focused psychological therapies.
      </P>
      <P>
        These are general patterns, not a prescription. The right plan depends
        on you, and it belongs with your own care team. What matters here is the
        idea: identifying the <em>kind</em> of pain is the doorway to treating it
        well.
      </P>
    </div>
  );
}
