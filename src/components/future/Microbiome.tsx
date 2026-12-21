import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Microbiome() {
  return (
    <>
      <H2 id="gut-brain">How could the gut influence pain?</H2>
      <P>
        The gut microbiome is the community of microbes in your digestive tract.
        The gut and brain exchange signals through nerves, the immune system
        and substances that microbes help produce. Researchers call this
        two-way communication the gut–brain axis. One question is whether
        inflammation along these pathways makes nerves more sensitive to pain.
      </P>
      <P>
        At McGill University in Canada, researchers compared 42 women with{" "}
        <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>{" "}
        with 42 healthy women. They found differences in gut bacteria involved
        in processing bile acids, which help digest fats. Blood levels of one
        bile acid tracked with pain and fatigue. The study could not tell
        whether those differences came before the symptoms or whether changing
        them would bring relief.
      </P>

      <H2 id="migraine">Can probiotics prevent migraine attacks?</H2>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/42980681/">2026 review</a>{" "}
        included seven placebo-controlled trials with 612 participants. Five
        trials enrolled adults and two enrolled children. The reviewers
        estimated about <strong>two fewer attacks per month</strong> with
        probiotics than with placebo. The 95% confidence interval ranged from
        about half an attack to 3.6 fewer attacks per month.
      </P>
      <P>
        The reviewers rated the evidence very uncertain. Studies differed,
        and the estimates for pain severity and migraine-related disability
        included the possibility of no benefit. A particular product may
        perform differently from the pooled average.
      </P>
      <P>
        An attack can span several days. A Dutch trial tracked migraine days
        and found no clear difference from placebo over 12 weeks. In the last
        month, the median was five days with probiotics and four with placebo.
        If you keep a <Link className={link} href="/conditions/migraine#headache-days">headache diary</Link>,
        record the days you had symptoms and the activities you missed.
      </P>

      <H2 id="fibromyalgia">Do probiotics or prebiotics help fibromyalgia?</H2>
      <P>
        Probiotics contain live microorganisms. Prebiotics are substances
        that feed certain microbes already in the gut. A <strong>synbiotic</strong>{" "}
        combines the two. They are different interventions, and evidence
        for one product may tell us little about another.
      </P>
      <P>
        In Türkiye, 53 women took part in an eight-week trial comparing a
        probiotic, a prebiotic and placebo. The probiotic group reported
        less pain than the placebo group at the end. The researchers also
        reported better sleep in the prebiotic group compared with its own
        starting point. That comparison alone cannot establish an advantage
        over placebo.
      </P>
      <P>
        In Granada, Spain, researchers studied a different probiotic in
        people with fibromyalgia and digestive symptoms. After{" "}
        <a className={link} href="https://clinicaltrials.gov/study/NCT04256785?tab=results">12 weeks</a>,
        both groups reported less abdominal pain, bloating and gas on a combined
        scale. The <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/34681287/">published study</a>{" "}
        found no clear advantage over placebo for that score, fibromyalgia
        severity, sleep or quality of life.
      </P>
      <P>
        A separate <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/40280127/">exploratory study</a>{" "}
        reported less pain and better quality of life in women with fibromyalgia
        after fecal microbiota transplantation. Participants knew they received
        the treatment. Without a placebo comparison, it is hard to separate
        treatment effects from expectations or natural changes in symptoms.
        This approach remains experimental for fibromyalgia.
      </P>

      <H2 id="diet">Did a change in diet improve daily life?</H2>
      <P>
        A Portuguese study compared general healthy eating advice with a
        diet that changed several foods at once. For the first month it also
        limited FODMAPs, fermentable carbohydrates that can trigger digestive
        symptoms in some people. A dietitian guided both groups.
      </P>
      <P>
        Of 61 people who entered the study, 46 women with fibromyalgia
        completed three months. Average pain fell by 2.3 points on a 0–10
        scale with the combined diet and by 0.04 with general advice.
        Quality of life on the study’s 0–100 health survey improved by
        10.2 and 3.6 points, respectively.
      </P>
      <P>
        Two blood markers of inflammation showed no clear change. The small
        sample, dropouts and multiple diet changes make it hard to identify
        what helped. The study cannot establish that gut microbes caused
        the improvement or that everyone should avoid the same foods.
        Ask a dietitian how to keep meals balanced before cutting out food groups.
      </P>

      <H2 id="nerve-pain">What about nerve pain?</H2>
      <P>
        A study from Beijing reported less pain sensitivity after probiotic
        treatment in rats with diabetic nerve pain. Animal studies can help
        researchers investigate immune signals, but they cannot tell us
        whether a person with <Link className={link} href="/conditions/diabetic-neuropathy">diabetic neuropathy</Link>{" "}
        will sleep better or walk more comfortably. Keep up with foot checks
        and medical care while research continues.
      </P>

      <H2 id="testing">Is a home microbiome test worth buying for pain?</H2>
      <P>
        An <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/39647502/">international expert panel</a>{" "}
        found little evidence that commercial microbiome tests improve care.
        A list of microbes in a stool sample cannot reliably identify the cause
        of chronic pain or tell you which supplement will help.
      </P>
      <P>
        Probiotics can pose a higher risk of harm in people with serious
        illness or weakened immune systems. Check with your clinician before
        using one if this applies to you. When weighing a product claim, ask
        three questions.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-5">
        <li>Did researchers test this specific product in people with my condition?</li>
        <li>Did it improve pain, sleep or daily activity more than placebo?</li>
        <li>How long did the benefit last, and what side effects led people to stop?</li>
      </ul>
      <P>
        Choose a <Link className={link} href="/understanding-pain/measuring-pain">measure you can track</Link>,
        such as nights interrupted by pain. Agree with your care team when
        to review whether any change is worth the cost.
      </P>
    </>
  );
}
