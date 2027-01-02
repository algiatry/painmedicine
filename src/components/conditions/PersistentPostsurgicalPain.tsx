import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export function TransitionFigure() {
  const points = [
    { x: 74, y: 80, label: "operation" },
    { x: 220, y: 132, label: "acute pain" },
    { x: 366, y: 172, label: "recovery" },
    { x: 542, y: 198, label: "settling" },
  ];
  return (
    <Figure
      sources={figureSources.surgicalRecovery}
      caption="The curves illustrate two possible recoveries. Clinicians consider chronic postsurgical pain when pain develops or increases after surgery and persists for at least three months in the affected area. They also check for other causes, including infection."
    >
      <svg role="img" aria-labelledby="pps-title pps-desc" viewBox="0 0 680 320" className="mx-auto block h-auto w-full max-w-2xl">
        <title id="pps-title">The transition from acute to persistent postsurgical pain</title>
        <desc id="pps-desc">One line declines during expected recovery while another plateaus beyond the three-month threshold.</desc>
        <path d="M62 66 C170 100 258 160 604 244" fill="none" stroke={FIG.nerve} strokeWidth="6" strokeLinecap="round" />
        <path d="M62 66 C170 100 244 156 330 178 C430 202 504 178 604 185" fill="none" stroke={FIG.signal} strokeWidth="6" strokeLinecap="round" />
        <path d="M420 40 V260" stroke={FIG.line} strokeWidth="2" strokeDasharray="6 6" />
        <text x="420" y="282" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.textMid}>3 months</text>
        <text x="590" y="236" textAnchor="end" fontSize="14" fontWeight="700" fill={FIG.nerveDark}>expected recovery</text>
        <text x="590" y="168" textAnchor="end" fontSize="14" fontWeight="700" fill={FIG.signalText}>persistent pain</text>
        {points.map((p) => <circle key={p.label} cx={p.x} cy={p.y} r="5" fill={FIG.ink} />)}
      </svg>
    </Figure>
  );
}

