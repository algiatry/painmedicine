import Link from "next/link";
import { Figure, H2, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function MechanismsFigure() {
  return (
    <Figure caption="Two different jobs, both aimed at nerve pain. Gabapentinoids quiet overexcited calcium channels on damaged nerves. Duloxetine and the tricyclics strengthen the spinal cord's own descending brakes. Neither is an ordinary painkiller, and neither is being prescribed as a comment on your mood.">
      <svg
        role="img"
        aria-labelledby="nerve-meds-title nerve-meds-desc"
        viewBox="0 0 700 250"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="nerve-meds-title">
          Two mechanisms of nerve-pain medication
        </title>
        <desc id="nerve-meds-desc">
          Left panel: a gabapentinoid calming calcium channels on an
          overexcited nerve. Right panel: an SNRI or tricyclic strengthening
          descending inhibitory pathways from the brain to the spinal cord.
        </desc>
        <rect
          x="16"
          y="16"
          width="324"
          height="218"
          rx="14"
          fill={FIG.nerveGround}
          stroke={FIG.nerve}
          strokeOpacity="0.45"
        />
        <text
          x="178"
          y="44"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill={FIG.ink}
        >
          Gabapentinoids
        </text>
        <path
          d="M48 90 C 90 70, 130 130, 178 110 S 250 70, 300 100"
          fill="none"
          stroke={FIG.signal}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M48 130 C 90 150, 130 90, 178 120 S 250 170, 300 140"
          fill="none"
          stroke={FIG.nerveDark}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="178" cy="118" r="10" fill={FIG.white} stroke={FIG.nerveDark} strokeWidth="2.5" />
        <text
          x="178"
          y="188"
          textAnchor="middle"
          fontSize="12"
          fill={FIG.textMid}
        >
          calm overexcited calcium channels
        </text>
        <text
          x="178"
          y="208"
          textAnchor="middle"
          fontSize="12"
          fill={FIG.textMid}
        >
          gabapentin · pregabalin
        </text>

        <rect
          x="360"
          y="16"
          width="324"
          height="218"
          rx="14"
          fill={FIG.signalGround}
          stroke={FIG.signal}
          strokeOpacity="0.45"
        />
        <text
          x="522"
          y="44"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill={FIG.ink}
        >
          SNRIs and tricyclics
        </text>
        <circle cx="522" cy="78" r="16" fill="none" stroke={FIG.nerveDark} strokeWidth="2.5" />
        <path
          d="M522 94 V 148"
          fill="none"
          stroke={FIG.nerveDark}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M522 148 C 490 168, 470 178, 452 186"
          fill="none"
          stroke={FIG.nerve}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M522 148 C 554 168, 574 178, 592 186"
          fill="none"
          stroke={FIG.nerve}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text
          x="522"
          y="208"
          textAnchor="middle"
          fontSize="12"
          fill={FIG.textMid}
        >
          strengthen the descending brakes
        </text>
        <text
          x="522"
          y="226"
          textAnchor="middle"
          fontSize="11"
          fill={FIG.muted}
        >
          duloxetine · amitriptyline · nortriptyline
        </text>
      </svg>
    </Figure>
  );
}

function FitFigure() {
  const panel = (
    x: number,
    title: string,
    lines: string[],
    ground: string,
    edge: string,
  ) => (
    <g>
      <rect
        x={x}
        y={16}
        width="216"
        height="132"
        rx="12"
        fill={ground}
        stroke={edge}
        strokeOpacity="0.5"
      />
      <text
        x={x + 108}
        y={44}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill={FIG.ink}
      >
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + 108}
          y={70 + i * 18}
          textAnchor="middle"
          fontSize="12"
          fill={FIG.textMid}
        >
          {line}
        </text>
      ))}
    </g>
  );
  return (
    <Figure caption="The evidence is condition-specific. Diabetic nerve pain and post-shingles pain are the home turf. Pregabalin did not beat placebo for sciatica. NICE tells clinicians not to start gabapentinoids for chronic primary pain.">
      <svg
        role="img"
        aria-labelledby="nerve-fit-title nerve-fit-desc"
        viewBox="0 0 700 164"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="nerve-fit-title">Where these drugs help, and where they do not</title>
        <desc id="nerve-fit-desc">
          Three panels: evidence holds for diabetic neuropathy and post-shingles
          pain; mixed or modest for fibromyalgia; does not hold for sciatica or
          as a first start for chronic primary pain.
        </desc>
        {panel(
          16,
          "Holds",
          ["diabetic nerve pain", "post-shingles pain", "NICE first-line four"],
          FIG.nerveGround,
          FIG.nerveDark,
        )}
        {panel(
          242,
          "Modest",
          ["fibromyalgia (duloxetine)", "other nerve pain", "review side effects"],
          FIG.signalGround,
          FIG.signal,
        )}
        {panel(
          468,
          "Does not",
          ["sciatica (pregabalin RCT)", "chronic primary pain", "as a general pill"],
          FIG.paper,
          FIG.faint,
        )}
      </svg>
    </Figure>
  );
}

