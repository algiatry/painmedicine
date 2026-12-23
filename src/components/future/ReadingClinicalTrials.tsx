import Link from "next/link";
import { H2, P } from "../science/Figure";
import TrialExample from "./TrialExample";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function ReadingClinicalTrials() {
  return (
    <>
      <H2 id="headline">What does “40% improved” leave out?</H2>
      <P>Imagine seeing that headline about a new pain treatment. It tells you how many people reported improvement in one group. How many would have improved with usual care or a placebo? To interpret the headline, look for the same outcome measured at the same time in both groups.</P>
      <TrialExample />
      <P>With 40 in 100 reaching the goal on treatment and 30 in 100 on placebo, the absolute difference is 10 percentage points. That is a group average. It cannot predict which individual will benefit. Symptoms may change over time, and <Link className={link} href="/understanding-pain/the-placebo-effect">expectations can influence pain</Link> in either group.</P>

      <H2 id="outcome">What did researchers count as improvement?</H2>
      <P>Look for the primary outcome, the main question the researchers planned to answer. A study might report the average change in a <Link className={link} href="/understanding-pain/measuring-pain">0–10 pain score</Link>. Another might count people who reached a particular level of relief. Those numbers answer different questions.</P>
      <P>Check the time window, too. A drop in pain over two days after surgery tells you little about sleeping through the night after months of nerve pain. Even a difference unlikely to be due to chance could be too small to change daily life.</P>

      <H2 id="record">How to check a study on ClinicalTrials.gov</H2>
      <ol className="my-5 list-decimal space-y-4 ps-6">
        <li><strong>Match the record.</strong> Look for an NCT number, the unique ID for a registered study. A single medicine can have several trials, sometimes even for the same condition.</li>
        <li><strong>Check who took part.</strong> Read the eligibility criteria, then check the groups. Did participants receive a placebo, usual care or another active medicine?</li>
        <li><strong>Find the outcome and timing.</strong> Check the planned primary measure against the reported result. Look at how many people were included in each analysis and how many left early.</li>
        <li><strong>Look for harms.</strong> Check adverse events in both groups. An event during a trial may have another cause. Rare harms can be difficult to detect in small or short studies.</li>
      </ol>
      <P>Try this with the <Link className={link} href="/research-observatory/pain-after-surgery#NCT05558410">suzetrigine abdominal surgery trial</Link>. Follow the registry link and look for the change in pain intensity over 48 hours. Compare that time window with the measurements in the other studies before comparing headlines.</P>

      <P>In a <Link className={link} href="/future-of-pain-medicine/growth-hormone#timing">growth hormone trial for fibromyalgia</Link>, the placebo group switched treatments halfway through the treatment period. Compare the results before and after the switch.</P>

      <H2 id="missing-results">What if the record says “Completed”?</H2>
      <P>Completion describes the study’s status. Results can appear later or in a separate paper. If the only result you can find is a sponsor announcement, check which outcomes it covers and which safety details are missing. A study can finish even if the treatment failed to help.</P>
      <P>Approval is a separate question. Check the regulator’s decision for the specific condition and population. <Link className={link} href="/future-of-pain-medicine/pipeline#compare-candidates">Which pain treatments are approved and which are still in trials?</Link></P>

      <H2 id="examples">Two questions to try with real studies</H2>
      <P>
        <strong>Did the researchers study the same condition?</strong>{" "}
        The <Link className={link} href="/future-of-pain-medicine/vx-993">VX-993 trial profile</Link>{" "}
        explains why a result after surgery cannot answer whether a medicine
        helps people with painful diabetic neuropathy.
      </P>
      <P>
        <strong>When did researchers start counting pain relief?</strong>{" "}
        Compare the <Link className={link} href="/future-of-pain-medicine/cebranopadol">cebranopadol surgery trials</Link>{" "}
        and check which hours each study included in its main pain score.
      </P>

      <H2 id="ask">Three questions to bring to a visit</H2>
      <ul className="my-4 list-disc space-y-2 ps-6">
        <li>How similar was the study population to people with my condition?</li>
        <li>How many more people could do something they cared about, and for how long?</li>
        <li>What side effects or uncertainties would matter most for me?</li>
      </ul>
    </>
  );
}
