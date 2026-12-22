import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Mitochondria() {
  return (
    <>
      <H2 id="energy">How could mitochondria affect pain?</H2>
      <P>
        Mitochondria are structures inside cells that help turn nutrients into
        ATP, a form of energy cells can use. Nerves need ATP to reset after
        sending signals. Muscles use it to contract and relax. Coenzyme Q10
        (CoQ10) helps move electrons through the chain of reactions that
        makes this possible.
      </P>
      <P>
        Researchers are studying whether problems with energy production
        or a buildup of reactive molecules make nerves more sensitive.
        Pain and fatigue alone cannot tell you whether your mitochondria
        are struggling or whether you need more CoQ10.
      </P>

      <H2 id="markers">What did blood tests show in fibromyalgia?</H2>
      <P>
        An <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/39632893/">Italian study</a>{" "}
        compared blood cells from 50 people with{" "}
        <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>{" "}
        and 20 healthy volunteers. At rest, the cells used oxygen at similar
        rates. Yet the median score on a broader measure of mitochondrial
        function was about 22% lower in the fibromyalgia group.
      </P>
      <P>
        That figure describes a research score in blood cells. It does
        not mean participants had 22% less energy for daily tasks. People
        with lower scores tended to report more widespread pain, but the
        study could not tell which came first.
      </P>

      <H2 id="fatigue">Did CoQ10 help fibromyalgia pain and fatigue?</H2>
      <P>
        In a <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/23458405/">40-day trial</a>,
        people taking CoQ10 reported greater improvements in pain, fatigue
        and morning tiredness than those taking placebo. Scores on a
        questionnaire about how fibromyalgia affected daily life also improved.
      </P>
      <P>
        Only 20 people took part. That leaves considerable uncertainty
        about how many people would notice a difference and whether they
        could sustain activities such as working a full shift months later.
      </P>

      <H2 id="migraine">How many people had fewer migraine attacks?</H2>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/15728298/">Swiss trial</a>{" "}
        with 42 participants asked how many cut their attack frequency by
        at least half. By the third month, about <strong>48% with CoQ10
        and 14% with placebo</strong> reached that goal. For someone
        starting with six attacks a month, that would mean three or fewer.
      </P>
      <P>
        A review of six studies involving 371 adults also found fewer
        attacks and shorter headaches on average. Pain intensity showed
        no clear improvement. A{" "}
        <Link className={link} href="/conditions/migraine#headache-days">headache diary</Link>{" "}
        can help you separate how often attacks start, how many days they
        last and how much they hurt.
      </P>

      <H2 id="neuropathy">Can CoQ10 ease diabetic nerve pain?</H2>
      <P>
        Two studies of <Link className={link} href="/conditions/diabetic-neuropathy">diabetic neuropathy</Link>{" "}
        asked different questions.
      </P>
      <P>
        <strong>Adding CoQ10 to pregabalin.</strong> In an{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/36273066/">eight-week trial</a>{" "}
        of 112 people, both groups took pregabalin. Pain relief was similar
        at two weeks. At four and eight weeks, people taking extra CoQ10
        reported greater pain relief than those taking extra placebo.
        By week eight, pain also interfered less with sleep. The trial
        cannot tell us whether CoQ10 could replace pregabalin.
      </P>
      <P>
        <strong>Blood markers and symptoms.</strong> In a separate{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/26255546/">12-week trial</a>,
        CoQ10 improved some blood markers of inflammation and antioxidant
        activity. Researchers found no clear advantage over placebo for
        nerve symptoms or electrical tests of muscle activity.
      </P>

      <H2 id="safety">What should I check before trying CoQ10?</H2>
      <P>
        Ask a pharmacist or clinician to check for interactions, especially
        if you take warfarin or insulin or receive cancer treatment. CoQ10
        can cause digestive upset or trouble sleeping. Keep taking prescribed
        medicines as directed.
      </P>
      <P>
        If you and your clinician decide to try it, pick one goal and a
        date to review it. For example, count how many nights each week
        burning feet wake you up. Alongside your{" "}
        <Link className={link} href="/understanding-pain/measuring-pain">pain score</Link>,
        record whether you feel rested enough for your usual morning activities.
        That gives you a way to weigh any improvement against cost and side effects.
      </P>
    </>
  );
}