export default function AntidepressantsAndAnticonvulsants() {
  return (
    <div>
      <H2 id="compare">Four medicines for nerve pain compared</H2>
      <P>
        The UK guideline from NICE lists these options for adults with many
        forms of neuropathic pain. They appear here in pairs by drug family.
        Bring your medicine list to a clinician or pharmacist and ask which
        risks matter in your situation.
      </P>
      <dl className="my-6 grid gap-4 sm:grid-cols-2">
        {[
          ["Gabapentin (Neurontin)", "A seizure medicine that can cause dizziness and sleepiness.", "Could my kidney function or other medicines change the risks?"],
          ["Pregabalin (Lyrica)", "A seizure medicine that can cause dizziness and swelling in the feet or ankles.", "What should I do if I notice swelling?"],
          ["Duloxetine (Cymbalta)", "An antidepressant called an SNRI. It can cause nausea and changes in blood pressure.", "How will we check my blood pressure?"],
          ["Amitriptyline", "A tricyclic antidepressant that can cause dry mouth, constipation and drowsiness.", "Could this affect my balance or alertness the next day?"],
        ].map(([name, description, question]) => (
          <div key={name} className="rounded-xl border border-line bg-surface p-4">
            <dt className="font-bold text-ink">{name}</dt>
            <dd className="mt-2 text-body">
              {description}
              <span className="mt-3 block font-medium">{question}</span>
            </dd>
          </div>
        ))}
      </dl>
      <P>
        <strong>Breathing warning.</strong> Gabapentin and pregabalin can slow
        breathing, particularly with opioids or other sedating medicines.{" "}
        <a href="#risks" className={link}>Check the emergency warning signs</a>.
      </P>

      <H2 id="gabapentin-vs-pregabalin">Gabapentin vs. pregabalin for nerve pain</H2>
      <P>
        Both can help with pain that lingers after shingles. In the U.S.,
        pregabalin is also approved for painful diabetic neuropathy. Clinicians
        sometimes prescribe gabapentin for that condition off-label, meaning
        the FDA has not approved it for that specific use.
      </P>
      <P>
        <strong>Why do the milligrams look so different?</strong> As the dose
        increases, pregabalin levels in the blood rise in proportion to the
        dose. Gabapentin levels rise less predictably. A smaller number on
        the label does not mean weaker pain relief. Never swap them milligram
        for milligram. Both can cause sleepiness and dizziness, and your{" "}
        <Link className={link} href="/treatments/pain-medicines-and-kidney-disease#kidney-test">
          kidney function
        </Link>{" "}
        helps your prescriber decide how much is safe.
      </P>

      <H2 id="duloxetine-vs-pregabalin">Duloxetine vs. pregabalin after gabapentin</H2>
      <P>
        What if your feet still burn despite taking gabapentin? A{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/21719618/">12-week randomized trial</a>{" "}
        studied 407 adults with{" "}
        <Link className={link} href="/conditions/diabetic-neuropathy">diabetic nerve pain</Link>{" "}
        in that situation. Two groups switched to a single new medicine.
        A third took duloxetine with gabapentin. Here is how average pain
        scores changed on a 0 to 10 scale in the two groups that switched.
      </P>
      <dl className="my-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface p-4">
          <dt className="font-bold text-ink">Duloxetine alone (138 people)</dt>
          <dd className="mt-2 text-body">
            <strong>Pain fell by 2.6 points.</strong> Nausea and trouble sleeping
            were more common than with pregabalin.
          </dd>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <dt className="font-bold text-ink">Pregabalin alone (134 people)</dt>
          <dd className="mt-2 text-body">
            <strong>Pain fell by 2.1 points.</strong> Swelling in the feet or
            ankles was more common than with duloxetine.
          </dd>
        </div>
      </dl>
      <P>
        The researchers wanted to know whether duloxetine came close enough
        to pregabalin for pain relief. It met their preset standard. The
        half-point difference does not establish that duloxetine works better.
        People knew which medicine they took, and no group continued
        gabapentin alone.
      </P>
      <P>
        The{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/36007534/">OPTION-DM trial</a>{" "}
        asked a different question. Does it matter whether you start with
        amitriptyline, pregabalin or duloxetine if a clinician can add a
        second medicine when needed? After 16 weeks, average pain relief
        was similar across the three plans for diabetic nerve pain.
        Gabapentin was not tested. Learn{" "}
        <Link className={link} href="/research-observatory/nerve-pain">
          how researchers measure nerve pain relief
        </Link>.
      </P>

      <H2 id="names">Why prescribe an antidepressant or seizure medicine?</H2>
      <P>
        Nerves can keep sending pain signals after an injury or illness.
        Gabapentin and pregabalin act on the same target in nerve cells,
        reducing the release of chemical messengers that carry those signals.
        Duloxetine and amitriptyline help the brain and spinal cord turn down
        pain signals using two messengers, serotonin and norepinephrine.
        These medicines can help with pain even if you have never had
        depression or seizures.
      </P>
      <MechanismsFigure />

      <H2 id="where">Where the evidence holds, and where it does not</H2>
      <FitFigure />
      <P>
        For{" "}
        <Link href="/conditions/neuropathic-pain" className={link}>
          neuropathic pain
        </Link>{" "}
        other than trigeminal neuralgia, NICE offers a choice of
        amitriptyline, duloxetine, gabapentin, or pregabalin as initial
        treatment, and says to switch among the remaining three if the
        first is not effective or not tolerated. The NeuPSIG evidence
        review reached the same families as first-line, ahead of ordinary
        painkillers, which do little when the tissue is fine and the nerve
        is misfiring.{" "}
        <Link href="/conditions/diabetic-neuropathy" className={link}>
          Painful diabetic neuropathy
        </Link>{" "}
        and post-shingles pain are the conditions the gabapentinoid trials
        were built on. Duloxetine is the antidepressant with the most
        reliable pain evidence across chronic-pain trials; a 2023 Cochrane
        network meta-analysis found a small-to-moderate effect at the
        standard dose used in those studies, and no extra pain benefit from
        going higher.
      </P>
      <P>
        That is not a blank check for every painful condition. In the
        PRECISE trial, pregabalin did not reduce leg pain from{" "}
        <Link href="/conditions/sciatica" className={link}>
          sciatica
        </Link>{" "}
        compared with placebo over eight weeks, and it caused more
        dizziness. NICE&rsquo;s chronic-pain guideline tells clinicians not
        to start gabapentinoids for chronic primary pain (the nociplastic
        pattern that includes much of{" "}
        <Link href="/conditions/fibromyalgia" className={link}>
          fibromyalgia
        </Link>
        ), because the evidence is not there. Duloxetine still has a
        fibromyalgia label in the United States. The two facts can sit
        together: a drug can help a minority of people with a named
        condition and still be the wrong default for &ldquo;chronic pain&rdquo;
        as a lump.{" "}
        <Link href="/conditions/trigeminal-neuralgia" className={link}>
          Trigeminal neuralgia
        </Link>{" "}
        is its own exception: carbamazepine is the first anticonvulsant
        there, not gabapentin.
      </P>

      <H2 id="numbers">How many people get extra relief compared with placebo?</H2>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/40252663/">2025 NeuPSIG review</a>{" "}
        estimated how many people would need treatment for one additional
        person to get meaningful relief compared with placebo. Researchers
        call this the <strong>number needed to treat</strong>.
      </P>
      <ul className="my-4 list-disc space-y-2 ps-6 text-body">
        <li>About <strong>5 people</strong> for tricyclic antidepressants such as amitriptyline.</li>
        <li>About <strong>7 people</strong> for SNRIs such as duloxetine.</li>
        <li>About <strong>9 people</strong> for the group that includes gabapentin and pregabalin.</li>
      </ul>
      <P>
        For example, if three people in a group of nine improved on placebo
        and four in a similar group improved on medicine, the difference
        would be one extra person helped. These are illustrative counts.
        The review pooled different trials, some measuring a 30% or 50%
        drop in pain and others measuring at least moderate relief.
        These rounded group estimates cannot tell you which individual
        medicine will work better for you. See how to{" "}
        <Link className={link} href="/future-of-pain-medicine/reading-clinical-trials#outcome">check what a trial counted as improvement</Link>.
      </P>

      <H2 id="risks">Which side effects need urgent help?</H2>
      <aside className="my-5 rounded-xl border border-line bg-note p-5">
        <strong>Call emergency services immediately</strong> if someone has
        slow, shallow or difficult breathing or you cannot wake them.
        The FDA warns that gabapentin and pregabalin can cause serious
        breathing problems. Risk is higher with opioids or other sedatives,
        in older adults and in people with reduced lung function.
      </aside>
      <P>
        Talk to your prescriber about dizziness, sleepiness or other side
        effects. Ask before changing or stopping a medicine. Stopping
        suddenly can cause withdrawal symptoms, and your prescriber can
        help you plan a gradual change.
      </P>
      <P>
        If opioid or other substance use has become hard to control, the
        SAMHSA National Helpline is free, confidential, and open around
        the clock at <strong>1-800-662-4357</strong>.
      </P>

      <H2 id="review">What should I track before my follow-up?</H2>
      <P>
        Choose one daily goal, such as sleeping through the night or walking
        to the bus stop. Write down how often pain gets in the way before
        treatment and after a change. Include side effects. For example,
        “I wake up once instead of four times, but I feel unsteady walking
        to the bathroom.”
      </P>
      <P>
        Ask when to review progress and call sooner if side effects interfere
        with daily life. Avoid driving until you know how the medicine affects
        you. Ask for a written plan before switching, combining or stopping
        medicines. Stopping suddenly can cause withdrawal symptoms.
      </P>

      <H2 id="fit">Where does medication fit in my care?</H2>
      <P>
        These drugs are one corner of the{" "}
        <Link href="/treatments/medications-for-pain" className={link}>
          medications
        </Link>{" "}
        landscape, not a replacement for movement, sleep, or the
        condition-specific plan. For nerve pain that has not responded,{" "}
        <Link href="/treatments/spinal-cord-stimulation" className={link}>
          spinal cord stimulation
        </Link>{" "}
        has randomized-trial evidence in diabetic neuropathy.{" "}
        <Link href="/treatments/topicals-for-pain" className={link}>
          Lidocaine and capsaicin
        </Link>{" "}
        on the skin matter when the pain is in one findable patch.
      </P>
      <P>
        Ask when to check back after starting or changing treatment.
        Use a <Link href="/pain-diary" className={link}>weekly pain diary</Link>{" "}
        to track one goal, such as walking to the bus stop, alongside
        side effects. If relief is small or the side effects get in the way,
        ask your prescriber about other options.
      </P>
    </div>
  );
}
