import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function GrowthHormone() {
  return (
    <>
      <H2 id="fibromyalgia">How much did pain change with HGH?</H2>
      <P>
        Researchers noticed that some people with <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>{" "}
        had low levels of insulin-like growth factor 1 (IGF-1), a hormone that
        responds to growth hormone. They tested whether adding manufactured
        human growth hormone (somatropin) to usual care could help this subgroup.
      </P>
      <P>
        The clearest comparison comes from the first six months of a multicenter
        trial. Participants with severe fibromyalgia and low IGF-1 received HGH
        or a placebo alongside their usual treatment. Lower scores meant less pain.
      </P>
      <figure className="my-6 rounded-xl border border-line bg-surface p-4">
        <figcaption className="font-semibold text-ink">Average pain scores on a 0–100 scale</figcaption>
        <table className="my-4 w-full table-fixed text-left text-base">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="py-2">Group</th>
              <th scope="col">Start</th>
              <th scope="col">Month 6</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            <tr className="border-b border-line">
              <th scope="row" className="py-3">HGH</th><td>73.3</td><td>57.6</td>
            </tr>
            <tr><th scope="row" className="py-3">Placebo</th><td>74.3</td><td>60.4</td></tr>
          </tbody>
        </table>
        <p className="text-sm text-muted">
          <a className={link} href="https://clinicaltrials.gov/study/NCT00933686?tab=results">Trial NCT00933686</a>{" "}
          reports scores for 54 and 57 people at the start, then 51 and 50 at six months.
        </p>
      </figure>
      <P>
        The HGH group averaged 2.8 points less pain at six months. Its average
        was already 1 point lower at the start. Both groups improved, and
        some participants had missing scores. These averages alone cannot
        establish a meaningful benefit for an individual.
      </P>
      <P>
        The main outcome was the percentage of people with fewer than 11 tender
        points (spots that hurt when pressed). At six months, 20% on HGH and
        22% on placebo met that threshold.
      </P>
      <H2 id="timing">Why did the published study report a benefit?</H2>
      <P>
        After six months, the placebo group switched to HGH. At month 12,
        average pain scores were 45.0 in the group that started HGH immediately
        and 60.6 in the group that started later. That larger gap compared
        a year of treatment with six months. By then there was no group still
        taking placebo. Symptoms worsened in both groups after treatment stopped.
      </P>
      <P>
        Earlier studies also found encouraging results. A nine-month placebo-controlled
        trial enrolled 50 women and found improvements in overall fibromyalgia
        impact and tender points. A separate one-year pilot in 24 people found
        fewer tender points with added HGH. Participants in the pilot knew
        which treatment they received. All three studies selected people with
        low IGF-1, which limits how widely the results apply.
      </P>
      <H2 id="joints">Does HGH help knee or shoulder pain?</H2>
      <dl className="my-6 space-y-5">
        <div>
          <dt className="font-semibold text-ink">Knee osteoarthritis · 54 participants</dt>
          <dd>Researchers added HGH to platelet-rich plasma injected into the knee.
            A combined arthritis score favored the combination at one month.
            At two months the difference was no longer statistically significant.
            The trial had no HGH-only group. See <Link className={link} href="/conditions/knee-and-hip-osteoarthritis#injections">other joint injection evidence</Link>.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Rotator cuff repair · 76 participants</dt>
          <dd>In a randomized shoulder surgery study, pain scores were similar
            with and without HGH. Researchers also found no statistically
            significant improvement in tendon healing.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Knee ligament reconstruction · 19 men</dt>
          <dd>A pilot trial after an anterior cruciate ligament injury found
            greater thigh muscle strength with HGH. Participants reported
            similar outcomes in both groups. A strength gain alone tells us
            little about pain relief.</dd>
        </div>
      </dl>
      <P>
        A newer <a className={link} href="https://clinicaltrials.gov/study/NCT07036003">knee arthritis pilot</a>{" "}
        plans to enroll 34 people. Its main question is whether participants
        can follow the treatment plan. The registry had no posted results
        when we checked in December 2026.
      </P>
      <P>Some peptides stimulate the body to release growth hormone. See what researchers measured in <Link className={link} href="/future-of-pain-medicine/peptides#hormones">studies of CJC-1295 and ipamorelin</Link>.</P>
      <H2 id="risks">Can growth hormone itself cause pain?</H2>
      <P>
        Yes. Somatropin can cause fluid retention, joint or muscle pain and
        nerve compression such as carpal tunnel syndrome. It can also raise
        blood sugar. The US prescribing information for Genotropin lists adult
        growth hormone deficiency as an indication. Pain relief is outside that indication.
      </P>
      <P>
        A low IGF-1 result by itself usually cannot diagnose adult growth hormone
        deficiency. An endocrinologist may need to test how the body releases
        growth hormone. If someone offers HGH for pain, ask which study measured
        pain in people with your condition, what the comparison group received
        and how long any relief lasted. Our <Link className={link} href="/future-of-pain-medicine/reading-clinical-trials">clinical trial guide</Link>{" "}
        shows where to check those details.
      </P>
    </>
  );
}
