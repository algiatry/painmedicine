import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export default function Suzetrigine({ article }: { article: Article }) {
  return (
    <div>
      <P>
        Suzetrigine (Journavx) is the first new oral pain-drug class in
        decades: a selective blocker of NaV1.8, a sodium channel on
        pain-sensing nerves outside the brain. The FDA approved it in
        January 2025 for moderate-to-severe acute pain. It is not
        approved for chronic pain. The{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pipeline
        </Link>{" "}
        tracks what Vertex is doing next. This page is the approved use.
      </P>
      <KeyTakeaways
        items={[
          <>
            It blocks <strong>NaV1.8 on peripheral pain nerves</strong>.
            It does not act on the brain&rsquo;s reward system.
          </>,
          <>
            The label is <strong>acute pain</strong>: after surgery, injury,
            not a standing chronic-pain pill.
          </>,
          <>
            Phase 3 trials after bunionectomy and abdominoplasty beat
            placebo on pain scores. Itching, muscle spasms and rash were
            more common than with placebo.
          </>,
          <>
            Chronic uses, including diabetic nerve pain, are{" "}
            <strong>still in trials</strong>. Approved is not the same as
            studied-for-everything.
          </>,
        ]}
      />
      <Figure
        sources={figureSources.suzetrigineTarget}
        caption="Suzetrigine blocks NaV1.8 sodium channels in peripheral sensory nerves. The illustration shows its target. The study below evaluated acute pain after surgery and cannot establish benefit for chronic pain."
      >
        <svg role="img" aria-labelledby="suz-title suz-desc" viewBox="0 0 700 140" className="mx-auto block h-auto w-full max-w-3xl">
          <title id="suz-title">Where suzetrigine acts</title>
          <desc id="suz-desc">A peripheral nerve with NaV1.8 marked as the block site, away from the brain.</desc>
          <rect x="16" y="20" width="200" height="100" rx="12" fill={FIG.signalGround} stroke={FIG.signal} strokeOpacity="0.4" />
          <text x="116" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.ink}>tissue</text>
          <text x="116" y="82" textAnchor="middle" fontSize="12" fill={FIG.textMid}>NSAIDs</text>
          <rect x="250" y="20" width="200" height="100" rx="12" fill={FIG.nerveGround} stroke={FIG.nerveDark} strokeOpacity="0.45" />
          <text x="350" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.ink}>peripheral nerve</text>
          <text x="350" y="82" textAnchor="middle" fontSize="12" fill={FIG.textMid}>NaV1.8 · suzetrigine</text>
          <rect x="484" y="20" width="200" height="100" rx="12" fill={FIG.paper} stroke={FIG.faint} />
          <text x="584" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.ink}>brain</text>
          <text x="584" y="82" textAnchor="middle" fontSize="12" fill={FIG.textMid}>central nervous system</text>
        </svg>
      </Figure>
      <EvidenceTable table={article.evidenceTable} />
      <H2 id="trials">What the acute-pain trials showed</H2>
      <P>
        Jones and colleagues reported Phase 2 data in the New England
        Journal of Medicine: VX-548 (the code name) reduced acute pain
        after surgery compared with placebo. Later Phase 3 programs in
        bunionectomy and abdominoplasty supported the January 2025
        approval. The comparison that matters for a person leaving
        surgery is whether this is available for their procedure, on
        their formulary, and whether the pain is acute. It is not a
        substitute for the{" "}
        <Link href="/treatments/medications-for-pain" className={link}>
          everyday painkillers
        </Link>{" "}
        or for the{" "}
        <Link href="/treatments/comparing-your-options" className={link}>
          acute-pain evidence
        </Link>{" "}
        on when morphine-class drugs help and when they do not.
      </P>
      <P>In the <Link className={link} href="/research-observatory/pain-after-surgery">surgical pain trial comparison</Link>, follow the registry records for abdominal and bunion surgery. Both studies measured changes in pain over 48 hours. The separate{" "}
        <Link className={link} href="/future-of-pain-medicine/cebranopadol">cebranopadol trials</Link>{" "}
        used different starting times for counting pain ratings.</P>
      <AnswerFirst blocks={article.answerFirst} id="not-chronic" />
      <P>
        Chronic pain, including{" "}
        <Link href="/conditions/diabetic-neuropathy" className={link}>
          painful diabetic neuropathy
        </Link>
        , is a research question. Using
        suzetrigine as a long-term nerve-pain tablet is using it off
        the approved map.
      </P>
      <P>
        Looking for another Vertex medicine? The{" "}
        <Link className={link} href="/future-of-pain-medicine/vx-993">VX-993 research guide</Link>{" "}
        covers a separate investigational drug and explains what its diabetic
        nerve pain study measures.
      </P>
      <H2 id="safety">Side effects and interactions</H2>
      <P>
        In the label&rsquo;s surgery trials, itching, muscle spasms, rash
        and a raised muscle enzyme on blood tests were more common with
        suzetrigine than with placebo. Nausea or vomiting was less common
        than with placebo.
      </P>
      <P>
        Tell your prescriber and pharmacist about everything you take. The{" "}
        <a className={link} href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f0976da4-1d20-4517-945c-b60ed2f41c12" rel="noreferrer">
          FDA label
        </a>{" "}
        includes these warnings:
      </P>
      <ul className="my-4 list-disc space-y-2 ps-6 text-body">
        <li>
          <strong>Strong CYP3A inhibitors.</strong> These medicines raise
          suzetrigine levels and must not be taken with it. Moderate inhibitors
          raise them too, so ask a pharmacist to check your list.
        </li>
        <li>
          <strong>Grapefruit.</strong> Avoid food and drinks that contain it
          during treatment.
        </li>
        <li>
          <strong>Hormonal birth control.</strong> Some types may not work as
          well. Unless the progestin is levonorgestrel or norethindrone, the
          label advises adding a nonhormonal method, such as condoms, or
          switching to another form. This applies during treatment and for 28
          days afterward.
        </li>
        <li>
          <strong>Other medicines.</strong> Some can make suzetrigine work
          less well, and it can weaken some others.
        </li>
      </ul>
      <H2 id="fit">How this sits</H2>
      <P>
        Questions for a clinician: is the pain acute, is this on the
        hospital or pharmacy list, and what is the plan after a few
        days. The class is new. The job is still a window.
      </P>
      <P>
        If opioid or other substance use has become hard to control, the
        SAMHSA National Helpline is free, confidential, and open around
        the clock at <strong>1-800-662-4357</strong>.
      </P>
    </div>
  );
}
