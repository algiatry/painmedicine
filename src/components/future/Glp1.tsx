import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Glp1() {
  return (
    <>
      <H2 id="knee">How much did semaglutide help knee pain?</H2>
      <P>
        The STEP 9 trial enrolled 407 people with obesity, moderate{" "}
        <Link className={link} href="/conditions/knee-and-hip-osteoarthritis">knee osteoarthritis</Link>{" "}
        and at least moderate pain. Henning Bliddal of the Parker Institute in
        Copenhagen and colleagues ran the trial at 61 sites in 11 countries.
        Novo Nordisk, the manufacturer, funded it.
      </P>
      <P>
        Participants received weekly semaglutide or placebo injections.
        Both groups also received counseling on physical activity and a
        reduced-calorie diet. Average knee pain started at about 71 out of 100
        across the study.
      </P>
      <figure className="my-6 rounded-xl border border-line bg-surface p-3">
        <table className="w-full table-fixed text-left text-sm">
          <caption className="pb-3 text-left text-base font-semibold text-ink">
            Average improvements after 68 weeks
          </caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-[35%] py-2">Outcome</th>
              <th scope="col" className="w-[40%]">Semaglutide</th>
              <th scope="col">Placebo</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-2">Pain reduction</th>
              <td>41.7 points</td><td>27.5 points</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-2">Physical function gain</th>
              <td>12.0 points</td><td>6.5 points</td>
            </tr>
            <tr>
              <th scope="row" className="py-3 pr-2">Weight loss</th>
              <td>13.7%</td><td>3.2%</td>
            </tr>
          </tbody>
        </table>
        <figcaption className="text-sm text-muted">
          The <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/39476339/">STEP 9 researchers</a>{" "}
          used separate 0–100 scales for knee pain (WOMAC) and physical
          function (SF-36). Weight loss is a percentage of starting weight.
        </figcaption>
      </figure>
      <P>
        The extra benefit averaged <strong>14.2 points for pain and 5.5 points
        for physical function</strong>. The function score captures how health
        limits activities such as walking or climbing stairs. It measures one
        part of quality of life. The study cannot tell us how much relief would
        last after stopping treatment or what someone without obesity could expect.
      </P>

      <H2 id="weight">Can GLP-1 medicines relieve pain without weight loss?</H2>
      <P>
        Semaglutide activates receptors for GLP-1, a hormone involved in appetite
        and blood sugar control. Losing weight can reduce the load on a knee
        with each step. Researchers are also studying whether these medicines
        affect inflammatory signals around joints or how nerve cells respond
        to painful stimuli.
      </P>
      <P>
        In STEP 9, the group with greater pain relief also lost more weight.
        The trial did not compare people who lost the same amount of weight
        by different methods. It cannot tell us how much relief came directly
        from the drug acting on pain pathways.
      </P>
      <P>
        A Danish trial tested a different GLP-1 medicine, liraglutide, after
        participants had already lost weight through diet. At 52 weeks,
        liraglutide led to more weight loss than placebo but no clear additional
        knee pain relief. The drugs and study designs differed, so these trials
        cannot rank the medicines against each other.
      </P>

      <H2 id="tirzepatide">What about tirzepatide and inflammatory arthritis?</H2>
      <P>
        Tirzepatide activates two hormone receptors, GIP and GLP-1. The{" "}
        <a className={link} href="https://clinicaltrials.gov/study/NCT06191848">STOP KNEE-OA trial</a>{" "}
        is studying tirzepatide in people with obesity and knee osteoarthritis.
        Its registry had no posted results when checked in December 2026.
      </P>
      <P>
        For <strong>psoriatic arthritis</strong>, a randomized trial of 271
        people compared the arthritis medicine ixekizumab alone with ixekizumab
        plus tirzepatide. Participants had obesity or were overweight with a
        related health condition. At 52 weeks, 43.7% on both medicines and
        15.7% on ixekizumab alone met a measure called ACR50.
      </P>
      <P>
        ACR50 includes changes in tender and swollen joint counts and other
        measures of disease activity. It does not mean that 43.7% of people
        cut their pain in half. The group receiving both medicines also
        reported greater improvements in function and fatigue at 36 weeks.
        Everyone received arthritis treatment, so the study cannot show
        whether tirzepatide could replace it.
      </P>
      <P>
        For <strong>rheumatoid arthritis</strong>, a UCLA team reviewed records
        of 173 people who took semaglutide or tirzepatide and 42 who received
        a prescription but did not take it. Pain improved more among those
        who took the medicine. Differences between the groups could help
        explain the result. Discuss changes to{" "}
        <Link className={link} href="/conditions/arthritis-pain">arthritis care</Link>{" "}
        with a rheumatologist.
      </P>

      <H2 id="fibromyalgia">Does semaglutide help fibromyalgia?</H2>
      <P>
        A Mayo Clinic team compared two groups of 48,025 people each with{" "}
        <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>.
        People with at least two GLP-1 prescriptions were less likely to have pain or fatigue
        recorded as diagnosis codes. Disability codes showed no clear difference.
      </P>
      <P>
        A code tells us what a clinician recorded. It cannot tell us how
        much someone hurt, how well they slept or whether they returned to
        work. The study grouped medicines together and could not establish
        that semaglutide itself relieves widespread pain.
      </P>

      <H2 id="safety">What risks should I discuss with my prescriber?</H2>
      <P>
        In the US, Wegovy (semaglutide) and Zepbound (tirzepatide) have
        approved uses including long-term weight management for eligible
        patients. Neither has FDA approval for chronic pain. Ask which
        condition the prescription would treat and what follow-up will cost.
      </P>
      <P>
        Nausea, vomiting, constipation and diarrhea can occur. In STEP 9,
        side effects led 6.7% taking semaglutide and 3.0% taking placebo
        to stop treatment permanently. Digestive problems were the most
        common reason.
      </P>
      <P>
        <strong>Severe abdominal pain that does not go away needs immediate
        medical attention.</strong> It may spread to the back, with or without
        vomiting. This can signal pancreatitis. If this happens while taking
        Wegovy or Zepbound, stop the medicine and seek medical care right away.
      </P>
      <P>
        Neither medicine should be used by people with a personal or family
        history of medullary thyroid cancer or with multiple endocrine neoplasia
        type 2. Review your medicines with the prescriber, especially insulin
        or sulfonylureas, which can raise the risk of low blood sugar.
      </P>
      <P>
        If you and your clinician choose treatment, pick one activity that
        matters, such as walking to the bus stop without resting. Track it
        alongside your <Link className={link} href="/understanding-pain/measuring-pain">pain score</Link>{" "}
        and side effects. Review those changes even if the scale shows weight loss.
      </P>
    </>
  );
}
