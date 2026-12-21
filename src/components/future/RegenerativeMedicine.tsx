import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function RegenerativeMedicine() {
  return (
    <>
      <H2 id="relief">How much relief did people report?</H2>
      <P>
        Take the Australian RESTORE trial. A year after treatment, people who
        received platelet-rich plasma (PRP) reported 2.1 points less knee pain
        on a 0–10 scale. People who received salt water (saline) reported
        1.8 points less. Both groups felt better. The difference between them
        was small enough that chance could explain it. MRI scans also showed
        no clear advantage in preserving cartilage.
      </P>
      <P>
        The comparisons below focus on knee osteoarthritis. Each compares an
        injection with a placebo. The studies used different scales and follow-up
        periods, so the numbers cannot tell us which treatment would win in
        a direct comparison.
      </P>
      <dl className="my-6 space-y-5">
        <div>
          <dt className="font-semibold text-ink">PRP · Platelets concentrated from your blood</dt>
          <dd>A review of 11 trials involving 1,616 people in seven countries found
            less pain at three and six months, with wide variation across trials.
            It found no clear benefit at one year. A second review found a possible
            benefit at one year but rated the evidence very uncertain.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Stem cell injections · Different cell sources and preparations</dt>
          <dd>At up to six months, a Cochrane review found an average advantage
            of 1.2 points on a 10-point pain scale in 445 people. The 95% confidence
            interval ranged from no advantage to 2.5 points better. Function
            scores favored cells by 14.2 points on a 100-point scale in 432 people.
            Confidence in both estimates was low.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Prolotherapy · Concentrated sugar solution</dt>
          <dd>In one Hong Kong trial of 76 people, the dextrose group improved
            by about 10 points more for pain and 10 points more for daily function
            than the saline group at 52 weeks. Both scales ran from 0 to 100.
            A single clinic cannot tell us how reliably others can repeat that result.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Exosomes · Tiny packages released by cells</dt>
          <dd>Exosomes belong to a broader group called extracellular vesicles.
            A study of one placental cell vesicle preparation found no clear advantage
            over saline for pain or MRI findings at six months. The researchers
            analyzed 58 knees from 29 people. Products marketed as exosomes may
            differ from the preparation tested.</dd>
        </div>
      </dl>
      <P>Researchers also tested an injection designed to remove aging cells. See the <Link className={link} href="/future-of-pain-medicine/longevity#senolytics">12-week senolytic trial results</Link>.</P>
      <H2 id="quality">Do people get back to the activities they value?</H2>
      <P>
        Pain, daily function and overall quality of life can change independently.
        Someone might climb stairs more easily but still lose sleep or miss work.
        The Hong Kong trial found an 8.6-point advantage on a 0–100 scale where
        people rated their overall health at one year. That score measures how
        people felt about their health, not the percentage who recovered.
      </P>
      <P>
        For stem cells, only two placebo comparisons with 288 participants
        informed the Cochrane quality-of-life estimate through six months.
        The average favored cells by 22.8 points, but the uncertainty ranged
        from 18 points worse to 63.7 points better. Even the direction of the
        effect remains uncertain.
      </P>
      <P>
        Before paying, pick one goal such as walking to the bus stop without
        resting. Record how often you can do it now, then check again at three,
        six and twelve months. Track sleep and missed work alongside your{" "}
        <Link className={link} href="/understanding-pain/measuring-pain">pain score</Link>.
        Ask what the full course, travel and follow-up will cost if relief fades.
      </P>
      <H2 id="global">How many people worldwide could benefit?</H2>
      <P>
        The Global Burden of Disease team estimated that 595 million people
        worldwide had osteoarthritis in 2020, about 7.6% of the population.
        The knee was the most common site. After accounting for age differences,
        prevalence across joints ranged from about 5.7% in Southeast Asia to
        8.6% in the high-income Asia Pacific region.
      </P>
      <P>
        That total includes many joints and levels of disability. We lack
        reliable figures for how many people received each product and how
        many gained lasting relief beyond usual care. Multiplying the global
        total by a trial response rate would give a misleading count of lives
        improved.
      </P>
      <H2 id="teams">Which regional teams studied these questions?</H2>
      <P>
        These examples highlight research skills. They do not rank clinics or
        establish that treatment works better in one region.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li><strong>Australia.</strong> Kim Bennell and the University of Melbourne
          RESTORE team paired pain reports from 288 participants with cartilage
          measurements. At Monash University, Samuel Whittle and colleagues compared
          results across 25 stem cell trials with several different control groups.</li>
        <li><strong>Hong Kong.</strong> Regina Sit and colleagues at the Chinese
          University of Hong Kong followed patients in primary care for a year,
          measuring daily function and overall health alongside knee pain.</li>
        <li><strong>Iran.</strong> Najmeh Sadat Bolandnazar and colleagues in Tehran compared
          one knee with the other in each participant. This helped account for
          individual differences between people receiving treatment.</li>
        <li><strong>United Kingdom.</strong> Rebecca Kearney and the University
          of Warwick team studied 240 people with chronic pain in the middle of
          the Achilles tendon. A single PRP injection showed no clear functional
          advantage over a sham procedure at six months. Knee results cannot
          predict tendon recovery.</li>
      </ul>
      <H2 id="safety">What should I check before booking?</H2>
      <P>
        The 2019 American College of Rheumatology and Arthritis Foundation
        guideline strongly recommends against PRP and stem cell injections
        for knee and hip osteoarthritis. Preparations and techniques vary
        widely. The guideline also advises against prolotherapy, with a
        weaker recommendation because the studies were small and varied.
        Some of the research above came out after that guideline.
      </P>
      <P>
        Ask a local clinician how they confirmed the diagnosis, which exact
        product they use and who handles complications. The Achilles trial
        recorded injection discomfort, swelling and bruising. The US FDA has
        received reports of serious infections with unapproved regenerative
        products. It has not approved stem cell or exosome products for
        osteoarthritis. Check the specific indication with your local regulator.
      </P>
      <P>
        Ask to compare the proposed course with{" "}
        <Link className={link} href="/conditions/knee-and-hip-osteoarthritis">exercise and other arthritis care</Link>.
        If a clinic quotes a success rate, ask how many people they followed,
        what counted as success and how the{" "}
        <Link className={link} href="/future-of-pain-medicine/reading-clinical-trials">comparison group</Link>{" "}
        did over the same period.
      </P>
    </>
  );
}
