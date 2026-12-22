import Link from "next/link";
import { H2, P } from "./Figure";
import PainResponseFigure from "./PainResponseFigure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function SkinTouch() {
  return (
    <div>
      <H2 id="care">When should I get help?</H2>
      <P>
        <strong>Call emergency services now</strong> for a sudden, extremely
        painful headache, sudden loss of vision, trouble speaking or new
        weakness on one side. If painful, hot, swollen skin comes with confusion,
        fast breathing or feeling faint, call for emergency help too.
      </P>
      <P>
        <strong>Get urgent medical advice today</strong> if the skin feels
        painful, hot and swollen. A skin infection called cellulitis can
        cause these changes. Redness may be harder to see on brown or black skin.
      </P>
      <P>
        New scalp tenderness with a headache around the temples or jaw pain
        when chewing also needs urgent assessment today, especially after age
        50. An inflamed artery can threaten sight. Get emergency care for
        any new vision changes with these symptoms.
      </P>

      <H2 id="touch">Why can a gentle touch hurt?</H2>
      <P>
        During a migraine attack, resting your head on a pillow may hurt even
        though the same pillow felt comfortable yesterday. Nerves and pain
        pathways can become more sensitive, so ordinary contact can trigger
        pain. The skin can look unchanged.
      </P>
      <P>
        <strong>Allodynia</strong> describes pain from something usually
        painless, like a shirt sleeve brushing your arm. With{" "}
        <strong>hyperalgesia</strong>, something that usually hurts a little,
        like a needle prick, hurts much more than expected.
      </P>
      <PainResponseFigure />

      <H2 id="patterns">What might explain the pattern?</H2>
      <P>
        <strong>My hair hurts during a headache.</strong> Brushing your hair,
        wearing glasses or tying a ponytail can hurt the scalp or face during{" "}
        <Link className={link} href="/conditions/migraine">migraine</Link>.
        Notice whether the tenderness fades as the headache eases or continues
        between attacks.
      </P>
      <P>
        <strong>Clothing stings along one side of my ribs.</strong> Burning or
        tingling can start several days before a{" "}
        <Link className={link} href="/conditions/shingles-pain">shingles</Link>{" "}
        rash. Get prompt advice if a strip of blisters appears. Treatment
        works best when started early. Seek urgent help today if the rash
        affects your eye or nose.
      </P>
      <P>
        <strong>The rash healed, but a shirt still hurts.</strong> After
        shingles, affected nerves can keep sending pain signals. This is
        called postherpetic neuralgia. Talk to a clinician about persistent
        pain even if the skin looks normal again.
      </P>
      <P>
        <strong>A sheet hurts my feet, yet my toes feel numb.</strong> Painful
        sensitivity and reduced feeling can occur together with{" "}
        <Link className={link} href="/conditions/diabetic-neuropathy">diabetic neuropathy</Link>.
        Arrange an assessment for new numbness or burning, especially if you
        have diabetes. Check your feet for injuries you may have missed.
      </P>

      <H2 id="comfort">What can make contact more comfortable?</H2>
      <P>
        If fabric rubs a sensitive area after shingles, try loose, soft
        clothing such as cotton or silk. If a tight hairstyle hurts during
        migraine, let your hair down. Notice which everyday changes make
        dressing or resting easier. You can describe the trigger without
        repeatedly testing a painful spot.
      </P>
      <P>
        Treatment depends on the cause. A clinician can review your migraine
        plan or discuss treatment for lingering{" "}
        <Link className={link} href="/conditions/neuropathic-pain">nerve pain</Link>{" "}
        after shingles. Seek advice if sensitivity persists, returns often or
        interferes with sleep or daily activities.
      </P>

      <H2 id="visit">What should I tell my clinician?</H2>
      <P>
        Describe the lightest contact that hurts, where you feel it and how
        long the pain lasts after contact stops. Mention any rash, headache,
        illness or loss of feeling. For example, “Since the blisters healed,
        my shirt brushing the right side of my waist burns for several minutes.
        It wakes me when I roll over.”
      </P>
    </div>
  );
}
