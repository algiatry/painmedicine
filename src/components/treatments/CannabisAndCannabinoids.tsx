import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function BalanceFigure() {
  const rows = [
    { label: "Less pain", extra: 10, color: FIG.nerve },
    { label: "Better sleep", extra: 6, color: FIG.nerve },
    { label: "Easier daily activities", extra: 4, color: FIG.nerve },
    { label: "Drowsiness", extra: 5, color: FIG.violet },
    { label: "Nausea", extra: 5, color: FIG.violet },
  ];
  return (
    <Figure sources={figureSources.cannabinoids} caption="Estimated extra people per 100 compared with placebo in a 2021 BMJ review. Each dot represents one additional person. Each row measures a separate outcome, and one person can appear in several rows.">
      <svg role="img" aria-labelledby="can-title can-desc" viewBox="0 0 400 302"
        className="mx-auto block h-auto w-full max-w-lg">
        <title id="can-title">Benefits and side effects of non-inhaled cannabinoids for chronic pain</title>
        <desc id="can-desc">
          For every 100 people treated compared with placebo, about 10 more
          experienced noticeable pain relief, 6 more slept better and 4 more
          improved physical function. Five more experienced drowsiness and
          5 more had nausea.
        </desc>
        <text x="12" y="24" fill={FIG.ink} fontSize="19" fontWeight="700">Extra people per 100 vs placebo</text>
        {rows.map(({ label, extra, color }, index) => (
          <g key={label} transform={`translate(12 ${55 + index * 52})`}>
            <text fill={FIG.ink} fontSize="18">{label}</text>
            <text x="374" textAnchor="end" fill={FIG.ink} fontWeight="700" fontSize="19">{extra} more</text>
            {Array.from({ length: extra }, (_, i) => (
              <circle key={i} cx={7 + i * 23} cy="17" r="7" fill={color} />
            ))}
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export default function CannabisAndCannabinoids() {
  return (
    <div>
      <KeyTakeaways items={[
        <>Some <strong>THC-containing medicines</strong> produce a small average reduction in pain over weeks to months.</>,
        <><strong>CBD alone</strong> failed to beat placebo in trials of fibromyalgia and knee arthritis.</>,
        <><strong>Dizziness and drowsiness</strong> can make walking or driving less safe even if pain improves.</>,
      ]} />

      <H2 id="what-it-is">What is the difference between THC and CBD?</H2>
      <P>
        THC (tetrahydrocannabinol) is the main compound in cannabis that
        produces a high. CBD (cannabidiol) does not produce the same high,
        but it can still cause side effects and interact with medicines.
        Both belong to a family of compounds called cannabinoids.
      </P>
      <P>
        Most trials studied specific medicines taken by mouth or sprayed
        inside the cheek. Results for a standardized spray cannot tell you
        how well a dispensary gummy, a skin cream or inhaled cannabis will
        work. Products can differ in strength, ingredients and how much
        reaches the bloodstream.
      </P>

      <H2 id="evidence">What the trials found</H2>
      <P>
        In an <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/41429020/">updated review of 25 trials</a>,
        most participants had <Link className={link} href="/conditions/neuropathic-pain">nerve pain</Link>.
        Across studies lasting one to six months, mouth sprays with similar
        amounts of THC and CBD reduced pain by about 0.54 points more than
        placebo on a 0–10 scale. The average difference for oral THC-like
        medicines was 0.78 points. These were separate placebo comparisons,
        so the numbers cannot establish which product works better.
      </P>
      <P>
        What if your goal is to cut pain in half? A{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/41548880/">2026 Cochrane review</a>{" "}
        of 21 nerve pain studies with 2,187 participants found no clear
        evidence that THC-dominant, balanced or CBD-dominant products increased
        the chance of that much relief. A small change in the group average
        can coexist with uncertainty about major relief for individuals.
      </P>

      <H2 id="cbd">Does CBD help arthritis or fibromyalgia?</H2>
      <dl className="my-6 space-y-5">
        <div>
          <dt className="font-semibold text-ink">Fibromyalgia · Denmark</dt>
          <dd>At the Parker Institute, researchers randomized 200 people to
            CBD tablets or placebo. At 24 weeks, average pain fell 0.4 points
            with CBD and 1.1 with placebo on a 0–10 scale. The difference
            favored placebo. See <Link className={link} href="/conditions/fibromyalgia">fibromyalgia care options</Link>.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Knee osteoarthritis · Austria</dt>
          <dd>In Vienna, 86 people continued acetaminophen and added oral CBD
            or placebo. After eight weeks, pain fell 2.5 points with CBD and
            2.4 with placebo on a 0–10 scale. More people on CBD had rises in
            liver enzymes. Compare <Link className={link} href="/conditions/knee-and-hip-osteoarthritis">other knee treatments</Link>.</dd>
        </div>
        <div>
          <dt className="font-semibold text-ink">Hand osteoarthritis or psoriatic arthritis · Denmark</dt>
          <dd>In a 12-week trial at Aalborg University Hospital, 136 people
            were randomized and 129 contributed to the main analysis.
            CBD showed no clear advantage for pain or sleep quality.</dd>
        </div>
      </dl>

      <H2 id="balance">How often do people notice a difference?</H2>
      <P>
        A McMaster University team reviewed 32 trials involving 5,174 adults.
        The researchers estimated that about 10 more people in every 100
        would notice pain relief with non-inhaled cannabinoids than with
        placebo. They defined noticeable relief as at least a one-point drop
        on a 0–10 scale. The 95% confidence interval ranged from 5 to 15
        extra people per 100.
      </P>
      <BalanceFigure />
      <P>
        The review found smaller gains in sleep and physical function.
        Emotional and social functioning showed no clear improvement.
        Dizziness was especially common in longer trials. In studies lasting
        at least three months, about 28 more people per 100 reported dizziness
        than with placebo. Follow-up ended by five and a half months, leaving
        the long-term balance uncertain.
      </P>

      <H2 id="risks">Risks beyond the trials</H2>
      <P>
        The NIH&rsquo;s complementary-health center lists safety concerns that
        short trials do not capture well. Cannabis use has been linked to a
        higher risk of motor vehicle crashes and, in older adults, of injury;
        it can cause dizziness on standing, which raises the risk of falls.
        Some people develop cannabis use disorder, with craving, withdrawal,
        and loss of control over use. Frequent use has been linked to a higher
        risk of psychosis in people who are predisposed to it. Smoking
        cannabis during pregnancy has been linked to lower birth weight.
      </P>
      <P>
        CBD is often assumed to be harmless because it does not cause a high.
        The same NIH summary notes that CBD has been associated with liver
        injury and with interactions with other medicines. Anyone taking
        prescription drugs should mention CBD to a pharmacist or clinician.
      </P>
      <P>
        If cannabis use is becoming hard to control, confidential help is
        available from the SAMHSA National Helpline at{" "}
        <strong>1-800-662-HELP (4357)</strong>.
      </P>

      <P>
        Before combining cannabis with sleep medicines, sedatives or alcohol,
        ask a pharmacist about increased drowsiness. Do not drive while impaired.
        The American College of Physicians advises against cannabis for chronic
        noncancer pain during pregnancy, while trying to conceive or while
        breastfeeding. It also warns that risks likely outweigh benefits for
        young people, people prone to falls and those with serious mental
        illness or a history of substance use disorder.
      </P>

      <H2 id="regulation">Is medical cannabis approved for pain?</H2>
      <P>
        In the United States, the FDA has approved a purified CBD medicine
        for certain seizure disorders and synthetic cannabinoid medicines for
        other indications. None has FDA approval for chronic pain. A state
        medical cannabis program may allow access under local law. That
        does not establish that a particular product has passed FDA review.
      </P>

      <P>
        In Canada, patients with authorization from a healthcare provider
        can register with a federally licensed seller for medical access.
        Check the rules where you live and ask what evidence supports the
        specific product for your condition.
      </P>

      <H2 id="guidance">Why do recommendations differ?</H2>
      <P>
        A BMJ guideline panel gave a weak recommendation for a trial of a
        non-inhaled product alongside usual care when that care falls short.
        The panel judged the trade-off close. In England, NICE advises against
        offering THC, THC with CBD, nabilone or dronabinol for chronic pain
        in adults. It limits CBD for this purpose to clinical trials.
        The American College of Physicians advises against inhaled cannabis
        for chronic noncancer pain.
      </P>
      <P>
        When <Link className={link} href="/treatments/comparing-your-options">comparing options</Link>,
        ask which product researchers tested for your condition. Choose one
        goal, such as walking to the shops or sleeping through the night.
        Agree with your clinician when to review progress and what side
        effects would be a reason to stop. Include alertness the next morning
        when judging whether sleep improved.
      </P>

      <H2 id="whats-coming">What about CBG and CBN?</H2>
      <P>
        Cannabigerol (CBG) and cannabinol (CBN) are less studied cannabinoids.
        A Brazilian case report described relief in one patient with facial
        nerve pain who received CBD and CBG together alongside other care.
        The report cannot isolate the effect of CBG. A study of CBN for
        inflammatory joint pain used rats. Neither study tells us how often
        people with chronic pain would benefit or what risks emerge over time.
      </P>
    </div>
  );
}
