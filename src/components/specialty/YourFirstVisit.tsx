import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

const STEPS = [
  { n: 1, title: "Your story", sub: "a detailed history of the pain; and everything it touches", x: 105 },
  { n: 2, title: "The exam", sub: "physical & neurological exam,; records and imaging reviewed", x: 262 },
  { n: 3, title: "The whole picture", sub: "sleep, mood, work, function; – the whole-person screen", x: 419 },
  { n: 4, title: "The plan", sub: "built with you, shared with; your primary care clinician", x: 576 },
];

function VisitFlowFigure() {
  return (
    <Figure
      sources={figureSources.visit}
      caption="A first visit may include your history, an exam, a discussion of daily activities and a plan. Ask the clinic how much time to allow."
    >
      <svg
        role="img"
        aria-labelledby="visit-title visit-desc"
        viewBox="0 0 680 250"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="visit-title">The four stages of a first pain evaluation</title>
        <desc id="visit-desc">
          Four connected steps: your story, the exam, the whole picture, and
          the plan.
        </desc>
        <defs>
          <marker
            id="visit-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill={FIG.nerve} />
          </marker>
        </defs>

        {/* connectors */}
        <g fill="none" stroke={FIG.nerve} strokeWidth="2.5" markerEnd="url(#visit-arrow)">
          <line x1="139" y1="92" x2="228" y2="92" />
          <line x1="296" y1="92" x2="385" y2="92" />
          <line x1="453" y1="92" x2="542" y2="92" />
        </g>

        {STEPS.map((s) => (
          <g key={s.n}>
            <circle cx={s.x} cy="92" r="30" fill={FIG.nerveGround} stroke={FIG.nerve} strokeWidth="2" />
            <text x={s.x} y="99" textAnchor="middle" fontSize="19" fontWeight="800" fill={FIG.nerveDark}>
              {s.n}
            </text>
            <text x={s.x} y="150" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
              {s.title}
            </text>
            {s.sub.split("; ").map((line, i) => (
              <text
                key={line}
                x={s.x}
                y={172 + i * 17}
                textAnchor="middle"
                fontSize="11.5"
                fill={FIG.muted}
              >
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export default function YourFirstVisit() {
  return (
    <div>
      <VisitFlowFigure />

      <P>
        At your first visit, a pain specialist will ask about your pain, examine you and
        talk with you about what to do next. It is often longer than a regular checkup.
        A little planning can help you get more from it.
      </P>

      <KeyTakeaways
        items={[
          <><strong>Ask how long to allow.</strong> One large US pain center says 60 to 120 minutes.</>,
          <>Bring a <strong>medicine list, test results, insurance card and photo ID</strong>.</>,
          <>Expect questions about <strong>sleep, mood and work</strong>, as well as pain.</>,
          <>You may not get a procedure or a new prescription that day. You should leave knowing <strong>what happens next</strong>.</>,
        ]}
      />

      <H2 id="before">What should I do before the visit?</H2>
      <P>
        <strong>Call the clinic</strong> and ask:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>Do I need a referral from my doctor, for the clinic or for my insurance?</li>
        <li>How long will the visit take, and what will it cost me?</li>
        <li>Are there forms to fill out first?</li>
        <li>Is this only a talk and an exam, or is a procedure planned? If there is a procedure, should I change how I eat or take my medicines, and do I need a ride home?</li>
      </ul>

      <P>
        Keep taking your medicines as usual unless the clinic or your prescriber tells
        you to change something.
      </P>

      <P>
        <strong>Bring these with you:</strong>
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>a list of all your medicines and doses, including ones you buy without a prescription</li>
        <li>a list of what you have tried for this pain, and what happened</li>
        <li>records and scan results, or the names of the clinics that have them</li>
        <li>your insurance card, photo ID and your referring doctor&rsquo;s details</li>
        <li>notes on when the pain comes, what makes it better or worse, and what it stops you from doing</li>
      </ul>

      <P>
        Not sure how to describe your pain? See{" "}
        <Link href="/understanding-pain/measuring-pain" className={link}>how pain is measured</Link>.
        You can also bring someone to help you listen and take notes.
      </P>

      <P>
        New or worsening symptoms may not be safe to leave until your visit. Check the{" "}
        <Link href="/conditions#urgent-care" className={link}>signs that need urgent care</Link>.
      </P>

      <H2 id="during">What happens at the visit?</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Your story.</strong> You will be asked when the pain started, what it feels like and what you have tried.</li>
        <li><strong>An exam.</strong> The specialist may check how you move, your strength, your reflexes and your sense of touch.</li>
        <li><strong>Your records.</strong> They will look at your past tests. You may not need new ones.</li>
        <li><strong>Your daily life.</strong> They will ask about sleep, mood, work and home. These can affect pain, and pain can affect them. Read more about <Link href="/understanding-pain/pain-and-emotion" className={link}>pain and emotion</Link>.</li>
      </ul>

      <P>
        You may fill out a form that asks you to score your pain and how much it gets in
        the way of your life. Filling it out again later can show whether treatment is
        helping.
      </P>

      <P>
        Here is how a pain doctor{" "}
        <Link href="/what-is-pain-medicine/what-does-a-pain-management-doctor-do#tests" className={link}>decides whether another test could help</Link>.
      </P>

      <H2 id="safety">Why might they check my prescriptions or ask for a urine test?</H2>
      <P>
        These are safety checks that the Centers for Disease Control and Prevention
        (CDC) recommends when a clinician is thinking about prescribing an opioid. Being
        asked does not mean that you did anything wrong.
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Prescription check:</strong> a state database shows opioids and other controlled medicines you have been given. It helps to spot unsafe combinations.</li>
        <li><strong>Urine test:</strong> this shows some of the medicines and drugs in your body. The CDC says that clinicians should consider it, and that it should not be used to punish you. Tell them first about everything you take.</li>
        <li><strong>Naloxone:</strong> you may be offered this medicine, which can reverse an opioid overdose.</li>
      </ul>

      <P>
        The CDC says that clinicians should not drop patients because of what these
        checks show. If a result looks wrong, ask to talk about it.
      </P>

      <P>
        If your use of opioids or any other drug feels hard to control, tell the clinic.
        You can also call the SAMHSA National Helpline at{" "}
        <strong>1-800-662-HELP (4357)</strong>. It is free and confidential.
      </P>

      <H2 id="the-plan">What should I know before I leave?</H2>
      <P>
        The cause of your pain may not be clear after one visit. You should still know
        what comes next. Ask:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>What do you think is causing my pain?</li>
        <li>What are my choices, and what are the risks of each?</li>
        <li>What should I be able to do if the treatment works?</li>
        <li>When is my next visit, and who do I call before then?</li>
        <li>Will you send the plan to my primary care clinician?</li>
      </ul>

      <P>
        The plan may include other people on the{" "}
        <Link href="/what-is-pain-medicine/the-pain-team" className={link}>pain team</Link>.
        If something does not feel right to you, say so. You can ask for time to think,
        or for a second opinion.
      </P>

      <P>
        Our <Link href="/find-help#questions" className={link}>find help</Link> page has
        more questions to ask, and shows how to check a doctor&rsquo;s training.
      </P>
    </div>
  );
}
