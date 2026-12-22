import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Longevity() {
  return (
    <>
      <H2 id="metformin">How much did metformin help knee pain?</H2>
      <P>
        Researchers at Monash University in Australia studied 107 people with
        painful <Link className={link} href="/conditions/knee-and-hip-osteoarthritis">knee osteoarthritis</Link>{" "}
        and overweight or obesity. They tested metformin, a diabetes medicine,
        against a placebo. Eighty-eight people completed the six-month trial.
      </P>
      <dl className="my-6 space-y-4 rounded-xl border border-line bg-surface p-4">
        <div>
          <dt className="font-semibold text-ink">Pain on a 0–100 scale</dt>
          <dd>Pain fell by 31.3 points with metformin and 18.9 with placebo.
            The study’s statistical model estimated an average advantage of
            11.4 points. The 95% confidence interval ranged from 2.6 to 20.1 points.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Everyday activities</dt>
          <dd>An exploratory analysis found less difficulty with tasks such as
            climbing stairs in the metformin group. The average advantage was about 180 points on a
            0–1,700 scale measuring difficulty with physical activities.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Overall quality of life</dt>
          <dd>The difference in improvement was just 0.01 on a scale where
            1 represents full health. The study found no clear advantage here.</dd>
        </div>
      </dl>
      <P>
        The researchers used 15 points as a benchmark for a noticeable pain
        improvement. The average extra relief fell short of that mark, but the
        range of plausible effects includes larger benefits. A bigger trial
        could narrow that range. This study cannot tell us whether metformin
        slows aging or whether relief lasts after treatment stops.
      </P>
      <P>
        Diarrhea affected 15% on metformin and 8% on placebo. Metformin can
        be unsafe with impaired kidney function. A prescriber should check
        kidney function and review other medicines before considering it.
      </P>

      <P>Another trial tested <Link className={link} href="/future-of-pain-medicine/glp-1#knee">semaglutide for knee osteoarthritis</Link> in a different group. Neither trial compared the two medicines directly.</P>

      <H2 id="aging">Can a biological age test explain my pain?</H2>
      <P>
        Researchers use patterns of chemical marks on DNA to estimate biological
        age. Different formulas, often called clocks, can give different answers.
        A University of Florida team studied 213 adults aged 44 to 78.
        Only two of five clocks showed a link with the intensity of knee pain
        over the previous 48 hours.
      </P>
      <P>
        Long-lasting, low-level inflammation can accompany aging. Researchers
        are exploring whether inflammatory signals make joints more sensitive
        to pain. A link between a clock reading and pain cannot tell us which
        came first or whether changing that reading would bring relief.
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/epigenetics#clocks">Can an epigenetic clock guide pain treatment?</Link>
      </P>

      <H2 id="senolytics">Can removing aging cells relieve arthritis?</H2>
      <P>
        Some damaged cells stop dividing but remain active and release
        inflammatory signals. Scientists call these cells senescent. Drugs
        called senolytics aim to remove them. One knee trial shows why results
        in people matter even when the biology looks promising.
      </P>
      <P>
        A <a className={link} href="https://clinicaltrials.gov/study/NCT04129944?tab=results">trial of UBX0101</a>{" "}
        enrolled 183 people. On a 0–4 knee pain scale, the average improvement
        at 12 weeks was 1.07 points after a placebo injection and 0.89 to
        1.03 points across three active treatment groups. Some scores were
        missing. No active group beat placebo on average. Other senolytics
        need their own evidence.
      </P>

      <H2 id="nad">Do NAD+ boosters reduce pain or improve energy?</H2>
      <P>
        NAD+ helps cells convert nutrients into energy. Mitochondria, the
        structures that produce much of a cell’s energy, depend on it.
        A University of Birmingham team studied nicotinamide riboside, a
        vitamin B3 compound that the body can use to make NAD+.
      </P>
      <P>
        In 12 older men, three weeks of supplementation changed NAD-related
        compounds in muscle and lowered some inflammatory markers in blood.
        The researchers found no change in how muscle mitochondria produced
        energy. These lab results cannot tell us whether people felt less
        pain, felt less tired or could walk farther.
      </P>
      <P>
        A separate <a className={link} href="https://clinicaltrials.gov/study/NCT04112641">trial after chemotherapy</a>{" "}
        tracks symptoms of nerve damage using a patient questionnaire.
        The registry had no posted results when checked in December 2026.
      </P>

      <H2 id="ldn">Why do low-dose naltrexone studies disagree?</H2>
      <P>
        Low-dose naltrexone (LDN) comes up in discussions of inflammation
        and <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>.
        The studies below tested symptoms. None tested whether people aged
        more slowly.
      </P>
      <ul className="my-5 list-disc space-y-4 pl-5">
        <li><strong>United States.</strong> In a Stanford study, 31 women tried
          both treatments at different times. Average pain fell 28.8% during
          naltrexone treatment and 18% during placebo. Life satisfaction improved,
          but sleep and fatigue showed no clear benefit.</li>
        <li><strong>Denmark.</strong> A trial of 99 women found a difference of
          just 0.34 points on a 0–10 pain scale favoring naltrexone at 12 weeks.
          The difference could have occurred by chance.</li>
        <li><strong>Spain.</strong> Among 98 women, pain fell by 0.33 points with
          naltrexone and 0.64 with placebo on a 0–10 scale at three months.
          Follow-up through one year found no consistent advantage in daily
          function or other symptoms.</li>
      </ul>
      <P>
        A small study can give an imprecise estimate. The two larger studies
        leave little support for expecting reliable relief in fibromyalgia.
      </P>
      <P>
        <strong>Opioid safety.</strong> Naltrexone blocks opioid effects and
        can trigger withdrawal in someone physically dependent on opioids.
        Tell your prescriber about any opioid use before considering LDN.
        Do not stop a prescribed opioid on your own to try it.
      </P>
      <P>
        If opioid use has become hard to control, the US SAMHSA National
        Helpline offers free, confidential treatment referrals around the clock
        at <a className={link} href="tel:+18006624357">1-800-662-4357</a>.
      </P>

      <H2 id="goals">How can I judge a longevity treatment claim?</H2>
      <P>
        Ask whether a <Link className={link} href="/future-of-pain-medicine/reading-clinical-trials">controlled trial</Link>{" "}
        measured something you want to change. For example, could people walk
        to the shops without stopping, sleep through the night or get back
        to work? How much more often than people taking placebo, and for how
        long? A lower inflammation marker alone answers none of those questions.
      </P>
      <P>
        Pick one activity and <Link className={link} href="/understanding-pain/measuring-pain">track it alongside pain</Link>.
        Agree with your clinician when to review any benefit, side effects
        and cost. Ask what other options are available for your diagnosis.
      </P>
    </>
  );
}
