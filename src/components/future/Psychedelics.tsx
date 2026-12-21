import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Psychedelics() {
  return (
    <>
      <H2 id="fibromyalgia">Did psilocybin help people with fibromyalgia?</H2>
      <P>
        Five adults took part in a University of Michigan pilot study of
        psilocybin with psychotherapy for{" "}
        <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>.
        A month after the last treatment, the group reported less pain, less
        disruption to daily life and better sleep compared with the start.
        One person felt very much improved, two much improved and two minimally improved.
      </P>
      <P>
        The study’s main question was safety. Four participants reported temporary
        headaches. Researchers also observed temporary increases in blood pressure
        or heart rate. Five people are too few to rule out uncommon harms.
      </P>
      <P>
        Everyone knew they received psilocybin and everyone had therapy. Without
        a comparison group, we cannot separate drug effects from the support
        people received, their expectations or normal fluctuations in symptoms.
        The study cannot tell us how many would still feel better a year later.
      </P>

      <H2 id="headaches">Do psilocybin or LSD prevent headaches?</H2>
      <P>
        A person with migraine might count days lost to headaches. Someone with
        cluster headache can have several attacks in one day. That distinction
        matters when interpreting the numbers below.
      </P>
      <dl className="my-6 space-y-5">
        <div>
          <dt className="font-semibold text-ink">Migraine · 18 participants</dt>
          <dd>Emmanuelle Schindler and colleagues compared two psilocybin
            schedules with an active placebo, a medicine that produces noticeable
            effects. All three groups reported fewer migraine days. At two weeks,
            the difference between groups was statistically uncertain. Some
            participants could tell which treatment they received.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Cluster headache · 14 people in the analysis</dt>
          <dd>In a Yale study, the psilocybin group averaged 3.2 fewer attacks
            per week over three weeks. The placebo group saw almost no change.
            The difference could still be due to chance. In a later study, ten
            returning participants went from 18.4 to 9.8 weekly attacks on
            average. That comparison used their own baseline, with no concurrent
            placebo group to account for natural changes in attack frequency.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">LSD · A retrospective interview study</dt>
          <dd>Researchers at McLean Hospital interviewed 53 people who had
            tried psilocybin or LSD for cluster headache. Seven of eight who
            used LSD for this purpose reported that a cluster period ended.
            Bouts can end on their own. The interviews cannot establish whether
            LSD shortened them or predict a new patient’s chances of relief.</dd>
        </div>
      </dl>
      <P>
        For help distinguishing headache frequency from severity, see{" "}
        <Link className={link} href="/conditions/migraine#headache-days">how to count headache days</Link>.
      </P>

      <H2 id="ketamine">How is ketamine different?</H2>
      <P>
        Psilocybin and LSD are classic psychedelics that act on serotonin
        receptors. Ketamine is a dissociative anesthetic that acts in part
        by blocking NMDA receptors involved in nerve signaling. In the US,
        clinicians sometimes use ketamine off-label for severe pain that
        persists despite other care. Evidence for one drug cannot establish
        that another works.
      </P>
      <P>
        At Leiden University Medical Center in the Netherlands, researchers
        studied 60 people with severe{" "}
        <Link className={link} href="/conditions/crps">complex regional pain syndrome type 1</Link>.
        At the end of week one, average pain scores were 2.7 out of 10 after
        ketamine infusions and 5.5 after placebo. By week 12, the difference
        was no longer statistically significant. Researchers found no improvement
        in physical function. Changes in perception during infusion were more
        common with ketamine (76% versus 18%).
      </P>
      <P>
        A 2025 Cochrane review led by researchers in Australia found low or very
        low certainty evidence about ketamine’s effect on chronic pain. Intravenous
        ketamine may increase side effects. Read about{" "}
        <Link className={link} href="/treatments/ketamine#infusion-vs-home">monitoring during ketamine treatment</Link>.
      </P>

      <H2 id="plasticity">Can psychedelics reset pain pathways?</H2>
      <P>
        Neuroplasticity means the nervous system can change with experience.
        Researchers are exploring whether psychedelics alter how people
        respond to pain or how brain networks communicate. A change on a brain
        scan alone cannot show that someone sleeps better, returns to work
        or needs fewer days off months later.
      </P>
      <P>
        For example, a <a className={link} href="https://clinicaltrials.gov/study/NCT06368492">Maastricht University study</a>{" "}
        in the Netherlands lists perception of experimentally induced pain as
        a primary outcome. That is a different question from how much
        fibromyalgia disrupts daily life. The registry had no posted results
        when checked in December 2026.
      </P>

      <H2 id="safety">What should I know before considering a study?</H2>
      <P>
        Neither psilocybin nor LSD has US FDA approval for chronic pain.
        Psilocybin can trigger panic, paranoia or prolonged disturbances in
        perception. People with a history of psychosis face particular risks.
        Even small amounts can worsen anxiety or sleep. Avoid self-treatment
        and discuss medications and mental health history with a clinician
        before considering research participation.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li>Who monitors blood pressure and helps if the experience becomes frightening?</li>
        <li>Will both groups receive the same psychological support?</li>
        <li>Who provides follow-up if symptoms worsen after I go home?</li>
        <li>Will the study track daily function, sleep and quality of life after the initial effects wear off?</li>
      </ul>
      <P>
        Use our <Link className={link} href="/future-of-pain-medicine/reading-clinical-trials">trial reading guide</Link>{" "}
        to check which outcomes researchers planned to measure and when.
      </P>
    </>
  );
}
