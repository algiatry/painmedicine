import { figureSources } from "@/lib/figureSources";
import GlossaryLink from "@/components/GlossaryLink";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – the four Budapest sign categories: what makes CRPS visible.
 */
export function SignsFigure() {
  const cards = [
    {
      x: 14,
      y: 44,
      title: "Sensory",
      lines: ["pain far out of proportion;", "light touch can be intensely painful"],
    },
    {
      x: 346,
      y: 44,
      title: "Color & temperature",
      lines: ["the limb runs redder, bluer, warmer,", "or colder than its partner"],
    },
    {
      x: 14,
      y: 172,
      title: "Swelling & sweating",
      lines: ["visible swelling; more or less", "sweating than the other side"],
    },
    {
      x: 346,
      y: 172,
      title: "Movement & tissue",
      lines: ["weakness, tremor, guarded motion;", "skin, hair, and nail changes over time"],
    },
  ];
  return (
    <Figure sources={figureSources.budapest}
      caption="The Budapest criteria group signs and symptoms into four categories. Clinicians consider what the person reports, what they find on examination and whether another condition better explains the symptoms. The illustration alone cannot establish a CRPS diagnosis.">
      <svg
        role="img"
        aria-labelledby="signs-title signs-desc"
        viewBox="0 0 680 300"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="signs-title">The four sign categories of CRPS</title>
        <desc id="signs-desc">
          Four panels: sensory signs such as pain from light touch; color and
          temperature asymmetry; swelling and abnormal sweating; and motor and
          tissue changes including weakness, tremor, and skin, hair, and nail
          changes.
        </desc>

        <text x="340" y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.textMid}>
          Pain out of proportion, plus signs from these four families
        </text>

        {cards.map((c) => (
          <g key={c.title}>
            <rect x={c.x} y={c.y} width="320" height="112" rx="14" fill={FIG.paper} stroke={FIG.soft} strokeWidth="1.5" />
            <circle cx={c.x + 30} cy={c.y + 32} r="5" fill={FIG.signal} />
            <text x={c.x + 46} y={c.y + 37} fontSize="14" fontWeight="700" fill={FIG.ink}>
              {c.title}
            </text>
            {c.lines.map((l, i) => (
              <text key={l} x={c.x + 30} y={c.y + 64 + i * 18} fontSize="12" fill={FIG.textMid}>
                {l}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 shows the mirror setup from above.
 */
function MirrorFigure() {
  return (
    <Figure sources={figureSources.mirror}
      caption="The mirror hides the painful hand and reflects movement of the other hand. This can create the impression that the hidden hand is moving. Researchers are still studying how mirror therapy works and how much it helps people with CRPS.">
      <svg
        role="img"
        aria-labelledby="mir-title mir-desc"
        viewBox="0 0 680 320"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="mir-title">How mirror therapy works</title>
        <desc id="mir-desc">
          A top-down schematic. A vertical mirror stands between the hands.
          The healthy hand, drawn solid, moves on the right side of the
          mirror; its dashed reflection appears on the left, in the place of
          the painful hand, which rests hidden behind the mirror. The brain
          sees two healthy hands.
        </desc>

        {/* mirror */}
        <line x1="340" y1="56" x2="340" y2="252" stroke={FIG.faint} strokeWidth="6" strokeLinecap="round" />
        <line x1="340" y1="56" x2="340" y2="252" stroke={FIG.white} strokeWidth="2" strokeDasharray="6 8" />
        <text x="340" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill={FIG.muted}>
          the mirror
        </text>

        {/* healthy hand (right of mirror): forearm + palm + fingers */}
        <g fill={FIG.nerveGround} stroke={FIG.nerveDark} strokeWidth="2.5">
          <rect x="430" y="180" width="46" height="82" rx="18" />
          <ellipse cx="453" cy="152" rx="30" ry="26" />
          <g strokeLinecap="round" fill="none">
            <line x1="437" y1="132" x2="433" y2="112" />
            <line x1="449" y1="128" x2="447" y2="106" />
            <line x1="461" y1="128" x2="463" y2="106" />
            <line x1="472" y1="134" x2="477" y2="115" />
          </g>
        </g>
        <text x="453" y="292" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={FIG.nerveDark}>
          the healthy hand moves
        </text>

        {/* its reflection (left of mirror, dashed) */}
        <g fill="none" stroke={FIG.nerve} strokeWidth="2.5" strokeDasharray="5 5">
          <rect x="204" y="180" width="46" height="82" rx="18" />
          <ellipse cx="227" cy="152" rx="30" ry="26" />
          <g strokeLinecap="round">
            <line x1="243" y1="132" x2="247" y2="112" />
            <line x1="231" y1="128" x2="233" y2="106" />
            <line x1="219" y1="128" x2="217" y2="106" />
            <line x1="208" y1="134" x2="203" y2="115" />
          </g>
        </g>
        <text x="227" y="292" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={FIG.nerveDark}>
          what the brain sees – its reflection
        </text>

        {/* the hidden painful hand, tucked just behind the mirror */}
        <g fill={FIG.ground} stroke={FIG.faint} strokeWidth="2" opacity="0.65">
          <rect x="296" y="196" width="38" height="66" rx="15" />
          <ellipse cx="315" cy="174" rx="23" ry="20" />
        </g>
        <text x="300" y="96" textAnchor="end" fontSize="11.5" fill={FIG.muted}>
          the painful hand rests
        </text>
        <text x="300" y="112" textAnchor="end" fontSize="11.5" fill={FIG.muted}>
          hidden behind the mirror
        </text>
        <path d="M303 118 Q312 140 313 160" fill="none" stroke={FIG.line} strokeWidth="1.5" />
      </svg>
    </Figure>
  );
}

export default function Crps() {
  return (
    <div>
      <P>
        Complex regional pain syndrome (CRPS) is uncommon. A large Dutch study
        found about 26 new cases per 100,000 people each year, and a U.S. study
        found fewer. It affects women about three times as often as men. A
        broken bone is the most common trigger.
      </P>
      <P>
        There are two types. <strong>Type I</strong> follows an injury with no
        known nerve damage. <strong>Type II</strong> follows a confirmed nerve
        injury. You may also see the older names, reflex sympathetic dystrophy
        and causalgia. Both types share the same signs, and this guide can help
        you recognize them.
      </P>

      <KeyTakeaways
        items={[
          <>CRPS is uncommon. It can follow a <strong>broken bone, surgery or sprain</strong>.</>,
          <>Look for <strong>pain far greater than the injury explains</strong>, in a limb that changes color, temperature or size.</>,
          <>Ask about it early. Starting treatment early <strong>may improve symptoms</strong>, though recovery varies.</>,
          <>Care usually centers on <strong>gradual, guided movement</strong>. The research behind it is still weak.</>,
        ]}
      />

      <H2 id="signature">What it looks like</H2>
      <SignsFigure />
      <P>
        Two things stand out. The first is <strong>pain that does not match the
        injury</strong>. Instead of fading as you heal, it gets worse or
        spreads. It may burn or squeeze. Even a sleeve or bedsheet can hurt.
      </P>
      <P>
        The second is <strong>a limb that looks or feels different</strong> from
        the other side. It may be redder, bluer, warmer or colder. It may swell
        or sweat more or less than usual. Over time, the skin, hair, nails and
        movement can change too.
      </P>
      <P>
        If you notice both, ask your clinician, &ldquo;Could this be
        CRPS?&rdquo; They can check your symptoms against the{" "}
        <GlossaryLink>Budapest criteria</GlossaryLink>, the four groups of signs
        shown above. No single test can confirm it.
      </P>

      <H2 id="mechanism">What&rsquo;s going on</H2>
      <P>
        After an injury, <strong>inflammation</strong> should settle as you
        heal. In CRPS it can keep going, partly because nerve endings release
        signals that inflame the limb. The <strong>small nerves</strong> that
        control blood flow and sweating can also stop working normally. That
        may explain the changes in color, temperature and sweating.
      </P>
      <P>
        Researchers have also studied the brain. One detailed imaging study
        found that the brain&rsquo;s map of the painful hand was largely normal.
        So a changed brain map cannot be assumed to explain your symptoms.
      </P>

      <H2 id="window">Why to ask early</H2>
      <P>
        It is natural to protect a limb that hurts. But if pain is keeping you
        from using it, ask for help soon. A clinician who knows CRPS can suggest
        safe ways to move and adapt daily tasks. Starting treatment early may
        improve symptoms.
      </P>

      <H2 id="treatment">How CRPS is treated today</H2>
      <MirrorFigure />
      <P>
        Care usually centers on <strong>rehabilitation</strong>. A therapist
        helps you move and use the limb again in small steps. You might start by
        imagining a movement, or by watching the other limb in a mirror.
      </P>
      <P>
        Guidelines recommend this approach, but the research is thin. A 2022
        Cochrane review of 34 trials found the evidence on physical therapy for
        CRPS very uncertain. The same is true of <strong>mirror therapy</strong>.
        Ask how you and your therapist will judge whether it is working.
      </P>
      <P>
        No single medicine works for everyone. Your clinician may discuss{" "}
        <Link href="/treatments/medications-for-pain" className={link}>
          nerve pain medicines
        </Link>
        , a short course of anti-inflammatory treatment or medicines that act on
        bone. Nerve blocks help some people, but trial results are mixed.
      </P>
      <P>
        If CRPS in a leg or foot persists, an implanted stimulator may be an
        option. In the ACCURATE trial, 81% of people with{" "}
        <Link href="/future-of-pain-medicine/neuromodulation#precise" className={link}>
          dorsal root ganglion stimulation
        </Link>{" "}
        met the trial&rsquo;s goal for pain relief and safety at three months.
        With standard spinal cord stimulation, 56% did.
      </P>
      <P>
        CRPS is not a psychological condition. Still, severe pain is hard to
        live with, and fear of moving is common. Support for both can be part of
        your care.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Researchers are studying how nerves and immune cells keep a limb
        inflamed. They are also testing new kinds of rehabilitation and
        stimulation. Follow the work in{" "}
        <Link href="/future-of-pain-medicine/mind-and-brain" className={link}>
          mind, brain and new frontiers
        </Link>{" "}
        and the{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pipeline tracker
        </Link>
        .
      </P>

      <H2 id="specialist">When to see a specialist</H2>
      <P>
        Do not wait months. If you have severe pain after an injury and the limb
        looks different, ask for an appointment now. Your clinician can refer you to{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          pain medicine
        </Link>{" "}
        to check the diagnosis, plan rehabilitation and discuss other options if
        the first steps do not help.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains how.
      </P>
    </div>
  );
}
