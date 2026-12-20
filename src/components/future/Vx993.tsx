import Link from "next/link";
import { H2, P } from "../science/Figure";

export default function Vx993() {
  return (
    <>
      <H2 id="channel">How does a NaV1.8 inhibitor work?</H2>
      <P>When a nerve carries a pain signal, tiny channels in its surface open and let charged particles move across it. One of those channels is called NaV1.8. VX-993 aims to reduce the electrical signal by blocking that channel. The key question for patients is how much relief that produces and what side effects come with it.</P>
      <P>The FDA approved <Link className="underline" href="/treatments/suzetrigine">suzetrigine for moderate to severe acute pain in adults</Link>. It targets the same channel. A shared target cannot tell us whether VX-993 works or whether it is safe for longer use.</P>
      <H2 id="trials">Why two trials can tell different stories</H2>
      <dl className="my-6 grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-line p-5">
          <dt className="font-bold">48 hours after surgery</dt>
          <dd className="mt-2">The completed bunion surgery study enrolled 367 people. Researchers combined changes in pain scores over two days. Vertex stopped development as a stand-alone acute pain treatment.</dd>
          <dd className="mt-3"><a className="underline" href="https://clinicaltrials.gov/study/NCT06619847">Check NCT06619847</a></dd>
        </div>
        <div className="rounded-xl border border-line p-5">
          <dt className="font-bold">12 weeks of nerve pain treatment</dt>
          <dd className="mt-2">The diabetic neuropathy study planned to enroll 300 people. Researchers compare the average of a week of daily ratings at week 12 with the starting average. The enrollment figure is an estimate.</dd>
          <dd className="mt-3"><a className="underline" href="https://clinicaltrials.gov/study/NCT06619860">Check NCT06619860</a></dd>
        </div>
      </dl>
      <H2 id="next">What to look for when results appear</H2>
      <P>The June 1 registry update listed the diabetic neuropathy trial as recruiting. Vertex reported on November 2 that it expected enrollment to finish by the end of 2026. Check the registry for current site contacts before assuming a trial is open.</P>
      <P>Look for the difference in pain scores between treatment and placebo groups, how many people stopped treatment and why, and how common side effects were. A group average can hide large differences in individual experiences.</P>
      <P><Link className="underline" href="/research-observatory/nerve-pain">Compare four nerve pain trials</Link> or read about <Link className="underline" href="/treatments/antidepressants-and-anticonvulsants">nerve pain medicines in use today</Link>.</P>
    </>
  );
}
