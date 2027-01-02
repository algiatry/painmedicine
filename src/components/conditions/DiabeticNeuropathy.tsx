import { figureSources } from "@/lib/figureSources";
import { NerveGuide } from "../science/NervePlate";
import VisitQuestions from "./VisitQuestions";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export function LengthFigure() {
  return (
    <Figure
      sources={figureSources.diabeticPattern}
      caption="Diabetic peripheral neuropathy often affects both feet first. Burning and reduced sensation can occur in the same foot. Hands may be affected later."
      source={{ label: "Guide references", href: "/conditions/diabetic-neuropathy#refs-heading" }}
    >
      <NerveGuide kind="diabetes" />
    </Figure>
  );
}

export default function DiabeticNeuropathy() {
  return (
    <div>
      <P>
        Over time, diabetes can damage nerves. This often starts in the feet. Up to half
        of people with diabetes get it. Your feet may burn or tingle, go numb, or both.
        Numb feet are a risk of their own, because you may not feel a cut or a blister.
      </P>

      <KeyTakeaways
        items={[
          <>It usually starts <strong>in the toes of both feet</strong> and moves up.</>,
          <><strong>Check your feet every day</strong>, even if they do not hurt.</>,
          <><strong>Managing your blood sugar</strong> can slow the damage. It will not undo it.</>,
          <><strong>Several medicines can ease the pain.</strong> If one does not help, another may.</>,
        ]}
      />

      <H2 id="toes-first">What does it feel like?</H2>
      <LengthFigure />
      <P>
        The longest nerves in your body run to your toes, so they are often damaged
        first. You may notice:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>burning, stabbing or electric shocks</li>
        <li>tingling, or pins and needles</li>
        <li>pain from a light touch, such as a bedsheet</li>
        <li>numbness, or trouble feeling heat and cold</li>
        <li>poor balance</li>
      </ul>

      <P>
        You can have pain and numbness at the same time. Some nerves send false pain
        signals while others stop working. Symptoms often get worse at night. Learn{" "}
        <Link className={link} href="/understanding-pain/pain-and-sleep#night">why burning feet can feel worse at bedtime</Link>.
      </P>

      <P>
        Not all numbness comes from diabetes. Your clinician may check for other causes,
        such as low vitamin B12, thyroid or kidney disease, alcohol, or some medicines.
        Long-term use of metformin, a common diabetes medicine, can lower B12.
      </P>

      <H2 id="screening">How is it diagnosed?</H2>
      <P>
        Usually with your history and a simple foot exam. Your clinician may touch your
        foot with a thin plastic thread, a pin and a tuning fork. These show whether you
        can feel pressure, sharpness and vibration.
      </P>

      <P>
        The American Diabetes Association (ADA) says to get checked:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>when you are told you have type 2 diabetes, then every year</li>
        <li>five years after you are told you have type 1 diabetes, then every year</li>
      </ul>

      <P>
        Most people do not need nerve tests or an MRI. They may help if symptoms came on
        quickly, are worse on one side, or cause more weakness than numbness.
      </P>

      <H2 id="two-jobs">How is it treated?</H2>
      <P>
        Treatment has two goals: to protect your nerves and to ease your pain.
      </P>

      <P>
        <strong>Protect your nerves.</strong> No treatment can repair the damage yet.
        Good blood sugar control helps prevent it in type 1 diabetes. In type 2, it may
        slow it a little. Very tight control can also cause dangerous low blood sugar,
        so set your target with your clinician. Blood pressure, cholesterol, weight and
        smoking matter too.
      </P>

      <P>
        <strong>Ease the pain.</strong> The ADA&rsquo;s 2027 standards list three kinds
        of medicine to try first:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>gabapentin or pregabalin</li>
        <li>duloxetine, an antidepressant that also treats nerve pain</li>
        <li>older antidepressants called tricyclics, such as amitriptyline</li>
      </ul>

      <P>
        A trial in 130 people compared amitriptyline, duloxetine and pregabalin. All
        three worked about equally well. Average pain fell from about 7 to 3 out of 10.
        If one medicine was not enough, adding a second helped some people. The trial
        had no placebo group, so we cannot tell how much of the change was due to the
        medicines.
      </P>

      <P>
        So side effects often decide the choice. These medicines can make you dizzy or
        sleepy, which raises your risk of falling. Tell your clinician about any heart,
        kidney or balance problems.{" "}
        <Link className={link} href="/treatments/antidepressants-and-anticonvulsants#duloxetine-vs-pregabalin">Compare duloxetine and pregabalin</Link>{" "}
        if gabapentin has not helped enough.
      </P>

      <P>
        A strong capsaicin patch, put on at a clinic, is approved for this pain.
        Medicines that block sodium channels may be an option if the first choices do
        not suit you.
      </P>

      <P>
        <strong>Opioids are not recommended</strong> for this pain. That includes
        tramadol and tapentadol. If you already take one, do not stop suddenly. If your
        use feels hard to control, call the SAMHSA National Helpline at{" "}
        <strong>1-800-662-HELP (4357)</strong>. It is free and confidential.
      </P>

      <P>
        <strong>Exercise may help.</strong> A 2026 review of 18 trials found less pain
        with some programs, especially those that mixed types of exercise. Ask which
        activities are safe if your feet are numb. Read more about{" "}
        <Link className={link} href="/conditions/neuropathic-pain">nerve pain</Link>.
      </P>

      <H2 id="feet">How do I protect my feet?</H2>
      <P>
        <strong>Every day:</strong>
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>look at the tops, soles and between the toes of both feet. Use a mirror or ask someone to help</li>
        <li>look for blisters, cuts, sores, swelling and changes in color</li>
        <li>feel inside your shoes for stones or rough seams before you put them on</li>
        <li>wear shoes that fit, even indoors. Do not walk barefoot or in socks alone</li>
      </ul>

      <P>
        Have a clinician examine your feet at least once a year. If you have lost
        feeling or had a foot sore before, they should be checked at every visit.
      </P>

      <P>
        <strong>Go to an emergency department</strong> for:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>a foot wound or infection with fever, chills or feeling very sick</li>
        <li>redness or swelling that is spreading quickly</li>
        <li>skin that is turning black</li>
        <li>a foot that is suddenly cold, pale or blue</li>
      </ul>

      <P>
        <strong>Get care the same day</strong> for an open sore, fluid or a bad smell
        from a wound, or a foot that is hot, red and swollen.{" "}
        <strong>Stay off a hot, swollen foot</strong>, even if it hardly hurts. The
        bones may be breaking down. This is called Charcot foot.
      </P>

      <H2 id="visit-questions">What should I ask at my appointment?</H2>
      <P>
        Describe both the pain and the numbness. For example: &ldquo;My toes burn at
        night, but I barely felt a blister last week.&rdquo; Take off your shoes and
        socks in the exam room.
      </P>

      <VisitQuestions questions={[
        "Can you check the feeling and circulation in my feet today?",
        "How can I check the soles of my feet if I cannot see them easily?",
        "Who should I call if I find a blister or a break in the skin?",
        "What can help with burning at night, and could it affect my balance?",
        "How will we check whether treatment is helping me sleep?",
      ]} />

      <P>
        Use a <Link className={link} href="/pain-diary">weekly pain diary</Link> to
        track changes in activity and sleep, or{" "}
        <Link className={link} href="/visit-checklist">print the first visit checklist</Link>.
      </P>

      <H2 id="refractory">What if the first treatments do not work?</H2>
      <P>
        Your clinician should check that the diagnosis is right and ask about sleep and
        mood. You may then try a different kind of medicine, or two together.
      </P>

      <P>
        <strong>Spinal cord stimulation</strong> is an option for severe pain that other
        treatments have not helped. A small device sends electrical pulses to the spinal
        cord. In one trial, 75 of 95 people with the device had their pain cut by at
        least half after three months. Only 5 of 94 people who kept their usual care
        did. But everyone knew which treatment they had, and that can affect how people
        rate pain. Two people had the device taken out because of infection. Read more
        about{" "}
        <Link className={link} href="/treatments/spinal-cord-stimulation">spinal cord stimulation</Link>.
      </P>

      <H2 id="whats-coming">What are researchers studying?</H2>
      <P>
        Researchers are testing new medicines and better nerve stimulators, and looking
        for ways to find nerve damage sooner. To learn more:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>See the <Link className={link} href="/future-of-pain-medicine/pipeline">pain treatment pipeline</Link> and <Link className={link} href="/future-of-pain-medicine/neuromodulation">new nerve stimulators</Link>.</li>
        <li><Link className={link} href="/research-observatory/nerve-pain">Compare nerve pain studies</Link>, or see <Link className={link} href="/future-of-pain-medicine/vx-993">how the VX-993 trial measures pain</Link>.</li>
        <li>Read about <Link className={link} href="/future-of-pain-medicine/microbiome#nerve-pain">gut bacteria and nerve pain</Link>.</li>
        <li><Link className={link} href="/future-of-pain-medicine/mitochondria#neuropathy">Did adding CoQ10 to pregabalin help?</Link></li>
      </ul>

      <H2 id="specialist">When should I see a specialist?</H2>
      <P>
        Ask for a visit soon if symptoms are getting worse quickly, are much worse on
        one side, or cause weakness or falls.
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>A neurologist</strong> can look for other causes.</li>
        <li><strong>A podiatrist or foot clinic</strong> can help with numb feet, sores and shoes.</li>
        <li><strong>A pain specialist</strong> can help if the pain still limits your life after you have tried treatment.</li>
      </ul>

      <P>
        If you have a foot wound, get that treated first.
      </P>
    </div>
  );
}
