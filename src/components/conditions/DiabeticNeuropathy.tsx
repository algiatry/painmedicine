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
        Diabetes can injure nerves throughout the body, but the most common form
        is <strong>distal symmetric polyneuropathy</strong>: damage that begins
        at the far ends of the longest nerves. It is not only a pain condition.
        Some damaged nerves fire false alarms; others stop carrying protective
        sensation. A foot can therefore burn at night and still fail to feel a
        blister the next morning.
      </P>

      <KeyTakeaways
        items={[
          <>The most common form, <strong>distal symmetric polyneuropathy</strong>, begins at the far ends of the longest nerves – the toes first.</>,
          <>Numbness removes the alarm that protects skin, so <strong>daily visual foot checks</strong> and properly fitting footwear are part of medical prevention.</>,
          <>Treatment has two jobs: <strong>reducing future damage</strong>, with glucose management central, and controlling symptoms.</>,
          <>The American Diabetes Association recommends neuropathy assessment <strong>at least annually</strong> after the initial assessment.</>,
        ]}
      />

      <H2 id="toes-first">Why it starts in the toes</H2>
      <LengthFigure />
      <P>
        The nerves reaching the toes have the longest journey in the body and
        are especially vulnerable to years of metabolic and vascular stress.
        Symptoms usually appear in both feet, spread upward in a
        &ldquo;stocking&rdquo; pattern, and may reach the hands later in a
        &ldquo;glove&rdquo; pattern. Burning, shocks, stabbing, pins and needles,
        pain from a bedsheet, and numbness can coexist because different fibers
        are failing and misfiring at the same time.
      </P>
      <P>
        Diabetes is common enough that it can become an easy explanation for
        every numb foot. The pattern still deserves diagnosis. Rapid onset,
        marked asymmetry, early weakness, symptoms mainly in the hands, or a
        sudden change can point toward another cause. Clinicians may check for
        contributors such as vitamin B12 deficiency, thyroid or kidney disease,
        alcohol exposure, medication effects, circulation problems, or a nerve
        compressed elsewhere.
      </P>

      <H2 id="screening">The exam is simple, and it matters</H2>
      <P>
        The American Diabetes Association recommends neuropathy assessment when
        type 2 diabetes is diagnosed, beginning five years after type 1 diabetes
        is diagnosed, and at least annually thereafter. The bedside examination
        checks small-fiber sensation with pinprick or temperature, large-fiber
        function with vibration, reflexes, and whether a 10-gram monofilament is
        felt at key points on the foot. That last test asks a practical question:
        can the foot still feel pressure strongly enough to protect itself?
      </P>
      <P>
        Nerve-conduction studies are not required for every typical case. They
        test large fibers and become more useful when the presentation is rapid,
        asymmetric, weakness-heavy, or otherwise atypical. Small-fiber disease
        can be painful while standard nerve conduction remains normal; a
        specialist may use other testing when the clinical question warrants it.
      </P>

      <H2 id="two-jobs">Treatment has two different jobs</H2>
      <P>
        The first job is to reduce future damage. Glucose management is central,
        particularly early in the disease, alongside attention to blood
        pressure, lipids, smoking, activity, weight, kidney health, and other
        risks that affect nerves and circulation. This can slow progression, but
        it should not be sold as instant pain relief or a guarantee that
        established nerve loss will reverse.
      </P>
      <P>
        The second job is symptom control. The{" "}
        <Link href="/conditions/neuropathic-pain" className={link}>
          neuropathic-pain
        </Link>{" "}
        toolbox differs from ordinary analgesia because the nerve itself is
        generating the signal. Current guidelines support several oral classes:
        serotonin-norepinephrine reuptake inhibitors, gabapentinoids, tricyclic
        antidepressants, and sodium-channel blockers, plus selected topical
        treatments. No class works for everyone. Sleep, mood, fall risk, kidney
        function, heart rhythm, side effects, cost, and other medications help
        determine which option a clinician discusses first.
      </P>
      <P>
        The American Academy of Neurology advises trying a different effective
        class when the first provides too little relief or unacceptable adverse
        effects and advises against opioid pain medicines for diabetic neuropathy.
        If opioid use is becoming hard to control, confidential help is available
        from the SAMHSA National Helpline at <strong>1-800-662-HELP (4357)</strong>.
        A realistic goal is meaningful relief, better sleep, and improved function,
        not necessarily zero sensation. Medication choices and combinations
        belong with a clinician; this page provides no dosing guidance.
      </P>

      <H2 id="feet">How to check your feet and when to get urgent help</H2>
      <P>
        Look at both feet every day, including the soles. Use a mirror or ask
        someone to help. Look for blisters, cuts and changes in skin color.
        Check inside your shoes for pebbles or rough seams. Numbness can
        hide an injury, and diabetes can slow healing.
      </P>
      <P>
        Broken skin, drainage, spreading redness, swelling, dark tissue, a bad
        smell, or fever needs prompt medical attention. A foot that becomes hot,
        red, and swollen, especially with little pain, can signal infection or
        acute Charcot neuroarthropathy and should not be walked on while waiting
        to see whether it settles. Regular professional foot examinations should
        assess sensation, skin, deformity, footwear, and circulation.
      </P>

      <H2 id="visit-questions">What should I ask at my appointment?</H2>
      <P>For a routine visit, describe both pain and changes in feeling. For example, “My toes burn at night, but I barely felt a blister last week.” Mention any current wound promptly, even if it does not hurt.</P>
      <VisitQuestions questions={[
        "Can you check the feeling and circulation in my feet today?",
        "How can I check the soles of my feet if I cannot see them easily?",
        "Who should I call if I find a blister or a break in the skin?",
        "What can help with burning at night, and could it affect my balance?",
        "How will we check whether treatment is helping me sleep?",
      ]} />
      <P>
        Use a <Link className={link} href="/pain-diary">weekly pain diary</Link>{" "}
        to track changes in activity and sleep, or{" "}
        <Link className={link} href="/visit-checklist">print the first visit checklist</Link>.
      </P>

      <P>
        <Link className={link} href="/treatments/antidepressants-and-anticonvulsants#duloxetine-vs-pregabalin">
          Compare duloxetine and pregabalin after gabapentin gave too little relief
        </Link>.
      </P>

      <H2 id="refractory">When first-line pain treatment is not enough</H2>
      <P>
        Persistent severe pain deserves a fresh look before simple escalation:
        confirm the diagnosis, review adherence and adverse effects, treat sleep
        and mood alongside pain, and ask whether a different medication class or
        topical approach fits better. For carefully selected people with
        refractory painful diabetic neuropathy, high-frequency spinal cord
        stimulation has shown substantial benefit in a randomized trial, but the
        study was not blinded and an implanted device brings procedural risks,
        follow-up needs, and cost. The evidence is promising, not a reason to
        skip the fundamentals.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Better care is moving in two directions: detecting nerve injury before
        protective sensation is lost, and targeting pain without whole-body side
        effects. The{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pain-treatment pipeline
        </Link>{" "}
        includes non-opioid ion-channel drugs being studied in diabetic nerve
        pain, while newer{" "}
        <Link href="/future-of-pain-medicine/neuromodulation" className={link}>
          neuromodulation
        </Link>{" "}
        systems aim to make stimulation more responsive and durable.
      </P>

      <P>What counts as improvement in a nerve pain study? The <Link href="/future-of-pain-medicine/vx-993" className={link}>VX-993 trial profile</Link> explains how researchers use a week of daily pain scores. You can also <Link href="/research-observatory/nerve-pain" className={link}>compare the studies and their time frames</Link>.</P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/microbiome#nerve-pain">What gut microbiome research tells us about nerve pain</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/mitochondria#neuropathy">Did adding CoQ10 to pregabalin improve pain and sleep?</Link>
      </P>

      <P>
        <Link className={link} href="/understanding-pain/pain-and-sleep#night">Why burning feet can feel worse at bedtime</Link>
      </P>

      <H2 id="specialist">When to seek specialist care</H2>
      <P>
        Ask for prompt assessment when symptoms progress quickly, affect one
        side much more than the other, cause significant weakness or falls, or
        do not fit the usual feet-first pattern. A neurologist can investigate an
        atypical neuropathy; a podiatry or multidisciplinary foot team can manage
        loss of protective sensation, deformity, wounds, or Charcot risk; and a
        pain specialist can help when neuropathic pain remains disabling despite
        well-run first-line care. Any open or changing foot wound takes priority
        over the pain score.
      </P>
    </div>
  );
}
