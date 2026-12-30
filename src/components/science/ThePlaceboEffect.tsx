import { figureSources } from "@/lib/figureSources";
import GlossaryLink from "@/components/GlossaryLink";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P, anim } from "./Figure";
import { FIG } from "@/lib/fig";

function PathwayFigure() {
  return (
    <Figure
      animate
      sources={figureSources.placeboPath}
      caption="Expectation can influence pain through several pathways. In separate experiments, researchers found that naloxone reduced some placebo relief and that activity in the spinal cord changed during placebo analgesia. This diagram combines findings from different studies."
    >
      <svg
        role="img"
        aria-labelledby="pathway-title pathway-desc"
        viewBox="0 0 680 320"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="pathway-title">How expectation becomes pain relief</title>
        <desc id="pathway-desc">
          A three-step vertical pathway: expectation of relief in the cortex,
          the brainstem&rsquo;s pain-control hub releasing the body&rsquo;s own
          opioids, and reduced pain signaling in the spinal cord. A side note
          marks that naloxone blocks the effect.
        </desc>
        <defs>
          <marker
            id="path-arrow"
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

        {/* step 1 */}
        <g className="fig-rise" style={anim(0)}>
          <rect x="90" y="28" width="290" height="62" rx="14" fill={FIG.nerveGround} stroke={FIG.nerve} strokeWidth="1.8" />
          <text x="235" y="54" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={FIG.ink}>
            Expectation of relief
          </text>
          <text x="235" y="74" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            context, ritual, trust – the cortex
          </text>
        </g>

        {/* step 2 */}
        <g className="fig-rise" style={anim(0.6)}>
          <rect x="90" y="128" width="290" height="62" rx="14" fill={FIG.nerveGround} stroke={FIG.nerve} strokeWidth="1.8" />
          <text x="235" y="154" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={FIG.ink}>
            The brainstem&rsquo;s pain-control hub
          </text>
          <text x="235" y="174" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            releases the body&rsquo;s own opioids
          </text>
        </g>

        {/* step 3 */}
        <g className="fig-rise" style={anim(1.2)}>
          <rect x="90" y="228" width="290" height="62" rx="14" fill={FIG.nerveGround} stroke={FIG.nerve} strokeWidth="1.8" />
          <text x="235" y="254" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={FIG.ink}>
            Less pain signal gets through
          </text>
          <text x="235" y="274" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            measured down to the spinal cord
          </text>
        </g>

        <g fill="none" stroke={FIG.nerve} strokeWidth="3" markerEnd="url(#path-arrow)">
          <line x1="235" y1="94" x2="235" y2="122" className="fig-draw fig-fade" style={anim(0.45, 34)} />
          <line x1="235" y1="194" x2="235" y2="222" className="fig-draw fig-fade" style={anim(1.05, 34)} />
        </g>

        {/* naloxone note – the blocking evidence arrives last */}
        <g className="fig-fade" style={anim(1.9)}>
          <line
            x1="430"
            y1="159"
            x2="384"
            y2="159"
            stroke={FIG.caution}
            strokeWidth="2.5"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          <rect x="436" y="120" width="210" height="78" rx="12" fill={FIG.cautionGround} stroke={FIG.cautionEdge} strokeWidth="1.5" />
          <text x="541" y="146" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.cautionText}>
            The naloxone test
          </text>
          <text x="541" y="166" textAnchor="middle" fontSize="12" fill={FIG.cautionTextDark}>
            block the body&rsquo;s opioids,
          </text>
          <text x="541" y="183" textAnchor="middle" fontSize="12" fill={FIG.cautionTextDark}>
            and placebo relief fades
          </text>
        </g>
      </svg>
    </Figure>
  );
}

const TRIAL_BARS = [
  { label: "Placebo, honestly labeled", sub: "added to usual care", pct: 30, accent: FIG.nerve },
  { label: "Usual care alone", sub: "the comparison group", pct: 9, accent: FIG.faint },
];

