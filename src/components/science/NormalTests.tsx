import Link from "next/link";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function NormalTests({ article }: { article: Article }) {
  return (
    <div>
      <AnswerFirst blocks={article.answerFirst} id="results" />
      <P>
        Hearing “everything looks normal” can be a relief and still leave
        you wondering why it hurts to walk, sleep or get dressed. Ask your
        clinician to go through one result with you. Start with “What were
        we looking for, and how much less likely is it now?”
      </P>
      <P>
        <strong>Blood tests.</strong> A result in the reference range means
        the value falls within the range that lab uses for comparison.
        Your symptoms and exam still matter. For example, persistent swelling
        in several joints, especially in the hands or feet, warrants prompt
        assessment even when blood tests for inflammation are normal.
      </P>
      <P>
        <strong>Scans.</strong> An MRI can show structures in the area scanned.
        It cannot measure how much pain you feel. If your report says “no nerve
        compression,” ask whether that finding fits the location of your pain
        and what your clinician found when checking strength and sensation.
      </P>

      <H2 id="causes">Why might pain continue?</H2>
      <P>
        Some conditions are identified from a pattern of symptoms. For example,
        widespread pain, fatigue and unrefreshing sleep can lead a clinician
        to consider <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>.
        There is no single blood test for it. A normal panel alone cannot
        establish that diagnosis either.
      </P>
      <P>
        Pain can also persist after an injury heals. Sometimes the nervous
        system becomes more responsive, so even light contact hurts. This
        can happen with{" "}
        <Link className={link} href="/understanding-pain/central-sensitization">central sensitization</Link>.
        A normal scan cannot confirm it. More than one process can contribute
        to pain, and the explanation may change as symptoms evolve.
      </P>

      <H2 id="care">When should I get checked again?</H2>
      <P>
        <strong>Call emergency services now</strong> for chest pressure or
        squeezing, severe difficulty breathing, sudden weakness on one side
        or trouble speaking. Call even if stroke symptoms pass.
      </P>
      <P>
        <strong>Get emergency care now</strong> for back pain with new numbness
        around the genitals or bottom, trouble passing urine, loss of bladder
        or bowel control, or weakness or numbness in both legs. An earlier
        normal scan cannot rule out a new problem.
      </P>
      <P>
        Seek urgent help today for a hot, swollen, painful joint or joint pain
        with fever or chills. Arrange a follow-up if pain changes, keeps
        returning or limits daily activities. Mention what has changed since
        the test, even if you already have a diagnosis.
      </P>

      <EvidenceTable table={article.studyTable} />

      <H2 id="testing">Would another test help?</H2>
      <P>
        Ask what your care team would do differently with each possible
        result. For example, for{" "}
        <Link className={link} href="/conditions/low-back-pain">low back pain</Link>{" "}
        with or without sciatica, NICE recommends considering imaging in
        specialist care only when the result is likely to change treatment.
        New symptoms may change that decision.
      </P>

      <P>
        If you are considering another opinion, compare{" "}
        <Link className={link} href="/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain">
          which specialist might help and how referrals work
        </Link>.
      </P>

      <H2 id="visit">What can I say at my next appointment?</H2>
      <P>
        Bring the report, a list of treatments you have tried and one example
        of how daily life has changed. You might say, “My scan was reassuring,
        but I used to walk to the store. Now I need to sit down halfway.
        Can we work out what has changed?”
      </P>
      <ol className="my-5 list-decimal space-y-3 pl-6 leading-relaxed">
        <li>Which explanations still fit my symptoms and exam?</li>
        <li>What can we try now to help me get back to that activity?</li>
        <li>How will we decide whether it helped, and when will we review it?</li>
        <li>Which changes should bring me back sooner or prompt a referral?</li>
      </ol>
      <P>
        You can work on relief while the cause is still being investigated.
        Use the <Link className={link} href="/visit-checklist">visit checklist</Link>{" "}
        to prepare and the <Link className={link} href="/pain-diary">weekly pain diary</Link>{" "}
        to track a goal such as walking farther or waking less often.
      </P>
    </div>
  );
}
