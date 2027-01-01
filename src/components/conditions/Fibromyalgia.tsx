import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";
import { BodyFront } from "../anatomy/BodyOutline";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – pain without a postcode: the widespread pattern, both sides,
 * above and below the waist. BodyFront's intended fibromyalgia use.
 */
export function WidespreadFigure() {
  return (
    <Figure sources={figureSources.widespread}
      caption="The markers show one example of widespread pain. Clinicians also ask about symptom duration, fatigue, sleep and thinking. A body map alone cannot diagnose fibromyalgia or rule out other causes.">
      <svg
        role="img"
        aria-labelledby="wide-title wide-desc"
        viewBox="0 0 680 360"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="wide-title">The widespread pain pattern of fibromyalgia</title>
        <desc id="wide-desc">
          A schematic figure seen from the front with small amber pain
          markers scattered across neck, shoulders, chest, elbows, hips, and
          knees on both sides of the body.
        </desc>

        <g transform="translate(70 8) scale(0.72)">
          <BodyFront
            marks={[
              { at: "neck", size: "sm" },
              { at: "shoulderL", size: "sm" },
              { at: "shoulderR", size: "sm" },
              { at: "chest", size: "sm" },
              { at: "elbowL", size: "sm" },
              { at: "elbowR", size: "sm" },
              { at: "hipL", size: "sm" },
              { at: "hipR", size: "sm" },
              { at: "kneeL", size: "sm" },
              { at: "kneeR", size: "sm" },
            ]}
          />
        </g>

        <g fontSize="15" fontWeight="700" fill={FIG.ink}>
          <text x="330" y="120">Widespread, by definition</text>
        </g>
        <g fontSize="12.5" fill={FIG.textMid}>
          <text x="330" y="142">both sides of the body,</text>
          <text x="330" y="159">above and below the waist</text>
        </g>
        <g fontSize="15" fontWeight="700" fill={FIG.ink}>
          <text x="330" y="230">And it moves</text>
        </g>
        <g fontSize="12.5" fill={FIG.textMid}>
          <text x="330" y="252">today the shoulders, next month the</text>
          <text x="330" y="269">hips – the shifting map is the symptom,</text>
          <text x="330" y="286">not a credibility problem</text>
        </g>
        <path d="M322 136 Q260 140 200 150" fill="none" stroke={FIG.line} strokeWidth="1.5" />
        <path d="M322 246 Q250 250 172 248" fill="none" stroke={FIG.line} strokeWidth="1.5" />
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – the receipts: three measured findings that locate fibromyalgia
 * in the pain system's biology (all reviewed in Clauw 2014).
 */
function ReceiptsFigure() {
  return (
    <Figure
      sources={figureSources.fibromyalgiaFindings}
      caption="These studies compared groups. Participants with fibromyalgia reported similar pain at lower pressure in one imaging study. A separate study found more substance P in spinal fluid. Tests of pain inhibition varied across studies. None of these measurements diagnoses an individual."
    >
      <svg
        role="img"
        aria-labelledby="rec-title rec-desc"
        viewBox="0 0 680 280"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="rec-title">The measurable evidence in fibromyalgia</title>
        <desc id="rec-desc">
          Groups with fibromyalgia reported similar pain at lower pressure in an imaging study, had about three times the average spinal-fluid substance P in another study and showed reduced pain inhibition on average in a review.
        </desc>

        {[14, 238, 462].map((x) => (
          <rect key={x} x={x} y="36" width="204" height="212" rx="14" fill={FIG.paper} stroke={FIG.soft} strokeWidth="1.5" />
        ))}

        {/* 1 – brain imaging */}
        <text x="116" y="66" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={FIG.ink}>
          Brain imaging
        </text>
        <rect x="52" y="100" width="42" height="70" rx="5" fill={FIG.soft} />
        <rect x="126" y="130" width="42" height="40" rx="5" fill={FIG.signal} />
        <line x1="44" y1="170" x2="188" y2="170" stroke={FIG.faint} strokeWidth="1.5" />
        <g fontSize="10.5" fill={FIG.muted} textAnchor="middle">
          <text x="73" y="186">others</text>
          <text x="147" y="186">fibromyalgia</text>
        </g>
        <g fontSize="11" fill={FIG.textMid} textAnchor="middle">
          <text x="116" y="212">similar pain ratings</text>
          <text x="116" y="228">at lower pressure</text>
        </g>

        {/* 2 – spinal fluid */}
        <text x="340" y="66" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={FIG.ink}>
          Spinal fluid
        </text>
        <rect x="276" y="146" width="42" height="24" rx="5" fill={FIG.soft} />
        <rect x="350" y="98" width="42" height="72" rx="5" fill={FIG.signal} />
        <line x1="268" y1="170" x2="412" y2="170" stroke={FIG.faint} strokeWidth="1.5" />
        <g fontSize="10.5" fill={FIG.muted} textAnchor="middle">
          <text x="297" y="186">others</text>
          <text x="371" y="186">fibromyalgia</text>
        </g>
        <g fontSize="11" fill={FIG.textMid} textAnchor="middle">
          <text x="340" y="212">pain-transmitting substance P</text>
          <text x="340" y="228">about 3 times the level</text>
        </g>

        {/* 3 – the brakes */}
        <text x="564" y="66" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={FIG.ink}>
          The built-in brakes
        </text>
        <path d="M564 93 V135 M550 121 L564 135 L578 121" fill="none" stroke={FIG.signal} strokeWidth="5" strokeLinecap="round" />
        <text x="564" y="158" textAnchor="middle" fontSize="11" fill={FIG.muted}>
          lower on average
        </text>
        <g fontSize="11" fill={FIG.textMid} textAnchor="middle">
          <text x="564" y="212">pain inhibition</text>
          <text x="564" y="228">varies across studies</text>
        </g>
      </svg>
    </Figure>
  );
}

export default function Fibromyalgia() {
  return (
    <div>
      <P>
        If you have been told your tests are normal but you still hurt all over,
        your pain is real. Fibromyalgia is a common cause of pain throughout the
        body. Estimates range from <strong>2% to 8% of people</strong>, and it is
        about twice as common in women.
      </P>
      <P>
        It is a main example of{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>
          nociplastic pain
        </Link>
        . This is pain from a nervous system that has become more sensitive, as if
        its volume were turned up.
      </P>

      <KeyTakeaways
        items={[
          <>Fibromyalgia causes <strong>widespread pain</strong>, often with fatigue, poor sleep and trouble thinking clearly.</>,
          <>Research points to <strong>differences in how the nervous system handles pain</strong>. No scan or blood test can confirm it.</>,
          <><strong>Regular, gentle exercise</strong> is a core treatment. Start low and build up slowly.</>,
          <>Medicines help some people, usually by a modest amount. The FDA has approved <strong>four for fibromyalgia</strong>.</>,
        ]}
      />

      <H2 id="the-map">What fibromyalgia feels like</H2>
      <WidespreadFigure />
      <P>
        The pain is often on both sides of the body, above and below the waist. It
        may ache, burn or throb. It can move, so your shoulders may hurt one month
        and your hips the next. Sometimes a light touch hurts.
      </P>
      <P>
        Pain is only part of it. Many people have deep{" "}
        <strong>fatigue</strong> and wake up tired even after a full night. Some
        have trouble thinking or remembering, often called{" "}
        <strong>fibro fog</strong>. Lights may seem brighter and sounds louder.
        Irritable bowel syndrome, jaw pain and headaches are also common.
      </P>

      <H2 id="receipts">What researchers measured</H2>
      <ReceiptsFigure />
      <P>
        In one brain imaging study, people with fibromyalgia felt the same pain as
        others at a lower pressure. Another study measured substance P, a chemical
        that helps carry pain signals. On average, its level in spinal fluid was
        about three times as high, but it had only a weak link to tenderness.
      </P>
      <P>
        Tests of the body&rsquo;s{" "}
        <Link href="/understanding-pain/how-pain-works" className={link}>own pain control</Link>{" "}
        also show differences between groups. Results vary from person to person,
        so none of these tests can tell you whether you have fibromyalgia.
      </P>

      <H2 id="origins">What causes it</H2>
      <P>
        No one knows the exact cause. It can run in families, so genes may play a
        part. For some people it starts after an illness, an injury or a long spell
        of stress.
      </P>
      <P>
        Sleep matters too. Poor sleep is a symptom, and it may also make pain worse.
        In one kind of study,{" "}
        <Link href="/understanding-pain/pain-and-sleep" className={link}>
          disrupting deep sleep
        </Link>{" "}
        made healthy volunteers more tender.
      </P>

      <P>
        If the aching started recently, compare{" "}
        <Link className={link} href="/understanding-pain/why-does-my-body-ache-all-over">common causes of body aches and warning signs</Link>.
      </P>

      <H2 id="diagnosis">How it&rsquo;s diagnosed</H2>
      <P>
        A clinician will ask how widespread your pain is and how badly fatigue,
        sleep and thinking problems affect you. Symptoms need to have lasted at
        least three months. They no longer need to count tender points.
      </P>
      <P>
        No blood test can confirm fibromyalgia. You may still have tests to look
        for other causes, such as thyroid disease or inflammatory arthritis. You
        can have fibromyalgia and another condition at the same time.
      </P>

      <P>
        If your results leave you with questions, explore{" "}
        <Link className={link} href="/understanding-pain/pain-despite-normal-tests">what to ask after normal blood tests</Link>.
      </P>

      <H2 id="treatment">How fibromyalgia is treated today</H2>
      <P>
        There is no quick fix, but many people find ways to feel and function
        better. Treatment usually starts with learning how the condition works.
        With fibromyalgia, a flare does not mean you have damaged your body.
      </P>
      <P>
        <strong>Exercise is a core treatment.</strong> A Cochrane review found that
        aerobic exercise probably improves quality of life and may slightly ease
        pain. Start with a small amount, even a few minutes, and add to it slowly.
        Doing too much at once can set off a flare.
      </P>
      <P>
        Choose something you can keep doing. In one trial of 226 people,{" "}
        <strong>tai chi worked as well as or better than aerobic exercise</strong>.
        Good sleep habits, pacing and cognitive behavioral therapy can also help.
      </P>
      <P>
        <strong>Four medicines are approved for fibromyalgia</strong> in the
        United States: duloxetine, milnacipran, pregabalin and, since August 2025,
        a form of cyclobenzaprine that dissolves under the tongue at bedtime
        (Tonmya). Each helps some people and not others.
      </P>
      <P>
        In two trials, Tonmya eased pain a little more than placebo, by about half
        a point on a 10-point scale. A third trial did not show a clear benefit. Numbness in the mouth was the most common side effect.
        It is not safe for everyone, including people with some heart conditions or
        an overactive thyroid. It may also harm an unborn baby. Ask your clinician
        or pharmacist how any of these medicines fits with your health and your
        other medicines.
      </P>
      <P>
        <Link href="/treatments/medications-for-pain" className={link}>
          Ordinary painkillers
        </Link>{" "}
        often do little for fibromyalgia. Opioids are usually a poor choice,
        because they can make the nervous system more sensitive over time. If
        opioid or other substance use is a worry for you or someone you love, the
        SAMHSA National Helpline is free, confidential and open 24/7 at
        1-800-662-HELP (4357).
      </P>
      <P>
        If a medicine does not help you, that is not your failure. Ask what to try
        next.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Researchers are testing ways to calm a sensitive nervous system, such as
        pain reprocessing therapy and brain stimulation from outside the head. Read
        more in{" "}
        <Link href="/future-of-pain-medicine/mind-and-brain" className={link}>
          mind, brain, and new frontiers
        </Link>
        .
      </P>

      <P>See what <Link className={link} href="/future-of-pain-medicine/glp-1#fibromyalgia">GLP-1 prescription records</Link> can tell us about fibromyalgia symptoms.</P>
      <P>Compare three <Link className={link} href="/future-of-pain-medicine/longevity#ldn">low-dose naltrexone trials for fibromyalgia</Link> and read about opioid interactions.</P>
      <P>See what the <Link className={link} href="/future-of-pain-medicine/psychedelics#fibromyalgia">five-person psilocybin study</Link> measured and why a comparison group matters.</P>
      <P><Link className={link} href="/future-of-pain-medicine/growth-hormone#fibromyalgia">Compare growth hormone and placebo in fibromyalgia trials</Link> and see why early and later results differ.</P>

      <P><Link className={link} href="/treatments/cannabis-and-cannabinoids#cbd">How did CBD compare with placebo for fibromyalgia?</Link></P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/microbiome#fibromyalgia">What probiotic and diet trials found in fibromyalgia</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/neuroinflammation#scans">What PET scans reveal about fatigue and pain in fibromyalgia</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/mitochondria#fatigue">What CoQ10 trials tell us about pain and fatigue</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/epigenetics#fibromyalgia">Can DNA methylation identify fibromyalgia?</Link>
      </P>

      <H2 id="specialist">When to see a specialist</H2>
      <P>
        Your primary care clinician can often diagnose and treat fibromyalgia. A
        rheumatologist can help if inflammatory arthritis is a concern. Ask about{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          pain medicine
        </Link>{" "}
        if pain still limits your life. A specialist or a team program can bring
        exercise, sleep care, therapy and medicine into one plan.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains how to get there.
      </P>
    </div>
  );
}
