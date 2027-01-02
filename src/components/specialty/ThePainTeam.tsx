import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

const TEAM = [
  { label: "Pain physician", sub: "leads the plan", angle: -90 },
  { label: "Nurse", sub: "coordination & follow-up", angle: -30 },
  { label: "Physical / occupational therapist", sub: "movement & function", angle: 30 },
  { label: "Pain psychologist", sub: "the brain's dials", angle: 90 },
  { label: "Pharmacist", sub: "medication expertise", angle: 150 },
  { label: "Social worker", sub: "life logistics", angle: 210 },
];

function TeamRingFigure() {
  const cx = 340;
  const cy = 170;
  const r = 118;
  return (
    <Figure
      sources={figureSources.teamRoles}
      caption="A pain team can bring together several kinds of expertise. The people involved and who coordinates care vary by program and by your needs."
    >
      <svg
        role="img"
        aria-labelledby="team-title team-desc"
        viewBox="0 0 680 340"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="team-title">The multidisciplinary pain team</title>
        <desc id="team-desc">
          Six roles arranged in a ring around the patient: pain physician,
          nurse, physical or occupational therapist, pain psychologist,
          pharmacist, and social worker.
        </desc>

        {/* spokes */}
        {TEAM.map((m) => {
          const rad = (m.angle * Math.PI) / 180;
          const x = cx + r * Math.cos(rad);
          const y = cy + r * 0.72 * Math.sin(rad);
          return (
            <line
              key={`spoke-${m.label}`}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke={FIG.line}
              strokeWidth="1.5"
            />
          );
        })}

        {/* patient center */}
        <circle cx={cx} cy={cy} r="46" fill={FIG.nerveGround} stroke={FIG.nerve} strokeWidth="2.5" />
        <text x={cx} y={cy - 2} textAnchor="middle" fontSize="15" fontWeight="800" fill={FIG.ink}>
          You
        </text>
        <text x={cx} y={cy + 17} textAnchor="middle" fontSize="11.5" fill={FIG.nerveDark}>
          part of every decision
        </text>

        {/* role nodes */}
        {TEAM.map((m) => {
          const rad = (m.angle * Math.PI) / 180;
          const x = cx + (r + 92) * Math.cos(rad);
          const y = cy + (r * 0.72 + 62) * Math.sin(rad);
          return (
            <g key={m.label}>
              <rect
                x={x - 105}
                y={y - 25}
                width="210"
                height="46"
                rx="12"
                fill={FIG.white}
                stroke={FIG.faint}
                strokeWidth="1.5"
              />
              <text x={x} y={y - 5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={FIG.ink}>
                {m.label}
              </text>
              <text x={x} y={y + 13} textAnchor="middle" fontSize="11.5" fill={FIG.muted}>
                {m.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

export default function ThePainTeam() {
  return (
    <div>
      <TeamRingFigure />

      <P>
        Long-term pain can affect your body, mood, sleep, work and family life. No one
        person is an expert in all of these. That is why some clinics treat pain as a
        team.
      </P>

      <KeyTakeaways
        items={[
          <>A team may include a <strong>doctor, nurse, therapists, psychologist, pharmacist and social worker</strong>. You may not need all of them.</>,
          <>For long-term low back pain, team care eased pain and helped people do more, but <strong>the gains were small</strong>.</>,
          <>In the best-run teams, <strong>staff talk to each other and agree on goals with you</strong>.</>,
          <>Seeing a psychologist <strong>does not mean that your pain is imagined</strong>.</>,
        ]}
      />

      <H2 id="why-a-team">Why might I need a team?</H2>
      <P>
        Pain can make it hard to sleep, move and work. Poor sleep and stress can then
        make pain worse. Treating only one part may not be enough. Read more about{" "}
        <Link href="/understanding-pain/pain-and-emotion" className={link}>pain and emotion</Link>{" "}
        and{" "}
        <Link href="/understanding-pain/pain-and-sleep" className={link}>pain and sleep</Link>.
      </P>

      <P>
        Doctors call this the <strong>biopsychosocial</strong> approach. It means
        looking at your body, your mind and your daily life together.
      </P>

      <H2 id="who">Who is on the team?</H2>
      <P>
        Teams vary from clinic to clinic. You may meet:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Pain doctor:</strong> looks for the cause of your pain and often leads the plan.</li>
        <li><strong>Nurse:</strong> answers questions, teaches you about your care and follows up between visits.</li>
        <li><strong>Physical therapist:</strong> helps you move more and build strength.</li>
        <li><strong>Occupational therapist:</strong> helps you find easier ways to do daily tasks.</li>
        <li><strong>Pain psychologist:</strong> teaches skills for stress, sleep, pacing and fear of movement.</li>
        <li><strong>Pharmacist:</strong> checks that your medicines are safe together.</li>
        <li><strong>Social worker:</strong> helps with insurance, work and support at home.</li>
      </ul>

      <H2 id="multi-vs-inter">Do they work together?</H2>
      <P>
        Ask about this. Two words describe how teams work:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Multidisciplinary:</strong> people from different fields treat you, but each may have their own goals.</li>
        <li><strong>Interdisciplinary:</strong> they assess you together, share one plan and work toward the same goals.</li>
      </ul>

      <P>
        Clinics do not always use these words in the same way, so ask:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>Do the people treating me meet to talk about my care?</li>
        <li>Who is in charge of my plan?</li>
        <li>How will I help set the goals?</li>
        <li>Who do I call between visits?</li>
      </ul>

      <H2 id="evidence">Does team care work?</H2>
      <P>
        <strong>It can help, but the gains are usually small.</strong> The best evidence
        is for low back pain that has lasted more than three months. A Cochrane review
        looked at 41 trials with 6,858 people.
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Pain:</strong> about half a point lower out of 10 than with usual care.</li>
        <li><strong>Daily activities:</strong> slightly better than with usual care.</li>
        <li><strong>Work:</strong> people were more likely to be at work a year later than those who had only physical treatment, such as exercise. But they were no more likely to be at work than people who had usual care.</li>
      </ul>

      <P>
        These are averages. Team care also takes more time than a single treatment, so
        ask how many visits it involves and what your insurance covers.
      </P>

      <P>
        <strong>What about seeing a psychologist?</strong> A 2020 Cochrane review of 75
        trials looked at psychological treatments for long-term pain. Most tested
        cognitive behavioral therapy (CBT). Compared with usual care, CBT brought small
        improvements in pain, daily activities and distress.
      </P>

      <P>
        Not every area has a team clinic. Your primary care clinician may be able to
        bring together some of the same help. Our{" "}
        <Link href="/find-help" className={link}>find help</Link> page explains how to
        look for a pain specialist and check their training.
      </P>
    </div>
  );
}
