import type { Article } from "@/lib/understanding";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import Link from "next/link";
import { H2, P } from "../science/Figure";

export default function Vx993({ article }: { article: Article }) {
  return (
    <>
      <H2 id="channel">How does a NaV1.8 inhibitor work?</H2>
      <P>When a nerve carries a pain signal, tiny channels in its surface open and let charged particles move across it. One of those channels is called NaV1.8. VX-993 aims to reduce the electrical signal by blocking that channel. The key question for patients is how much relief that produces and what side effects come with it.</P>
      <P>The FDA approved <Link className="underline" href="/treatments/suzetrigine">suzetrigine for moderate to severe acute pain in adults</Link>. It targets the same channel. A shared target cannot tell us whether VX-993 works or whether it is safe for longer use.</P>
      <AnswerFirst blocks={article.answerFirst} id="trials" />
      <EvidenceTable table={article.studyTable} />
      <H2 id="next">What to look for when results appear</H2>
      <P>The June 1 registry update listed the diabetic neuropathy trial as recruiting. Vertex reported on November 2 that it expected enrollment to finish by the end of 2026. Check the registry for current site contacts before assuming a trial is open.</P>
      <P>Look for the difference in pain scores between treatment and placebo groups, how many people stopped treatment and why, and how common side effects were. A group average can hide large differences in individual experiences.</P>
      <P><Link className="underline" href="/research-observatory/nerve-pain">Compare four nerve pain trials</Link> or read about <Link className="underline" href="/treatments/antidepressants-and-anticonvulsants">nerve pain medicines in use today</Link>.</P>
    </>
  );
}
