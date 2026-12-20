import Link from "next/link";
import { H2, P } from "../science/Figure";

export default function Cebranopadol() {
  return (
    <>
      <H2 id="application">What did the company submit?</H2>
      <P>Adneuris reported submitting a New Drug Application for adults with moderate to severe acute pain. The announcement describes the company’s request. Only an FDA decision can establish an approved use. Check <a className="underline" href="https://www.accessdata.fda.gov/scripts/cder/daf/">Drugs@FDA</a> for a US approval and prescribing information.</P>
      <H2 id="trials">What did the surgical trials find?</H2>
      <P>In a sponsor-funded conference poster, investigators reported that cebranopadol reduced pain more than placebo on the main measure in both trials. Researchers combined repeated pain ratings over time. This gives a picture of the first two days after surgery, while leaving questions about walking, sleeping and recovery over the following weeks.</P>
      <ul className="my-5 list-disc space-y-3 ps-6">
        <li><a className="underline" href="https://clinicaltrials.gov/study/NCT06545097">Abdominal surgery (NCT06545097)</a>. The registry lists 279 participants. The poster reports 303 randomized.</li>
        <li><a className="underline" href="https://clinicaltrials.gov/study/NCT06423703">Bunion surgery (NCT06423703)</a>. The registry lists 240 participants. The poster reports 242 enrolled.</li>
      </ul>
      <P>The records and poster give different counts. They may count people at different stages of the studies. We could not confirm the reason, so we show each source separately. Neither registry record had posted results at our December 20 check.</P>
      <P><Link className="underline" href="/research-observatory/pain-after-surgery">Compare the surgical trials</Link> to see when each study started measuring pain and which records have results posted.</P>
      <H2 id="safety">What do we know about risks?</H2>
      <P>Cebranopadol activates both the nociceptin (NOP) and mu-opioid receptors. Investigators reported nausea, vomiting and dizziness. Short studies after surgery cannot settle questions about dependence, rare breathing problems or safety over months of use.</P>
      <P>If you are preparing for surgery, ask how your team will monitor side effects, when to call for help and how to manage pain at home. See <Link className="underline" href="/treatments/opioids-for-acute-pain">questions about opioids for acute pain</Link>.</P>
      <P>For confidential help with substance use in the US, call the SAMHSA National Helpline at <a className="underline" href="tel:18006624357">1-800-662-4357</a>.</P>
    </>
  );
}
