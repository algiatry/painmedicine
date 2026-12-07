import Link from "next/link";
import { JournalSequence } from "@/components/science/JournalFigure";
import { Figure, H2, KeyTakeaways, P } from "./Figure";
import { FIG } from "@/lib/fig";
import TreatmentPathwayInteractive from "./TreatmentPathwayInteractive";
import GlossaryTerm from "../GlossaryTerm";

function PathwayFigure() {
  return (
    <JournalSequence
      title="The pain signal pathway"
      source={{ label: "Source: gate control review", href: "#refs-heading" }}
      description="A stimulus activates nociceptors. A nerve carries the signal to the spinal cord, where signaling is filtered. The brain processes the signal into the experience of pain."
      caption="The pain signal pathway: a stimulus becomes a signal, the spinal gate filters it, and the brain builds the experience of pain."
      stages={[
        { name: "Nociceptors", lines: ["Detect a possible threat."] },
        { name: "Peripheral nerve", lines: ["Carries the signal to the spinal cord."] },
        { name: "Spinal gate", lines: ["Filters the signal."] },
        { name: "Brain", lines: ["Builds the experience of pain."] },
      ]}
    />
  );
}

function SensitizationFigure() {
  const stages = [
    {
      label: "Same input",
      graphic: <path d="M8 30q8-10 16 0t16 0t16 0t16 0" stroke={FIG.signalDark} />,
    },
    {
      label: "Gain turned up",
      graphic: (
        <>
          <path d="M16 8v44l50-22z" stroke={FIG.nerveDark} />
          <circle cx="32" cy="30" r="8" stroke={FIG.nerveDark} />
          <path d="m32 30 5-5" stroke={FIG.nerveDark} />
        </>
      ),
    },
    {
      label: "Amplified pain",
      graphic: <path d="M8 30q8-32 16 0t16 0t16 0t16 0" stroke={FIG.signalDark} />,
    },
  ];

  return (
    <Figure
      caption="Central sensitization: the same small input, amplified. The nervous system can turn up its own gain, and leave it up."
      source={{ label: "Source: central sensitisation explainer", href: "#refs-heading" }}
    >
      <ol role="list" aria-label="Central sensitization, from input to amplified pain" className="grid divide-y divide-slate-300 text-slate-800 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stages.map(({ label, graphic }, index) => (
          <li key={label} className="flex items-center gap-3 px-3 py-2 sm:flex-col sm:gap-1 sm:text-center">
            <svg aria-hidden="true" viewBox="0 0 80 60" className="h-14 w-20 shrink-0" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {graphic}
            </svg>
            <span className="text-[length:var(--editorial-reading-size)] font-semibold">
              {index + 1}. {label}
            </span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export default function HowPainWorks() {
  return (
    <div>
      <KeyTakeaways
        items={[
          <>
            Pain is <strong>built by the brain</strong>, not read straight off
            nerve activity.
          </>,
          <>
            The <strong>spinal gate</strong> filters the signal before it
            reaches the brain.
          </>,
          <>
            <strong>Central sensitization</strong> can turn up the nervous
            system&rsquo;s gain, so the same input hurts more.
          </>,
          <>
            Because pain is a nervous-system process, there are{" "}
            <strong>many more points</strong> where it can be turned down.
          </>,
        ]}
      />

      <PathwayFigure />

      <P>
        It feels obvious that pain comes straight from the part of you that
        hurts – that a stubbed toe sends &ldquo;toe pain&rdquo; up to the brain
        like a phone call. The real path is more interesting, and understanding
        it changes what you can do about pain.
      </P>

      <TreatmentPathwayInteractive />

      <H2 id="step-1">Step 1 – Nociceptors detect a threat</H2>
      <P>
        Scattered through your skin, muscles, joints, and organs are the free
        endings of specialized nerves called{" "}
        <GlossaryTerm
          term="nociceptors"
          definition="Specialized peripheral nerve endings that detect potentially damaging heat, pressure, or chemical signals and send an alert toward the spinal cord."
        />
        . They are threat detectors. They fire when
        they sense something that could harm tissue: strong heat or cold, harsh
        pressure, or the chemicals released when cells are damaged. Firing a
        nociceptor is not yet pain – it is the first link in a chain.
      </P>

      <H2 id="step-2">Step 2 – The signal travels</H2>
      <P>
        Two kinds of nerve fibers carry the message toward the spinal cord.
        Fast, insulated <strong>A-delta fibers</strong>{" "}
        carry the sharp, immediate &ldquo;first pain&rdquo; that makes you pull
        your hand back before you have even thought about it. Slower{" "}
        <strong>C fibers</strong>{" "}
        carry the dull, aching, burning &ldquo;second pain&rdquo; that follows.
        It is why a burn stings instantly and then throbs a moment later.
      </P>

      <H2 id="step-3">Step 3 – The spinal gate</H2>
      <P>
        The signal does not travel straight through. At the spinal cord&rsquo;s{" "}
        <strong>dorsal horn</strong>{" "}
        it reaches a kind of checkpoint. In 1965, Ronald Melzack and Patrick
        Wall proposed the <strong>gate control theory</strong>: other nerve
        activity can open or close a &ldquo;gate&rdquo; that decides how much of
        the signal continues up to the brain.
      </P>
      <P>
        This is not just theory. You use it every day. When you rub a banged
        knee, you fire large, fast touch nerves that help{" "}
        <em>close</em> the gate, so fewer pain signals get through and the knee
        feels better. The same principle is behind TENS units and some other
        treatments. The signal is filtered and adjusted, not simply relayed.
      </P>

      <H2 id="step-4">Step 4 – The brain builds the pain</H2>
      <P>
        Only now does pain appear. The signal reaches the brain, which weighs it
        against everything else it knows, where you are, what you expect,
        whether you are afraid, what has hurt you before, and{" "}
        <em>constructs</em> the experience you feel. That is why the same injury
        can be agonizing on a bad day and barely register in the heat of a game.
      </P>
      <P>
        The world&rsquo;s pain scientists put this plainly. The International
        Association for the Study of Pain notes that pain and the raw nerve
        signal, called nociception, are different things – pain{" "}
        <strong>cannot be read off from nerve activity alone</strong>. This is
        also why &ldquo;the brain builds it&rdquo; never means &ldquo;you are
        imagining it.&rdquo; Constructed pain is real pain.
      </P>

      <H2 id="sensitization">When the volume gets stuck up</H2>
      <SensitizationFigure />
      <P>
        Here is the twist that matters most for lasting pain. A pain system that
        is asked to fire again and again can turn up its own gain – a process
        called <strong>central sensitization</strong>. Nerves in the spinal cord
        and brain become more responsive, so the same input produces a louder
        output.
      </P>
      <P>
        When that happens, light touch can hurt (<em>allodynia</em>) and painful
        things hurt more than expected (<em>hyperalgesia</em>). It is a normal
        property of the nervous system, but when it persists it becomes a
        driver of long-term pain – the bridge from a passing injury to{" "}
        <Link
          href="/understanding-pain/acute-vs-chronic-pain"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          chronic pain
        </Link>
        , and the core of the third pain type,{" "}
        <Link
          href="/understanding-pain/types-of-pain"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          nociplastic pain
        </Link>
        .
      </P>

      <H2 id="why-it-matters">Why this matters for you</H2>
      <P>
        If pain were only a damage readout, the only way to treat it would be to
        fix tissue. Because pain is a nervous-system process (detected, filtered
        at the gate, and built by the brain) there are many more points where it
        can be turned down: through the body, the nerves, and the brain
        together. That is the whole idea behind modern, multidisciplinary pain
        care, and it is the reason understanding pain is the first step toward
        changing it.
      </P>
    </div>
  );
}
