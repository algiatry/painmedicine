import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – two levers on the same dial: physical therapies raise capacity,
 * behavioral therapies turn down amplification, one pain system between them.
 */
function LeversFigure() {
  return (
    <Figure sources={figureSources.rehabilitation}
      caption="Movement and behavioral approaches can address different goals, such as walking farther or managing a flare. The dial illustrates one way to think about these goals. Benefits vary by person and condition.">
      <svg
        role="img"
        aria-labelledby="lev-title lev-desc"
        viewBox="0 0 680 300"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="lev-title">Two levers on the same pain system</title>
        <desc id="lev-desc">
          A center box labeled the pain system, with a volume dial. An arrow
          enters from the left from physical therapies, graded movement
          raising capacity, and from the right from behavioral therapies –
          retraining that turns down amplification.
        </desc>

        {/* left: physical */}
        <rect x="24" y="84" width="188" height="132" rx="14" fill={FIG.nerveGround} stroke={FIG.nerveDark} strokeWidth="2" />
        <text x="118" y="114" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={FIG.ink}>
          Physical therapies
        </text>
        <g fontSize="11.5" fill={FIG.textMid} textAnchor="middle">
          <text x="118" y="140">graded exercise · strengthening</text>
          <text x="118" y="158">tai chi · yoga · water therapy</text>
          <text x="118" y="176">movement retraining</text>
        </g>
        <text x="118" y="200" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={FIG.nerveDark}>
          raises what the body can do
        </text>

        {/* right: behavioral */}
        <rect x="468" y="84" width="188" height="132" rx="14" fill={FIG.nerveGround} stroke={FIG.nerveDark} strokeWidth="2" />
        <text x="562" y="114" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={FIG.ink}>
          Behavioral therapies
        </text>
        <g fontSize="11.5" fill={FIG.textMid} textAnchor="middle">
          <text x="562" y="140">CBT · mindfulness · ACT</text>
          <text x="562" y="158">sleep therapy (CBT-I)</text>
          <text x="562" y="176">graded motor imagery</text>
        </g>
        <text x="562" y="200" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={FIG.nerveDark}>
          turns down the amplification
        </text>

        {/* center: the pain system with its dial */}
        <rect x="256" y="96" width="168" height="108" rx="14" fill={FIG.signalGround} stroke={FIG.signal} strokeWidth="2" />
        <text x="340" y="126" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
          The pain system
        </text>
        <path d="M310 176 A30 30 0 0 1 370 176" fill="none" stroke={FIG.faint} strokeWidth="5" strokeLinecap="round" />
        <line x1="340" y1="176" x2="322" y2="156" stroke={FIG.signalDark} strokeWidth="3.5" strokeLinecap="round" />
        <text x="340" y="194" textAnchor="middle" fontSize="10.5" fill={FIG.signalText}>
          volume
        </text>

        {/* arrows */}
        <path d="M216 150 H250" stroke={FIG.nerveDark} strokeWidth="3" strokeLinecap="round" />
        <path d="M242 143 L253 150 L242 157" fill="none" stroke={FIG.nerveDark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M464 150 H430" stroke={FIG.nerveDark} strokeWidth="3" strokeLinecap="round" />
        <path d="M438 143 L427 150 L438 157" fill="none" stroke={FIG.nerveDark} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        <text x="340" y="256" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
          same system, two directions of attack – the plans that work usually pull both levers
        </text>
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – boom-bust vs pacing: the sawtooth that trains the system to
 * fear activity, and the staircase that retrains it.
 */
function PacingFigure() {
  return (
    <Figure sources={figureSources.activityPattern}
      caption="These example schedules compare bursts of activity followed by long breaks with a plan that alternates activity and rest. Real progress can be uneven. Research on pacing has found more consistent activity in some people, with no clear reduction in pain severity.">
      <svg
        role="img"
        aria-labelledby="pace-title pace-desc"
        viewBox="0 0 680 280"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="pace-title">The boom-bust cycle versus pacing</title>
        <desc id="pace-desc">
          Two panels of activity over weeks. Left, boom-bust: tall spikes of
          activity followed by deep crashes, with the overall trend drifting
          down. Right, pacing: a staircase of small, consistent steps rising
          steadily.
        </desc>

        <line x1="340" y1="36" x2="340" y2="236" stroke={FIG.soft} strokeWidth="1.5" />

        {/* boom-bust */}
        <text x="182" y="56" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          The crash cycle
        </text>
        <text x="182" y="75" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
          big day → flare → lost days
        </text>
        <line x1="46" y1="210" x2="318" y2="210" stroke={FIG.faint} strokeWidth="1.5" />
        <path
          d="M46 150 L78 96 L106 196 L134 108 L162 202 L190 124 L218 206 L246 140 L274 208 L302 158"
          fill="none"
          stroke={FIG.signalDark}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="182" y="232" textAnchor="middle" fontSize="11" fill={FIG.muted}>
          weeks →
        </text>

        {/* pacing */}
        <text x="510" y="56" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          Pacing
        </text>
        <text x="510" y="75" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
          balance activity and rest
        </text>
        <line x1="374" y1="210" x2="646" y2="210" stroke={FIG.faint} strokeWidth="1.5" />
        <path
          d="M374 196 h38 v-16 h38 v-16 h38 v-16 h38 v-16 h38 v-16 h38"
          fill="none"
          stroke={FIG.nerveDark}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="510" y="232" textAnchor="middle" fontSize="11" fill={FIG.muted}>
          weeks →
        </text>
        <text x="382" y="144" fontSize="10.5" fill={FIG.nerveDark}>
          start with a manageable task
        </text>
      </svg>
    </Figure>
  );
}

export default function PhysicalBehavioralTherapies() {
  return (
    <div>
      <P>
        Exercise, physical therapy and talking therapies are often suggested first
        for long-lasting pain. The average benefit is small, and results vary from
        person to person. But they can help you do more, and serious harms appear to
        be uncommon.
      </P>

      <KeyTakeaways
        items={[
          <><strong>Exercise</strong> can help you move and function better. Its effect on pain is less consistent.</>,
          <><strong>Cognitive behavioral therapy (CBT)</strong> can ease pain and distress a little. Being offered it does not mean your pain is not real.</>,
          <><strong>Pacing</strong> can make activity steadier. Studies have not found that it lowers pain.</>,
          <>Programs that <strong>combine these therapies</strong> helped long-lasting back pain a little more than usual care.</>,
        ]}
      />

      <H2 id="two-levers">Why combine physical and behavioral care?</H2>
      <LeversFigure />
      <P>
        Long-lasting pain can involve both the body and the{" "}
        <Link className={link} href="/understanding-pain/how-pain-works">nervous system</Link>. Movement can build
        strength and confidence. Behavioral care can help with the{" "}
        <Link className={link} href="/understanding-pain/pain-and-emotion">stress, fear and worry</Link> that can
        make pain feel worse. Many people use both.
      </P>

      <H2 id="movement">How can movement help?</H2>
      <P>
        A Cochrane overview looked at 21 reviews of exercise for long-lasting pain.
        Most of the reviews found better physical function, with small to moderate
        gains. Changes in pain were mixed, and much of the evidence was low quality.
      </P>
      <P>
        Walking, strength training, tai chi, yoga and water exercise are all options.
        Choose one you can keep doing. Read more about{" "}
        <Link className={link} href="/treatments/movement-as-medicine">movement and pain</Link>.
      </P>

      <H2 id="pacing">What is pacing?</H2>
      <PacingFigure />
      <P>
        Some people do too much on a good day, then need days to recover. Pacing means
        doing a steadier amount and adding to it slowly.
      </P>
      <P>
        One review found that pacing can make activity more even, and can ease joint
        stiffness and the effects of fatigue. It did not lower pain. Learn{" "}
        <Link className={link} href="/treatments/pacing-for-pain">how to find your starting point</Link>.
      </P>

      <H2 id="brain-side">How can CBT and mindfulness help?</H2>
      <P>
        <strong>CBT</strong> teaches ways to respond to pain, stress and unhelpful
        thoughts. A Cochrane review found a small benefit for pain, disability and
        distress compared with usual care. Compared with other active treatments, the
        benefit was very small.
      </P>
      <P>
        <strong>Mindfulness</strong> trains your attention. In a trial of 342 people
        with long-lasting low back pain, about 44% of those who did mindfulness or CBT
        had a meaningful drop in how much pain bothered them. With usual care, it was
        27%.
      </P>
      <P>
        Read more about{" "}
        <Link className={link} href="/treatments/cbt-and-mindfulness-for-pain">CBT and mindfulness for pain</Link>.
      </P>

      <H2 id="together">What are team-based pain programs?</H2>
      <P>
        Some clinics offer physical therapy, psychology and medical care in one
        program. This is called <strong>multidisciplinary rehabilitation</strong>.
      </P>
      <P>
        A review of 41 trials looked at these programs for long-lasting low back pain.
        Compared with usual care, they lowered pain by about half a point on a 10-point
        scale and eased disability a little. People were more likely to be working a
        year later than those who had physical treatment alone, but not more likely
        than those who had usual care.
      </P>
      <P>
        Meet the people who may be on <Link className={link} href="/what-is-pain-medicine/the-pain-team">your pain team</Link>.
      </P>

      <H2 id="expectations">What can I expect?</H2>
      <P>
        These therapies take practice, and change is often slow. You may notice that
        you can do more before you notice less pain. Pick one activity that matters to
        you, and track it.
      </P>
      <P>
        You may be sore when you start. Tell your therapist if an exercise makes you
        much worse. You can also use these therapies alongside{" "}
        <Link className={link} href="/treatments/medications-for-pain">medicines</Link> or{" "}
        <Link className={link} href="/treatments/interventional-procedures">procedures</Link>. If one approach does
        not help, that is not your failure. Ask what else you can try.
      </P>

      <H2 id="finding">How do I find good care?</H2>
      <P>
        Look for a physical therapist who:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>starts with what you can do now</li>
        <li>gives you a home program and updates it</li>
        <li>focuses on active exercise, not only heat or massage</li>
        <li>agrees on goals and an end point with you</li>
      </ul>
      <P>
        For behavioral care, ask if the therapist has experience with long-lasting
        pain. Many{" "}
        <Link className={link} href="/what-is-pain-medicine">pain medicine</Link> centers offer team programs. <Link className={link} href="/find-help">Finding pain care near you</Link>{" "}
        explains how to look.
      </P>
    </div>
  );
}
