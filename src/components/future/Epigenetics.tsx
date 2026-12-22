import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Epigenetics() {
  return (
    <>
      <H2 id="marks">Does chronic pain change your DNA?</H2>
      <P>
        A nerve cell and a blood cell carry much the same DNA, yet they
        use different sets of genes. Epigenetics studies how cells regulate
        that activity without changing the sequence of DNA letters.
        One way cells do this is by attaching small chemical tags to DNA.
        Researchers call this <strong>DNA methylation</strong>.
      </P>
      <P>
        Some tags can change over time. When researchers find a pattern
        in people with persistent pain, they have to ask whether it came
        before the pain, developed afterward or reflects another factor.
        A pattern in blood may also differ from what happens in nerves.
      </P>

      <H2 id="fibromyalgia">Can a blood test identify fibromyalgia?</H2>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/42811334/">study of 188 women</a>{" "}
        included 44 with <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>,
        71 with myalgic encephalomyelitis/chronic fatigue syndrome and
        73 healthy volunteers. Some patterns in blood cells tracked more
        closely with pain. Others tracked with thinking difficulties or
        symptoms that worsened after exertion.
      </P>
      <P>
        The patterns overlapped across conditions. The researchers took
        a snapshot in time, so they could not show whether a particular
        pattern predicted recovery. A separate analysis of three studies
        reproduced only some of the original findings. These results
        cannot confirm or rule out fibromyalgia for an individual.
      </P>

      <H2 id="surgery">Could a test predict pain after surgery?</H2>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/42602478/">six-center study</a>{" "}
        followed 166 adolescents undergoing surgery on bones or soft tissues.
        Researchers found differences in DNA methylation before surgery
        associated with later pain above 3 on a 0–10 scale beyond two months.
      </P>
      <P>
        Here the markers came first. That still leaves two practical questions.
        How often would the test give the wrong prediction in a new group
        of patients? Would changing care based on the result improve recovery?
        The study did not establish that benefit. Before surgery, ask your
        team who will check on your <Link className={link} href="/research-observatory/pain-after-surgery">pain and recovery</Link>{" "}
        if you still struggle to sleep or move as expected.
      </P>

      <H2 id="yoga">Can reversing a chemical mark relieve back pain?</H2>
      <P>
        In a <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/35794661/">12-week pilot study</a>,
        11 people with <Link className={link} href="/conditions/low-back-pain">chronic low back pain</Link>{" "}
        enrolled in yoga. Participants reported less pain and less disruption
        to daily life. Researchers also found changes in blood cell DNA
        methylation. Everyone received yoga, so the study could not separate
        its effects from natural changes in symptoms or show that changes
        in methylation brought relief.
      </P>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/36398843/">Cochrane review</a>{" "}
        compared yoga with no exercise for chronic nonspecific low back
        pain. At three months, the average differences favored yoga.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li><strong>Pain</strong> was about 4.5 points lower on a 100-point
          scale across nine trials with 946 people.</li>
        <li><strong>Disability</strong> was about 1.7 points lower on a
          24-point scale in studies involving 1,155 people.</li>
      </ul>
      <P>
        Both averages fell below the differences the reviewers considered
        meaningful, 15 points for pain and 5 for disability. If you try yoga,
        track a task you care about, such as getting dressed comfortably.
        That tells you about your own progress even if the mechanism remains unclear.
      </P>

      <H2 id="therapy">Are there treatments that change gene activity?</H2>
      <P>
        Researchers designed an experimental gene therapy called ST-503
        to reduce activity of a gene involved in sending pain signals.
        The STAND trial focuses on people with hard-to-treat pain from
        small fiber neuropathy, a condition affecting small nerve fibers.
      </P>
      <P>
        The <a className={link} href="https://clinicaltrials.gov/study/NCT06980948">trial registry</a>{" "}
        update posted November 3, 2026 lists the study as suspended while
        Sangamo seeks a new sponsor. The registry has no posted results.
        Whether relief lasts and what risks patients face remain open questions.
        You can follow the study in the{" "}
        <Link className={link} href="/future-of-pain-medicine/pipeline">pain treatment pipeline</Link>.
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/precision-pain-medicine#trials">Did using genetic results to guide prescribing improve pain?</Link>
      </P>

      <H2 id="clocks">Would a biological age test help me choose care?</H2>
      <P>
        An epigenetic clock estimates biological age from DNA marks.
        In a knee pain study, only two of five clocks showed a link
        with greater pain intensity over the previous 48 hours.
        The researchers did not test whether lowering a clock score
        improved pain or walking ability.
      </P>
      <P>
        Before paying for a <Link className={link} href="/future-of-pain-medicine/longevity#aging">biological age test</Link>,
        ask which treatment decision would change with the result and
        whether people who used the test did better than those who received
        usual care. Your pain deserves attention whatever the score.
      </P>
    </>
  );
}
