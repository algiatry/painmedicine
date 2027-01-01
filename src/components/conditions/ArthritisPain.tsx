import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";
import { SynovialJoint } from "../anatomy/SynovialJoint";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – one word, three joints: healthy, osteoarthritis, inflammatory.
 * First page use of the SynovialJoint anatomy component, side by side.
 */
export function JointsFigure() {
  const panels = [
    {
      x: 12,
      state: "healthy" as const,
      name: "Healthy",
      note: "smooth cartilage, quiet lining",
    },
    {
      x: 240,
      state: "osteoarthritis" as const,
      name: "Osteoarthritis",
      note: "thinned cartilage, remodeled bone",
    },
    {
      x: 468,
      state: "inflamed" as const,
      name: "Inflammatory arthritis",
      note: "the immune system attacks the lining",
    },
  ];
  return (
    <Figure sources={figureSources.jointChanges}
      caption="These drawings compare a healthy joint with two examples of arthritis. Osteoarthritis can affect cartilage and bone. In rheumatoid arthritis, inflammation affects the joint lining, shown in amber. The drawings simplify changes that can overlap.">
      <svg
        role="img"
        aria-labelledby="joints-title joints-desc"
        viewBox="0 0 680 280"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="joints-title">Healthy joint, osteoarthritis, and inflammatory arthritis</title>
        <desc id="joints-desc">
          Three joint cross-sections side by side. The healthy joint has thick
          cartilage caps and a wide space. The osteoarthritic joint shows
          thinned cartilage and a narrowed space. The inflamed joint shows a
          thickened amber synovial lining under immune attack.
        </desc>

        {panels.map((p) => (
          <g key={p.state}>
            <g transform={`translate(${p.x} 16) scale(0.62)`}>
              <SynovialJoint state={p.state} />
            </g>
            <text x={p.x + 99} y="234" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
              {p.name}
            </text>
            <text x={p.x + 99} y="253" textAnchor="middle" fontSize="11.5" fill={FIG.textMid}>
              {p.note}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – which pattern is yours: mechanical pain rises with the day's
 * use; inflammatory pain is worst on waking and eases with movement.
 */
function PatternsFigure() {
  return (
    <Figure sources={figureSources.jointTiming}
      caption="Two examples of how joint pain can change during the day. Osteoarthritis often hurts more with use. Inflammatory arthritis can cause prolonged morning stiffness. Patterns overlap, so timing alone cannot establish a diagnosis.">
      <svg
        role="img"
        aria-labelledby="pat-title pat-desc"
        viewBox="0 0 680 280"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="pat-title">Mechanical vs. inflammatory pain through the day</title>
        <desc id="pat-desc">
          Two panels with morning-to-evening time axes. Left, the mechanical
          pattern: pain starts low after brief stiffness and climbs through
          the day with activity. Right, the inflammatory pattern: pain and
          stiffness are highest on waking and ease with movement through the
          day.
        </desc>

        <line x1="340" y1="36" x2="340" y2="244" stroke={FIG.soft} strokeWidth="1.5" />

        {/* mechanical panel */}
        <text x="170" y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          The mechanical pattern
        </text>
        <text x="170" y="73" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
          osteoarthritis – pain follows use
        </text>
        <line x1="46" y1="200" x2="296" y2="200" stroke={FIG.faint} strokeWidth="1.5" />
        <path
          d="M46 188 C70 184 84 178 110 172 C160 158 220 138 296 116"
          fill="none"
          stroke={FIG.signalDark}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <text x="46" y="222" fontSize="11" fill={FIG.muted}>morning</text>
        <text x="296" y="222" textAnchor="end" fontSize="11" fill={FIG.muted}>evening</text>
        <text x="171" y="244" textAnchor="middle" fontSize="11.5" fill={FIG.signalText}>
          stiffness: minutes – eases with rest
        </text>

        {/* inflammatory panel */}
        <text x="510" y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          The inflammatory pattern
        </text>
        <text x="510" y="73" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
          rheumatoid &amp; kin – worst on waking
        </text>
        <line x1="386" y1="200" x2="636" y2="200" stroke={FIG.faint} strokeWidth="1.5" />
        <path
          d="M386 112 C420 118 448 134 484 152 C540 176 590 186 636 190"
          fill="none"
          stroke={FIG.signalDark}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <text x="386" y="222" fontSize="11" fill={FIG.muted}>morning</text>
        <text x="636" y="222" textAnchor="end" fontSize="11" fill={FIG.muted}>evening</text>
        <text x="511" y="244" textAnchor="middle" fontSize="11.5" fill={FIG.signalText}>
          stiffness can ease with movement
        </text>
      </svg>
    </Figure>
  );
}

export default function ArthritisPain() {
  return (
    <div>
      <P>
        When you make an appointment, describe a task that has become
        difficult. Do your hands feel too stiff to button a shirt in the
        morning? Does your knee ache after you walk home? Tell your clinician
        which joints hurt, when it started and how long stiffness lasts.
      </P>
      <KeyTakeaways
        items={[
          <>Ask for prompt assessment if <strong>joint swelling persists</strong>.</>,
          <>Early treatment can help prevent joint damage in <strong>rheumatoid arthritis</strong>.</>,
          <>For <strong>osteoarthritis</strong>, a physical therapist can help you find exercises that suit your joints.</>,
        ]}
      />

      <H2 id="two-diseases">How do different types of arthritis affect a joint?</H2>
      <JointsFigure />
      <P>
        <strong>Osteoarthritis</strong> affects the whole joint. The smooth
        cartilage covering the ends of bones can thin, the bone underneath
        can change shape and the lining can become inflamed.
      </P>
      <P>
        In <strong>rheumatoid arthritis</strong>, the immune system attacks
        the joint lining. In <strong>gout</strong>, tiny urate crystals
        trigger inflammation. A gout attack can start overnight, often in
        the big toe. A joint infection can look similar and needs urgent care.
      </P>

      <H2 id="patterns">Which pattern is yours?</H2>
      <PatternsFigure />
      <P>
        A knee with osteoarthritis may loosen after a few steps and ache
        again after a long walk. With rheumatoid arthritis, swollen knuckles
        and wrists can make it hard to get dressed, often on both sides.
        Ask for prompt assessment if swelling persists, even if you can
        move comfortably again by breakfast.
      </P>
      <P>
        Learn how to describe{" "}
        <Link className={link} href="/understanding-pain/why-do-i-wake-up-in-pain#duration">
          the duration of morning stiffness
        </Link>{" "}
        separately from the pain that may linger.
      </P>

      <H2 id="xray-paradox">Why X-rays and pain may not match</H2>
      <P>
        An X-ray cannot show how much you hurt. Studies of knee arthritis have
        found people with clear changes on X-ray and little pain. They have also
        found people with knee pain and few changes.
      </P>
      <P>
        Sleep, mood, swelling and the nervous system all affect pain. After years
        of arthritis, the nervous system can become{" "}
        <Link className={link} href="/understanding-pain/types-of-pain">more sensitive to pain</Link>. So a
        worrying X-ray does not mean you will always be in pain, and a normal one
        does not mean your pain is not real.
      </P>

      <H2 id="window">Why early treatment matters in rheumatoid arthritis</H2>
      <P>
        Rheumatoid arthritis can damage joints if it is not treated. Medicines
        called <strong>disease-modifying drugs</strong> can slow or prevent that
        damage, and they work best when started early. Your team may change your
        treatment until the swelling is under control.
      </P>
      <P>
        Do not wait to see if it passes when small joints stay swollen, warm and
        stiff for a long time in the morning, especially on both sides. Ask for a
        prompt appointment.
      </P>

      <H2 id="treatment">How arthritis pain is treated today</H2>
      <P>
        <strong>Osteoarthritis.</strong> Exercise is a main treatment. A 2024
        Cochrane review of knee osteoarthritis found that it probably improves
        movement and may ease pain slightly. Some soreness when you start is
        common. A physical therapist can help you build up slowly. For knee or hip
        arthritis, losing weight can also help if you weigh more than is healthy
        for you.
      </P>
      <P>
        Anti-inflammatory gels can help painful knees and hands. Other options
        include anti-inflammatory tablets, braces, a cane and steroid injections,
        which give short-term relief. Opioids are usually not recommended. If you or someone you love is struggling with opioid or other substance use, the SAMHSA National Helpline is free, confidential, and open 24/7 at 1-800-662-HELP (4357).
      </P>
      <P>
        <Link className={link} href="/treatments/acetaminophen-and-nsaids#compare">
          How do ibuprofen, naproxen and acetaminophen differ?
        </Link>{" "}
        Compare their effects on swelling and the risks to discuss with
        your pharmacist before choosing a pain reliever.
      </P>
      <P>
        If other treatment is not enough, <strong>joint replacement</strong> may be
        an option. In one trial of knee replacement, people who had surgery had more
        pain relief after a year than those who did not. They also had more serious
        complications. Your surgeon can help you weigh the two.
      </P>
      <P>
        <strong>Rheumatoid arthritis.</strong> Controlling the disease is the main
        way to control the pain. Treatment often starts with a medicine such as
        methotrexate. Biologic medicines are an option if that is not enough. They
        can take weeks or months to work, so you may need something else for pain in
        the meantime.
      </P>
      <P>
        <strong>Gout.</strong> Anti-inflammatory treatment can calm an attack. If
        attacks keep coming back, a daily medicine that lowers urate can help
        prevent them and protect your joints.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Medicines can slow rheumatoid arthritis, but no approved medicine has been
        shown to slow osteoarthritis. Researchers are looking for one, and testing
        new ways to ease the pain. Follow them in the{" "}
        <Link className={link} href="/future-of-pain-medicine/pipeline">pipeline tracker</Link>, or read{" "}
        <Link className={link} href="/future-of-pain-medicine/biologics-and-gene-therapy">what happened to an earlier group of arthritis pain drugs</Link>.
      </P>

<P>See why researchers studied <Link className={link} href="/future-of-pain-medicine/glp-1#tirzepatide">tirzepatide alongside psoriatic arthritis treatment</Link> and what improved.</P>

      <P>
        <Link className={link} href="/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain#joint">Compare joint stiffness with muscle soreness and nerve pain</Link>
      </P>

      <H2 id="specialist">When to see a specialist</H2>
      <P>
        If you may have rheumatoid arthritis or another inflammatory type, ask for
        a prompt referral to a <strong>rheumatologist</strong>.
      </P>
      <P>
        For osteoarthritis that still hurts after exercise and other first steps,
        ask about <Link className={link} href="/what-is-pain-medicine">pain medicine</Link>. A specialist can offer injections, a nerve treatment called
        radiofrequency ablation for some joints, and help for a sensitive nervous
        system. <Link className={link} href="/find-help">Finding pain care near you</Link> explains how to get there.
      </P>
    </div>
  );
}
