import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const APPROACHES = [
  {
    x: 30,
    cx: 140,
    accent: FIG.nerve,
    tint: FIG.nerveTint,
    title: "Pain reprocessing",
    l1: "Teaches the brain that safe",
    l2: "signals aren't danger.",
    tag: "Landmark trial",
  },
  {
    x: 270,
    cx: 380,
    accent: FIG.cyan,
    tint: FIG.cyanTint,
    title: "Virtual reality",
    l1: "Immersive at-home skills:",
    l2: "breathing, mindfulness.",
    tag: "FDA-authorized 2021",
  },
  {
    x: 510,
    cx: 620,
    accent: FIG.violet,
    tint: FIG.violetTint,
    title: "Psychedelics",
    l1: "Studying changes in pain",
    l2: "and daily function.",
    tag: "Early research",
  },
];

function BrainFigure() {
  return (
    <Figure sources={figureSources.brainTherapies}
      caption="These approaches have different evidence. Researchers tested pain reprocessing therapy for chronic back pain. The FDA decision applies to a specific virtual reality device. The fibromyalgia pilot of psilocybin-assisted therapy had no control group.">
      <svg
        role="img"
        aria-labelledby="mb-title mb-desc"
        viewBox="0 0 760 330"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="mb-title">Retraining the brain that builds pain</title>
        <desc id="mb-desc">
          A brain at the top with three approaches below (pain reprocessing
          therapy, virtual reality, and psychedelics research) each connected
          upward to it.
        </desc>

        {/* the brain */}
        <g>
          <ellipse cx="380" cy="66" rx="58" ry="42" fill={FIG.nerveTint} stroke={FIG.nerveDark} strokeWidth="2" />
          <path
            d="M340 52 c 14 -10, 26 6, 40 -3 c 12 -7, 28 2, 34 10 M336 74 c 16 8, 30 -5, 46 3 c 12 6, 26 0, 34 -4 M380 30 c 6 12, 2 24, 6 36"
            fill="none"
            stroke={FIG.nerveDark}
            strokeWidth="1.5"
          />
        </g>
        <text x="380" y="122" textAnchor="middle" fontSize="12.5" fill={FIG.muted}>
          the brain that constructs pain
        </text>

        <defs>
          <marker id="mb-arrow" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
            <path d="M0 0 L 9 4.5 L 0 9 z" fill={FIG.line} />
          </marker>
        </defs>

        {APPROACHES.map((a) => (
          <g key={a.title}>
            {/* connector up to the brain */}
            <line x1={a.cx} y1="150" x2={380} y2="112" stroke={FIG.line} strokeWidth="2" markerEnd="url(#mb-arrow)" />
            <rect x={a.x} y="150" width="220" height="162" rx="14" fill={FIG.white} stroke={FIG.soft} />
            <circle cx={a.cx} cy="188" r="20" fill={a.tint} />
            <circle cx={a.cx} cy="188" r="6" fill={a.accent} />
            <text x={a.cx} y="238" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={FIG.ink}>
              {a.title}
            </text>
            <text x={a.cx} y="260" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
              {a.l1}
            </text>
            <text x={a.cx} y="277" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
              {a.l2}
            </text>
            <rect x={a.cx - 68} y="290" width="136" height="20" rx="10" fill={a.tint} />
            <text x={a.cx} y="304" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={a.accent}>
              {a.tag}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export default function MindAndBrain() {
  return (
    <div>
      <BrainFigure />

      <P>
        The single most important idea in modern pain science is that the brain{" "}
        <em>builds</em> the experience of pain – it is not a simple readout from
        the body, as{" "}
        <Link
          href="/understanding-pain/how-pain-works"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          how pain works
        </Link>{" "}
        explains. That idea has a hopeful corollary: if the brain builds pain,
        the brain can be part of the treatment. This is some of the most
        promising, and most misunderstood, territory in the field.
      </P>

      <KeyTakeaways
        items={[
          <>
            In a 2021 trial of pain reprocessing therapy,{" "}
            <strong>about two-thirds</strong> of people with chronic back pain
            became pain-free or nearly so.
          </>,
          <>
            The FDA authorized the first <strong>virtual-reality program</strong>{" "}
            for chronic low back pain in 2021.
          </>,
          <>
            <strong>Psychedelics</strong> remain investigational, with tiny
            studies and enthusiasm ahead of the evidence.
          </>,
          <>
            Brain-based treatments do <strong>not</strong> mean pain is
            imaginary.
          </>,
        ]}
      />

      <H2 id="unlearn">Unlearning pain</H2>
      <P>
        <strong>Pain reprocessing therapy</strong> is built on a simple premise:
        chronic pain can persist as a kind of false alarm (the brain keeps
        signaling danger after the body is safe) and that alarm can be unlearned.
        In a landmark 2021 randomized trial, about{" "}
        <strong>two-thirds of people with chronic back pain became pain-free or
        nearly pain-free</strong> after four weeks, and most held onto that
        relief a year later. Brain imaging showed the changes were real. It does
        not work for every kind of pain, but for a sensitized, alarm-driven
        system it was a striking result.
      </P>

      <H2 id="vr">A prescription you wear</H2>
      <P>
        In 2021 the FDA authorized the first{" "}
        <strong>virtual-reality program</strong> for chronic low back pain – a
        prescription device, not a game. Over eight weeks at home, a headset
        guides users through pain-science education, breathing training,
        mindfulness, and relaxation, essentially delivering cognitive behavioral
        skills in an immersive form. Virtual reality is also used to blunt acute
        pain during procedures, where its power to absorb attention gives the
        brain less room to build pain in the first place.
      </P>

      <H2 id="nature">Nature, sound, and the senses</H2>
      <P>
        A quieter line of research asks what the <em>surroundings</em> do to a
        pain system. Time in green space is linked to lower chronic pain
        symptoms, and immersive &ldquo;nature&rdquo; virtual reality has been
        shown in experimental studies to engage the same top-down circuits –
        attention, emotion, the body&rsquo;s own calming reflexes – that
        reduce sensitization in the spinal cord. The size of the effect
        is small and the trials are short. In a 2025 randomized trial, thirty
        minutes of nature sounds during burn-dressing changes lowered pain
        within the group that heard them, but the difference against usual
        care did not reach statistical significance. The useful reading: a
        low-risk, low-cost addition that some people find genuinely helpful,
        with the special virtue of reaching those whose pain keeps them from
        the real thing, and not a treatment on its own.
      </P>

      <H2 id="psychedelics">The psychedelic question</H2>
      <P>
        Researchers are studying whether psilocybin with psychological
        support can reduce pain or make it easier to manage. In a five-person
        fibromyalgia pilot, symptoms improved, but everyone received the same
        treatment. Compare the findings with controlled headache trials in{" "}
        <Link className="font-semibold text-brand-strong underline underline-offset-4" href="/future-of-pain-medicine/psychedelics">
          psychedelics for chronic pain
        </Link>.
      </P>

      <H2 id="not-imaginary">Why this is not &ldquo;all in your head&rdquo;</H2>
      <P>
        It is worth being blunt about this, because the phrase has been used to
        dismiss people in pain for generations. Brain-based treatments are{" "}
        <strong>not</strong> a claim that pain is imaginary. All pain is produced
        by the nervous system, so treatments aimed at the brain are aimed at the
        real machinery that generates it. Retraining that machinery is no more
        &ldquo;imaginary&rdquo; than physical therapy is imaginary for a muscle.
        The mind is not separate from the medicine – it is part of it.
      </P>
    </div>
  );
}
