import Link from "next/link";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function MorningPain() {
  return (
    <div>
      <H2 id="care">When should I get help today?</H2>
      <P>
        <strong>Get urgent medical advice today</strong> for a hot, swollen,
        painful joint or joint pain with fever, chills or feeling unwell.
        A joint infection needs quick treatment. Seek emergency care if
        you cannot walk or put weight on the joint.
      </P>
      <P>
        <strong>Get emergency care now</strong> for back pain with new numbness
        around the genitals or bottom, difficulty passing urine, loss of bladder
        or bowel control, or weakness or numbness in both legs.
      </P>
      <P>
        If stiff shoulders or hips come with a new headache around the temples,
        scalp tenderness or jaw pain when chewing, seek urgent care today.
        An inflamed artery can threaten sight, especially after age 50.
        Get emergency help immediately for any new vision changes.
      </P>

      <H2 id="duration">How long does morning stiffness last?</H2>
      <P>
        Think about two different moments. When can you bend your knee or
        close your hand comfortably again? When does the ache fade? Stiffness
        can ease while pain continues. Tell your clinician about both.
      </P>
      <P>
        <strong>A few minutes after rest.</strong> If your knee feels stiff
        getting out of bed or standing after a movie, but loosens as you walk,
        notice whether stairs or longer walks bring the ache back. In adults
        45 and older, activity-related pain with no morning stiffness or
        stiffness lasting up to 30 minutes can fit{" "}
        <Link className={link} href="/conditions/knee-and-hip-osteoarthritis">osteoarthritis</Link>.
      </P>
      <P>
        <strong>Still stiff after breakfast.</strong> With rheumatoid arthritis,
        stiffness often lasts longer than 30 minutes. Swollen fingers or wrists
        may make it hard to form a fist or fasten buttons. Arrange a prompt
        assessment for persistent swelling, even if stiffness fades quickly.
        Timing alone cannot identify the{" "}
        <Link className={link} href="/conditions/arthritis-pain#patterns">type of arthritis</Link>.
      </P>

      <H2 id="location">Where do you feel it first?</H2>
      <P>
        <strong>Under the heel.</strong> Sharp pain in the heel or arch with
        the first steps out of bed can come from plantar fasciitis. It often
        settles as you move and returns after prolonged standing or walking.
        The first few steps after sitting may hurt too.
      </P>
      <P>
        <strong>In the lower back.</strong> If{" "}
        <Link className={link} href="/conditions/low-back-pain">back pain</Link>{" "}
        began before age 45 and has lasted over three months, tell a clinician
        if it wakes you in the second half of the night and improves with
        movement. These clues can help them check for inflammation in the spine.
      </P>
      <P>
        <strong>Across both shoulders or hips.</strong> After age 50, new pain
        with stiffness lasting more than 45 minutes each morning deserves
        prompt assessment for polymyalgia rheumatica. Mention any trouble
        lifting your arms to get dressed or rising from a chair.
      </P>
      <P>
        <strong>All over after a rough night.</strong> Poor sleep can make
        pain feel stronger the next day. Notice whether{" "}
        <Link className={link} href="/understanding-pain/pain-and-sleep">pain wakes you at night</Link>{" "}
        or you first notice it when you get up. If{" "}
        <Link className={link} href="/understanding-pain/why-does-my-body-ache-all-over">widespread aches</Link>{" "}
        continue, get them checked even if sleep improves.
      </P>

      <H2 id="relief">What can I try when I get up?</H2>
      <P>
        For mild, familiar stiffness, start with a comfortable movement.
        Try slowly opening and closing your hands or taking a short walk
        if you feel steady. Stop if the pain gets worse. For first-step
        heel pain, keep supportive shoes by the bed so you can put them
        on before standing on a hard floor.
      </P>

      <H2 id="track">What should I write down?</H2>
      <P>
        Pick one morning task and note when it gets easier. Include any
        swelling, how long the stiffness lasts and whether the pain returns
        with activity. For example, “At 7 I could barely bend my fingers.
        By 8 I could button my shirt, but my knuckles still looked swollen.”
      </P>
      <P>
        Book an appointment if stiffness regularly lasts more than 30 minutes,
        keeps returning or interferes with sleep or daily tasks. You can
        bring a few notes to the visit. Seek care for warning signs right
        away, even on the first morning.
      </P>
    </div>
  );
}