function OpenLabelFigure() {
  return (
    <Figure sources={figureSources.openPlacebo} caption="Open-label placebo in chronic low back pain (randomized trial, 83 completers, 3 weeks): pain fell ~30% with an honestly-labeled placebo added to usual care, vs ~9% with usual care alone. A small, short trial, but nobody was deceived.">
      <svg
        role="img"
        aria-labelledby="olp-title olp-desc"
        viewBox="0 0 680 220"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="olp-title">Honest placebo vs. usual care in chronic low back pain</title>
        <desc id="olp-desc">
          Bar chart: pain reduction of about 30 percent with open-label placebo
          plus usual care, versus about 9 percent with usual care alone.
        </desc>

        {TRIAL_BARS.map((b, i) => {
          const y = 48 + i * 74;
          const w = 460 * (b.pct / 35);
          return (
            <g key={b.label}>
              <text x="40" y={y - 10} fontSize="13.5" fontWeight="700" fill={FIG.ink}>
                {b.label}
              </text>
              <text x="40" y={y + 42} fontSize="12" fill={FIG.muted}>
                {b.sub}
              </text>
              <rect x="40" y={y} width="560" height="26" rx="13" fill={FIG.soft} />
              <rect x="40" y={y} width={w} height="26" rx="13" fill={b.accent} />
              <text
                x={40 + w + 14}
                y={y + 18}
                fontSize="14"
                fontWeight="700"
                fill={FIG.text}
              >
                ~{b.pct}% pain reduction
              </text>
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

export default function ThePlaceboEffect() {
  return (
    <div>
      <H2 id="psychology">What is the placebo effect in psychology?</H2>
      <P>
        Your brain uses what you expect and what you have learned from
        past treatments to help interpret a sensation. Imagine joining a pain study. A researcher applies a cream to your arm
        before a brief heat test. The heat feels less painful than before.
        Later you learn the cream contained no pain medicine. What might explain
        the relief?
      </P>
      <dl className="my-5 space-y-4">
        <div>
          <dt className="font-bold text-ink">Expectation</dt>
          <dd>Hearing that the cream might help can change how much pain you expect. That expectation can influence how the heat feels, even the first time you try the cream.</dd>
        </div>
        <div>
          <dt className="font-bold text-ink">Conditioning</dt>
          <dd>Suppose the researcher quietly turned down the heat each time you used the cream during practice. You may learn to associate the cream with relief. Later, even at the original temperature, the heat may feel less painful when you see the cream applied.</dd>
        </div>
      </dl>
      <P>
        Both processes can work together. During practice, lower heat alone
        could explain the relief. To test the effect of applying the cream,
        researchers could compare pain ratings with and without the cream
        at the same temperature.
      </P>

      <KeyTakeaways items={[
        "A placebo lacks the specific treatment being tested. The experience of care can still influence symptoms.",
        "Feeling better after a placebo does not tell us what caused the improvement.",
        "Pain and relief are real experiences. A response to a placebo cannot tell anyone whether your pain is real.",
      ]} />

      <H2 id="placebo-vs-placebo-effect">What is the difference between a placebo, an effect and a response?</H2>
      <dl className="my-5 space-y-4">
        <div>
          <dt className="font-bold text-ink">Placebo</dt>
          <dd>A comparison treatment, such as a look-alike pill without the drug or a simulated procedure.</dd>
        </div>
        <div>
          <dt className="font-bold text-ink">Placebo effect</dt>
          <dd>The part of a change in symptoms that arises from the treatment context, including expectations and previous learning.</dd>
        </div>
        <div>
          <dt className="font-bold text-ink">Placebo response</dt>
          <dd>The overall change observed in people who received a placebo. This can also reflect natural recovery or symptoms returning to a more typical level after a flare.</dd>
        </div>
      </dl>

      <H2 id="example">What is an example of the placebo effect in a study?</H2>
      <P>
        Researchers randomly assigned 262 adults with irritable bowel syndrome
        (IBS) to three groups. Two groups received the same simulated acupuncture.
        One had limited contact with the practitioner. The other had longer visits
        with more warmth, attention and encouragement. A third group waited.
      </P>
      <figure className="my-6 rounded-xl border border-line bg-surface p-4 sm:p-6"
        data-figure-title="Symptom relief in three groups at three weeks">
        <figcaption className="font-semibold text-ink">Who reported adequate relief of IBS symptoms at three weeks?</figcaption>
        <dl className="my-5 space-y-5">
          {[
            { group: "Waiting list", value: 28, color: "bg-slate-500" },
            { group: "Simulated acupuncture with limited contact", value: 44, color: "bg-teal-600" },
            { group: "Simulated acupuncture with extra support", value: 62, color: "bg-teal-800 dark:bg-teal-400" },
          ].map(({ group, value, color }) => (
            <div key={group} className="grid grid-cols-[1fr_auto] items-end gap-x-3 gap-y-2">
              <dt className="text-base">{group}</dt>
              <dd className="font-bold tabular-nums">{value}%</dd>
              <dd aria-hidden="true" className="col-span-full h-3 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
                <div className={color + " h-full rounded-full"} style={{ width: value + "%" }} />
              </dd>
            </div>
          ))}
        </dl>
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2364862/" className="text-sm text-brand-strong underline underline-offset-4">
          Read the original study by Kaptchuk and colleagues in The BMJ (2008)
        </a>
      </figure>
      <P>
        With extra support, 62% reported relief compared with 44% with limited
        contact. That difference of <strong>18 percentage points</strong> suggests
        the way care was delivered mattered in this study.
      </P>
      <div data-study-example="" className="my-5 divide-y divide-line rounded-xl border border-line px-4">
        <details>
          <summary className="cursor-pointer py-4 font-semibold text-brand-strong">Why include a waiting list?</summary>
          <p className="pb-4">Even in the waiting group, 28% reported relief. Symptoms can fluctuate over time. Counting everyone who felt better after simulated treatment would include people who might have improved anyway.</p>
        </details>
        <details>
          <summary className="cursor-pointer py-4 font-semibold text-brand-strong">What can’t we tell from the 18-point difference?</summary>
          <p className="pb-4">Several things changed together, including visit length and communication. We cannot separate the effect of each one. Participants reported overall IBS relief, so these percentages cannot predict how much someone’s back pain will change.</p>
        </details>
      </div>
      <P>
        Try changing the comparison group in the{" "}
        <Link className="font-semibold text-brand-strong underline" href="/future-of-pain-medicine/reading-clinical-trials#headline">clinical trial example</Link>{" "}
        or compare <Link className="font-semibold text-brand-strong underline" href="/research-observatory/migraine">two migraine studies with placebo groups</Link>.
      </P>

      <H2 id="block-it">How does the placebo effect work in the nervous system?</H2>
      <PathwayFigure />
      <P>
        In a 1978 study of people recovering from dental surgery, the opioid
        blocker <GlossaryLink>naloxone</GlossaryLink> reduced placebo pain
        relief in people who had responded to the placebo. This suggests
        the body’s own opioids can contribute to some forms of relief.
      </P>
      <P>
        Expecting relief can engage pathways that carry signals from the
        brain down to the spinal cord. In 2009, researchers observed less
        pain-related activity in the spinal cord during placebo treatment.
        The guide to{" "}
        <Link href="/understanding-pain/pain-and-emotion" className="font-semibold text-brand-strong underline">
          pain and emotion
        </Link>{" "}
        explains how the nervous system can change pain signals.
      </P>
      <P>
        If you or someone you love is struggling with opioid or other
        substance use, the SAMHSA National Helpline is free, confidential,
        and open 24/7 at{" "}
        <strong>1-800-662-HELP (4357)</strong>.
      </P>

      <H2 id="honest-placebo">Can a placebo help if you know what it is?</H2>
      <OpenLabelFigure />
      <P>
        In an <strong>open-label</strong> study, participants know they are
        receiving a placebo. In a separate IBS trial, 59% of those given
        openly labeled placebo pills reported adequate relief, compared
        with 35% in the group that received no study treatment. In a small
        back pain trial, participants who added an openly labeled placebo
        to usual care reported greater pain reduction after three weeks.
        Neither study establishes how long the improvement lasts.
      </P>

      <H2 id="nocebo">How does the nocebo effect differ?</H2>
      <P>
        Expecting a negative outcome can sometimes increase discomfort.
        For example, hearing that a procedure will be very painful can heighten
        anxiety and make the sensation feel more intense. A new symptom could
        also reflect a side effect or another health problem. Discuss it with
        your clinician. The{" "}
        <Link href="/understanding-pain/the-nocebo-effect" className="font-semibold text-brand-strong underline">
          nocebo guide
        </Link>{" "}
        explains how to ask about risks and warning signs.
      </P>

      <H2 id="limits">What can a placebo response tell us about pain?</H2>
      <P>
        Reviews comparing placebo with no treatment find variable, often modest
        differences in reported symptoms such as pain. A lower pain score alone
        cannot establish that an underlying condition has healed. Placebos
        cannot replace treatment for an infection, fracture or cancer.
      </P>

      <H2 id="real-care">What this means in real care</H2>
      <P>
        Medical ethics is clear that a clinician should not slip you a placebo
        without your knowledge – the AMA&rsquo;s code requires your cooperation
        and consent, because trust is itself part of the medicine. The research
        frontier is instead the honest version: open-label placebos, and care
        that deliberately harnesses expectation alongside real treatment –
        clear explanations, credible plans, a clinician you trust.
      </P>
      <P>
        If you feel better, describe what changed and for how long. Were you
        able to sleep or walk more easily? Recording both symptoms and daily
        activities can help you and your clinician judge whether care is helping.
      </P>
    </div>
  );
}
