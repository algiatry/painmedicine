import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Neuroinflammation() {
  return (
    <>
      <H2 id="microglia">How could immune cells make touch hurt?</H2>
      <P>
        Imagine that brushing a sleeve against your arm starts to hurt.
        Pain from a normally painless touch is called <strong>allodynia</strong>.
        One possible explanation is that nerve cells in the spinal cord or
        brain have become more responsive to incoming signals. Researchers
        call this <Link className={link} href="/understanding-pain/central-sensitization">central sensitization</Link>.
      </P>
      <P>
        Neuroinflammation describes an immune response within the nervous
        system. Microglia are resident immune cells in the brain and spinal
        cord. They and other support cells called astrocytes can release
        chemical messengers called cytokines. In animal studies, some of
        these messengers make nearby nerve cells more sensitive.
      </P>
      <P>
        These terms describe different parts of the story. Sensitization
        describes how nerve cells respond. Inflammation is one possible
        reason for that change. A painful sleeve alone cannot identify the cause.
      </P>

      <H2 id="scans">Can a brain scan show how much pain I feel?</H2>
      <P>
        Researchers use positron emission tomography (PET) to track a
        substance that binds to a protein called TSPO. Several types of
        cells carry this protein. A stronger signal gives researchers a
        clue about cell activity, but it cannot tell them which cells
        are responsible or whether their response helps or hurts.
      </P>
      <P>
        <strong>Fibromyalgia.</strong> Researchers at Massachusetts General
        Hospital and Karolinska Institutet compared 31 people with{" "}
        <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>{" "}
        and 27 healthy volunteers. The fibromyalgia group had a stronger
        average signal across several brain regions. An exploratory analysis
        linked some of those signals to fatigue. The researchers found no
        clear link to pain intensity.
      </P>
      <P>
        <strong>Chronic low back pain.</strong> In a smaller study of nine
        matched pairs, people with pain had a higher average signal in
        the thalamus, a brain region that relays sensory information.
        Yet within the pain group, people with a stronger signal there
        reported <strong>less pain</strong>. This small study illustrates
        why a group average cannot serve as a pain scale for one person.
      </P>

      <H2 id="back-pain">Did minocycline change brain scans or back pain?</H2>
      <P>
        Researchers tested minocycline, an antibiotic that can affect glial
        cells in animal studies, in a{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/40839604/">two-week randomized trial</a>{" "}
        for <Link className={link} href="/conditions/low-back-pain">chronic low back pain</Link>.
        Of 60 people enrolled, 48 finished the study.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li><strong>Brain scans.</strong> The TSPO signal in the thalamus stayed
          roughly the same in both groups.</li>
        <li><strong>Pain ratings.</strong> People in both groups reported less
          pain. Minocycline showed no clear advantage over placebo.</li>
      </ul>
      <P>
        The trial gives little reason to use minocycline for this purpose.
        Because the scan signal barely changed, the study leaves open
        whether reducing that signal would relieve pain.
      </P>

      <H2 id="migraine">Did ibudilast improve life with chronic migraine?</H2>
      <P>
        A pilot study compared eight weeks of ibudilast, a drug that may
        affect glial activity, with eight weeks of placebo. Participants
        kept a <Link className={link} href="/conditions/migraine#headache-days">headache diary</Link>{" "}
        and answered questions about quality of life and painful skin sensitivity.
      </P>
      <P>
        Researchers found no clear improvement in moderate to severe headache
        frequency, quality of life or skin sensitivity with ibudilast. Only
        14 of 33 participants finished the study, so the size of any effect
        remains uncertain.
      </P>

      <H2 id="evidence">How consistent are the treatment results?</H2>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/39432726/">review of 26 trials</a>{" "}
        involving 2,132 people examined minocycline, ibudilast and
        pentoxifylline for pain prevention or treatment. Six trials reported
        benefit, 11 had mixed results and nine found no effect. The studies
        differed too much to calculate a single estimate of relief.
        Those counts describe trials. They cannot predict your chance of relief.
      </P>
      <P>
        A separate study tested{" "}
        <Link className={link} href="/future-of-pain-medicine/longevity#ldn">low-dose naltrexone</Link>{" "}
        as an add-on treatment in 98 women with fibromyalgia. After three
        months, average pain fell by 0.33 points with naltrexone and 0.64
        with placebo on a 0–10 scale. The difference was statistically
        uncertain. Measures of function and disability showed no consistent
        advantage over a year of follow-up. If you take opioids,
        naltrexone can block their pain relief and may trigger withdrawal if
        you are physically dependent on them. Discuss this risk with your prescriber.
      </P>

      <H2 id="visit">What should I ask at my next visit?</H2>
      <P>
        Your pain deserves care regardless of what a research scan shows.
        If someone offers a test or treatment for neuroinflammation, ask
        how the result would change your care and what happened to people
        with your condition in a comparison trial.
      </P>
      <P>
        Bring an example of what pain interrupts. If standing to cook is
        difficult, record how long you can prepare a meal before you need
        to sit. Alongside a <Link className={link} href="/understanding-pain/measuring-pain">pain rating</Link>,
        track that activity and any side effects. Agree with your clinician
        on when to review the results and what would make treatment worth continuing.
      </P>
    </>
  );
}
