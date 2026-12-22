import Link from "next/link";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function OneSidedPain() {
  return (
    <div>
      <H2 id="emergency">When should I call emergency services?</H2>
      <P>
        <strong>Call immediately for sudden weakness or numbness on one side,
        a drooping face, trouble speaking, sudden vision changes or a sudden,
        extremely painful headache.</strong> Any one of these can signal a
        stroke. Call even if the symptom goes away. Note the time it started
        and have an ambulance take you to the hospital.
      </P>
      <P>
        Chest pressure or squeezing, pain spreading from the chest to an arm,
        the neck or jaw, or severe trouble breathing also warrants an emergency
        call. A painful, swollen leg followed by chest pain or shortness of
        breath can mean a blood clot has traveled to the lungs.
      </P>

      <H2 id="side">Does it matter which side hurts?</H2>
      <P>
        Try pointing to where the pain began. “My right side hurts” could mean
        a strip of sensitive skin over the ribs, a deep ache below them or pain
        affecting the right arm and leg together. Each pattern raises different
        questions. The side alone cannot tell you how serious the cause is.
      </P>
      <P>
        <strong>Several areas on the same side.</strong> Seek urgent assessment
        for new, unexplained pain affecting a whole side. Mention any change
        in strength or feeling. If it comes with sudden numbness or weakness,
        call emergency services now.
      </P>
      <P>
        In someone who has had a stroke, burning pain or unusual sensitivity to
        cold on the affected side can develop later. A clinician can assess
        for <Link className={link} href="/conditions/central-post-stroke-pain">central post-stroke pain</Link>.
        New stroke warning signs still need emergency care.
      </P>

      <H2 id="patterns">What if the pain stays in one area?</H2>
      <P>
        <strong>One side of the head.</strong> A recurring throbbing headache
        with nausea or sensitivity to light or sound can fit{" "}
        <Link className={link} href="/conditions/migraine">migraine</Link>.
        A sudden, extremely painful headache needs emergency help even if you
        have had migraines before.
      </P>
      <P>
        <strong>A band of skin around the ribs.</strong> Burning or tingling
        followed by a stripe of blisters on one side can be{" "}
        <Link className={link} href="/conditions/shingles-pain">shingles</Link>.
        Seek advice promptly when the rash appears. Get urgent help today if
        it affects the nose or eye, or if your vision changes.
      </P>
      <P>
        <strong>From the buttock down one leg.</strong> Shooting pain that
        follows the back of the leg into the foot can occur with{" "}
        <Link className={link} href="/conditions/sciatica">sciatica</Link>.
        Get emergency care now for new numbness around the genitals or bottom,
        trouble starting to urinate, or loss of bladder or bowel control.
      </P>
      <P>
        <strong>One swollen, painful calf or thigh.</strong> Get urgent medical
        help today. A clot in a deep vein can cause this pattern, even when
        the pain feels like a muscle cramp.
      </P>

      <H2 id="abdomen">What about pain below the ribs or low in the belly?</H2>
      <P>
        <strong>Get emergency care for sudden, severe abdominal pain.</strong>{" "}
        Pain in the side between the ribs and hip is called flank pain. Waves
        of pain moving toward the groin can occur with a kidney stone.
        Seek urgent help for severe flank pain, fever, chills or blood in
        your urine.
      </P>
      <P>
        If pregnancy is possible, get urgent medical advice now for one-sided
        lower belly pain, even without a positive pregnancy test. A pregnancy
        outside the uterus (ectopic pregnancy) can cause bleeding or shoulder
        tip pain. Call emergency services for severe pain, marked dizziness
        or fainting.
      </P>

      <P>
        If the location changes, compare patterns of{" "}
        <Link className={link} href="/understanding-pain/why-does-pain-move-around-my-body#patterns">
          pain that travels or changes location
        </Link>.
      </P>

      <H2 id="visit">What details help a clinician?</H2>
      <P>
        Arrange a visit if pain persists, keeps coming back or limits daily
        activities. Seek care sooner if it worsens. Describe where it started,
        whether it moved, how quickly it came on and what else changed.
      </P>
      <P>
        For example, “It began in my left buttock on Monday. Now it shoots
        down to my heel when I cough.” Mention any rash, swelling, fever or{" "}
        <Link className={link} href="/understanding-pain/burning-tingling-pins-and-needles">
          changes in sensation
        </Link>. If you have emergency symptoms, call for help before taking notes.
      </P>
    </div>
  );
}