export default function PersistentPostsurgicalPain() {
  return (
    <div>
      <P>
        Pain after surgery is expected. It should ease as you heal. If new or worse pain
        is still there after three months, doctors call it persistent, or chronic,
        postsurgical pain. It is a real condition. It does not always mean that the
        operation failed.
      </P>

      <KeyTakeaways
        items={[
          <>New or worse pain that lasts <strong>three months or more</strong> after surgery is a recognized condition.</>,
          <>It affects <strong>about 1 in 10 people</strong> who have surgery. It is severe in about 1 in 100.</>,
          <>A clinician should first <strong>check for a problem that needs its own treatment</strong>, such as an infection.</>,
          <>You <strong>do not have to wait three months</strong> to ask for help.</>,
        ]}
      />

      <H2 id="transition">How long should pain last after surgery?</H2>
      <TransitionFigure />
      <P>
        It depends on the operation. What matters most is the direction. Week by week,
        you should hurt less and do more.
      </P>

      <P>
        Doctors use three months as the cutoff for a diagnosis. The pain must be new, or
        worse than before surgery. It must be in the area of the operation, or in an
        area served by a nerve there. Other causes must also be ruled out.
      </P>

      <P>
        Three months is a definition, not a reason to wait. Call your surgical team
        sooner if your pain is severe, getting worse or not easing as they said it
        would.
      </P>

      <H2 id="mechanisms">Why does it still hurt after the wound has healed?</H2>
      <P>
        There can be more than one reason:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>An injured nerve.</strong> A small nerve may be cut, stretched or caught in scar tissue. This can cause burning, electric shocks, or skin that is numb but still hurts. Even clothing may hurt.</li>
        <li><strong>A change in how you move.</strong> You may guard the area. Muscles then get weak and stiff.</li>
        <li><strong>A more sensitive nervous system.</strong> Nerves, spinal cord and brain can keep reacting strongly after the tissue has healed.</li>
      </ul>

      <P>
        Nerve pain is more common after some operations. One review looked at people
        whose pain had lasted. Nerve injury was a likely cause in about two-thirds of
        them after chest or breast surgery. It was about 1 in 3 after hernia repair, and
        1 in 17 after a hip or knee replacement.
      </P>

      <P>
        Learn about{" "}
        <Link href="/understanding-pain/acute-vs-chronic-pain#hope" className={link}>how to track your recovery</Link>{" "}
        when pain lasts longer than expected.
      </P>

      <H2 id="risk">Who is more likely to have lasting pain?</H2>
      <P>
        Your risk may be higher if you have:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>pain before the operation, or another long-term pain condition</li>
        <li>severe pain in the days after surgery, or pain that stays strong for longer than expected</li>
        <li>taken opioids before surgery</li>
        <li>had a nerve injured, or had repeat operations</li>
        <li>anxiety, depression or poor sleep</li>
      </ul>

      <P>
        A risk factor is not your fault, and it does not mean that the pain is in your
        head. It tells your team that you may need more support.
      </P>

      <P>
        If you are planning surgery, tell the team about these risks. Ask how they will
        treat your pain and whom to call if it does not ease.
      </P>

      <P>
        <strong>No medicine reliably prevents lasting pain.</strong> Early,
        small trials of ketamine looked hopeful. But in a 2026 trial of more than
        4,800 people, ketamine given around surgery did not clearly lower the chance
        of pain three months later. Gabapentin
        and pregabalin did not prevent it. Numbing blocks may help after some
        operations.
      </P>

      <H2 id="treatment">How is it treated?</H2>
      <P>
        First, your surgical team should check for a problem they can fix. Examples are
        an infection, a loose implant, or a hernia or tumor that has come back.
      </P>

      <P>
        After that, care depends on the likely cause. It may include:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Physical therapy</strong> to build strength and movement in small steps.</li>
        <li><strong>Treatment for nerve pain</strong>, if a nerve was injured. See the guide to <Link href="/conditions/neuropathic-pain" className={link}>neuropathic pain</Link>.</li>
        <li><strong>Pain coping skills and sleep treatment</strong>, which can make it easier to live with pain.</li>
        <li><strong>A nerve block</strong> for some people. Short relief from a block does not prove that more blocks will work.</li>
      </ul>

      <P>
        One trial tested a care plan for people who still had pain three months after a
        knee replacement. Each person was checked, sent to the right services and
        followed up by phone. A year later, they had less pain than people who got usual
        care. The difference was small: less than 1 point on a 10-point scale.
      </P>

      <P>
        Judge treatment by more than your pain score. Also ask whether you are sleeping
        better and doing more.
      </P>

      <H2 id="transitional">What is a transitional pain service?</H2>
      <P>
        It is a team that follows people with a high risk of lasting pain from surgery
        through recovery at home. The team may include pain doctors, surgeons, physical
        therapists and psychologists. Not every hospital has one.
      </P>

      <P>
        These services may help people use fewer opioids after surgery. We do not know
        yet whether they prevent lasting pain. A 2025 review found only one randomized
        trial.
      </P>

      <P>
        If you still take an opioid, review it with your clinician. Ask how well it is
        helping and how to lower it safely. Do not stop suddenly if you have taken it
        for more than a short time. If your use feels hard to control, call the SAMHSA
        National Helpline at <strong>1-800-662-HELP (4357)</strong>. It is free and
        confidential.
      </P>

      <H2 id="urgent">When is pain after surgery an emergency?</H2>
      <P>
        <strong>Call 911</strong> for trouble breathing, chest pain, fainting, sudden
        confusion or bleeding that will not stop.
      </P>

      <P>
        <strong>Go to an emergency department</strong> for:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>a cold or pale arm or leg</li>
        <li>new weakness or loss of feeling</li>
        <li>new loss of bladder or bowel control</li>
        <li>pain that is quickly getting worse</li>
      </ul>

      <P>
        <strong>Get care the same day</strong> for new swelling in one leg, or for a
        fever with spreading redness or fluid from the wound. Follow the instructions
        your surgical team gave you too.
      </P>

      <H2 id="whats-coming">What are researchers studying?</H2>
      <P>
        Researchers are trying to predict who will have lasting pain, so that care can
        start before surgery. They are also testing ways to find injured nerves and
        match treatment to the cause. Read more about{" "}
        <Link href="/future-of-pain-medicine/precision-pain-medicine" className={link}>precision pain medicine</Link>{" "}
        and{" "}
        <Link href="/future-of-pain-medicine/neuromodulation" className={link}>neuromodulation</Link>.
      </P>

      <H2 id="specialist">When should I see a pain specialist?</H2>
      <P>
        Ask early if your pain is severe, feels like nerve pain, keeps you from doing
        physical therapy, or means you still need opioids. A pain specialist can work
        with your surgeon to look for the cause and plan your care.
      </P>
    </div>
  );
}
