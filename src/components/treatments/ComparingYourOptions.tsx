import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function EvidenceMapFigure() {
  return (
    <Figure
      sources={figureSources.evidenceExamples}
      caption="Each row asks a different question. The reviews compare different groups, and the SPACE trial measured daily function over 12 months in people with chronic back or hip or knee arthritis pain. You cannot rank these options by comparing rows."
    >
      <svg
        role="img"
        aria-labelledby="map2-title map2-desc"
        viewBox="0 0 680 330"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="map2-title">Pain treatments by evidence certainty and typical benefit</title>
        <desc id="map2-desc">
          Exercise studies varied in quality. CBT had small average benefits over usual care.
          In SPACE, opioids did not improve function more than nonopioid treatment at one year.
        </desc>
        {[
          ["Exercise for chronic pain", "Cochrane overview", "Some studies found better function. Evidence quality was low."],
          ["CBT for chronic pain", "Cochrane review", "Small average improvements in pain versus usual care."],
          ["Opioids for back or arthritis pain", "SPACE trial", "No advantage over nonopioid care for function at one year."],
        ].map(([topic, study, result], i) => (
          <g key={topic} transform={`translate(12 ${10 + i * 106})`}>
            <rect width="656" height="96" rx="10" fill={FIG.nerveGround} />
            <text x="18" y="35" fontSize="22" fontWeight="700" fill={FIG.ink}>{topic}</text>
            <text x="636" y="35" textAnchor="end" fontSize="18" fill={FIG.nerveDark}>{study}</text>
            <text x="18" y="71" fontSize="20" fill={FIG.textMid}>{result}</text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – the stacking strategy: serial single fixes each judged modest
 * and abandoned, versus matched modest wins stacked into a trajectory.
 */
function StackingFigure() {
  const segs = [
    { label: "graded exercise", fill: FIG.nerve },
    { label: "sleep support", fill: FIG.nerveDark },
    { label: "matched medication", fill: FIG.cyan },
    { label: "rehabilitation", fill: FIG.indigo },
    { label: "pacing & skills", fill: FIG.nerveBright },
  ];
  return (
    <Figure
      sources={figureSources.combinedCare}
      caption="The bars represent parts of a care plan. Their heights do not measure pain relief. A combined plan may help, but its benefits can overlap and side effects can accumulate. Review each part against your goals."
    >
      <svg
        role="img"
        aria-labelledby="stk-title stk-desc"
        viewBox="0 0 680 320"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="stk-title">Serial single fixes versus stacked modest wins</title>
        <desc id="stk-desc">
          Two panels. Left: five short bars in a row, each with a small cross
          above it – treatments tried alone and abandoned. Right: the same
          five approaches grouped into one possible care plan.
        </desc>

        <line x1="340" y1="40" x2="340" y2="280" stroke={FIG.soft} strokeWidth="1.5" />

        {/* left: serial and abandoned */}
        <text x="180" y="62" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          Chasing the one big fix
        </text>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 62 + i * 50;
          return (
            <g key={i}>
              <rect x={x} y="205" width="32" height="45" rx="5" fill={FIG.soft} />
              <g stroke={FIG.faint} strokeWidth="2.4" strokeLinecap="round">
                <line x1={x + 9} y1="182" x2={x + 23} y2="196" />
                <line x1={x + 23} y1="182" x2={x + 9} y2="196" />
              </g>
            </g>
          );
        })}
        <line x1="52" y1="250" x2="316" y2="250" stroke={FIG.faint} strokeWidth="1.5" />
        <text x="180" y="274" textAnchor="middle" fontSize="11.5" fill={FIG.textMid}>
          one at a time – each &ldquo;only modest,&rdquo; each abandoned
        </text>

        {/* right: the stack */}
        <text x="510" y="62" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          Stacking modest wins
        </text>
        {segs.map((s, i) => {
          const y = 250 - (i + 1) * 34;
          return (
            <g key={s.label}>
              <rect x="500" y={y} width="70" height="30" rx="5" fill={s.fill} />
              <text x="490" y={y + 20} textAnchor="end" fontSize="11.5" fill={FIG.textMid}>
                {s.label}
              </text>
            </g>
          );
        })}
        <line x1="380" y1="250" x2="640" y2="250" stroke={FIG.faint} strokeWidth="1.5" />
        <text x="582" y="122" fontSize="11.5" fontWeight="700" fill={FIG.nerveDark}>
          a possible
        </text>
        <text x="582" y="138" fontSize="11.5" fontWeight="700" fill={FIG.nerveDark}>
          care plan
        </text>
        <text x="510" y="274" textAnchor="middle" fontSize="11.5" fill={FIG.textMid}>
          review benefits and risks together
        </text>
      </svg>
    </Figure>
  );
}

export default function ComparingYourOptions() {
  return (
    <div>
      <P>
        To compare pain treatments, ask how{" "}
        <em>certain</em> the evidence is, how <em>long</em> benefits
        last, how <em>safe</em> the option is, and which{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>
          pain mechanism
        </Link>{" "}
        it fits. Choose a goal that matters to you, such as walking to a nearby shop.
      </P>

      <KeyTakeaways
        items={[
          <>
            Compare the size and duration of any benefit with the risks.
          </>,
          <>
            Check which condition the researchers studied and what they compared.
          </>,
          <>
            Review each part of a combined plan for added benefit and side effects.
          </>,
          <>
            In the SPACE trial, the opioid arm ended <strong>no better on function, slightly worse on pain</strong>, with more side effects.
          </>,
        ]}
      />

      <H2 id="the-map">Three examples from pain research</H2>
      <EvidenceMapFigure />
      <P>
        Studies of{" "}
        <Link href="/treatments/physical-and-behavioral-therapies" className={link}>
          exercise, active rehabilitation, and the behavioral therapies
        </Link>{" "}
        often use different comparisons from trials of{" "}
        <Link href="/treatments/interventional-procedures" className={link}>
          stimulators and ablation
        </Link>{" "}
        or{" "}
        <Link href="/treatments/medications-for-pain" className={link}>
          nerve-pain drugs
        </Link>
        . Ask which results apply to you. Consider{" "}
        <em>the condition, the comparison group, the follow-up period and the risks</em>.
      </P>

      <P>
        For an implanted device, compare the follow-up care as well as the expected relief. For example, <Link className={link} href="/treatments/intrathecal-pumps#fit">who would refill a pain pump</Link> if you moved or traveled?
      </P>

      <H2 id="four-rules">Four rules for reading the evidence</H2>
      <P>
        <strong>Look beyond averages.</strong> A study average can hide large differences between people.{" "}
        <strong>Check the uncertainty.</strong> A large estimate from a small study can still be uncertain.{" "}
        <strong>Check the match.</strong> For example, did the{" "}
        <Link href="/treatments/medications-for-pain" className={link}>medication study</Link>{" "}
        include people with your type of pain?{" "}
        <strong>Ask about follow-up.</strong> How long did researchers track relief and side effects?
      </P>

      <H2 id="stacking">The stacking strategy</H2>
      <StackingFigure />
      <P>
        A clinician might help you combine movement and{" "}
        <Link href="/treatments/physical-and-behavioral-therapies" className={link}>
          pacing
        </Link>
        , work on{" "}
        <Link href="/understanding-pain/pain-and-sleep" className={link}>
          sleep
        </Link>
        , or consider a <Link href="/treatments/interventional-procedures" className={link}>procedure</Link>. Track changes in function and side effects together. A new treatment can add risk even if an earlier one helped.
      </P>

      <H2 id="space">Where the long-term opioid evidence landed</H2>
      <P>
        The SPACE trial randomized
        veterans with chronic back pain or hip and knee arthritis to
        opioid or non-opioid medication strategies and followed them for
        a year: the opioid arm ended <strong>no better on
        function, slightly worse on pain</strong>, with more side
        effects. That is not a verdict on every use of these medicines –{" "}
        <Link href="/conditions/cancer-pain" className={link}>
          cancer pain
        </Link>{" "}
        is a different conversation, and people already on long-term
        therapy deserve careful individualized care, never abandonment.
        It is a verdict on the old assumption that the strongest
        painkiller must be the strongest treatment for chronic pain. For
        anyone whose use has come to feel like its own problem, the
        SAMHSA helpline, 1-800-662-4357, is free, confidential, and
        always open.
      </P>

      <P>
        Compare{" "}
        <Link className={link} href="/treatments/pain-management-without-opioids">
          nonopioid options for chronic pain
        </Link>{" "}
        by condition, including movement, behavioral therapies and medicines.
      </P>

      <H2 id="complementary">The complementary aisle</H2>
      <P>
        The{" "}
        <Link href="/treatments/complementary-pain-treatments" className={link}>
          complementary treatments
        </Link>{" "}
        page covers acupuncture (Vickers), TENS, and spinal manipulation
        (Rubinstein): small average effects, sometimes real, never a
        substitute for the active plan. Supplements stay the thin-evidence
        corner.
      </P>

      <H2 id="fair-trial">Running a fair trial on yourself</H2>
      <P>
        The map narrows your options; personal trials decide them. The
        method is simple and rarely followed: change{" "}
        <strong>one thing at a time</strong>; define success as a{" "}
        <strong>functional target</strong>: the walk, the workday, the
        night&rsquo;s sleep, not only a{" "}
        <Link href="/understanding-pain/measuring-pain" className={link}>
          pain score
        </Link>
        ; agree on a <strong>time window</strong> with your clinician;
        keep a simple diary; and decide <strong>in advance</strong> what
        result means continue versus stop. Done this way, even a
        &ldquo;failed&rdquo; trial is a win: it retires an option with
        confidence and clears the stage for the next.
      </P>

      <H2 id="claims">Reading a claim like the field does</H2>
      <P>
        Finally, the skill that protects everything else. For any
        treatment claim, ask: compared with <em>what</em>? In{" "}
        <em>whom</em>? For <em>how long</em>? And <em>who profits from
        my yes</em>? The red flags repeat across every era of pain
        marketing: one remedy claimed to work for every kind of pain,
        testimonials doing the work of trials, mechanisms too secret to
        explain, and the language of certainty where medicine speaks in
        probabilities. The green flags are just as consistent, and they
        are this site&rsquo;s own standard: evidence named, limits
        volunteered, and a clear statement of who an option is for.
        Building your particular stack from this map is exactly the
        craft of{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          pain medicine
        </Link>
        , and{" "}
        <Link href="/find-help" className={link}>
          finding pain care near you
        </Link>{" "}
        is where to take it.
      </P>
    </div>
  );
}
