import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function PainManagementWithoutOpioids() {
  return (
    <div>
      <H2 id="choices">Which options fit my kind of pain?</H2>
      <P>
        Start with one thing pain makes difficult, such as climbing stairs
        or sleeping through the night. The cause of the pain helps narrow
        the options. Your goal helps you and your clinician judge whether
        an option is worth continuing.
      </P>
      <P>
        <strong>Knee osteoarthritis.</strong> If stairs are difficult, a
        physical therapist can tailor strengthening exercises to your ability.
        When medication is needed, a clinician may suggest an anti-inflammatory
        gel such as diclofenac. Ask how a{" "}
        <Link className={link} href="/treatments/topicals-for-pain">topical treatment</Link>{" "}
        fits with any medicines you already take. If you are considering a pill,
        compare{" "}
        <Link className={link} href="/treatments/acetaminophen-and-nsaids">
          ibuprofen, naproxen and acetaminophen
        </Link> before adding it.
      </P>
      <P>
        <strong>Persistent low back pain.</strong> An exercise program can
        start with movements you can manage. If fear of a flare keeps you
        from moving, a clinician may suggest combining exercise with a{" "}
        <Link className={link} href="/treatments/cbt-and-mindfulness-for-pain">
          cognitive behavioral approach
        </Link>. One aim is to help you return to activities you have been avoiding.
      </P>
      <P>
        <strong>Painful diabetic neuropathy.</strong> For burning feet that
        interrupt sleep, a clinician may discuss medicines such as duloxetine
        or gabapentin. The diagnosis matters. For example, UK guidance from
        NICE advises against gabapentin for{" "}
        <Link className={link} href="/conditions/sciatica">sciatica</Link>,
        even though that pain can also feel like burning or electric shocks.
      </P>

      <P>
        <Link className={link} href="/treatments/antidepressants-and-anticonvulsants">
          Compare gabapentin, pregabalin and duloxetine for nerve pain
        </Link>.
      </P>

      <H2 id="evidence">How did nonopioid medicines compare in a trial?</H2>
      <P>
        The <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/29509867/">SPACE trial</a>{" "}
        randomly assigned 240 patients in US Veterans Affairs clinics to
        two medication plans for chronic back pain or hip or knee osteoarthritis.
        Clinicians could adjust medicines in both groups over a year.
      </P>
      <P>
        Researchers asked how much pain interfered with activities on a
        scale from 0 to 10, where lower scores meant less interference.
        At 12 months, the averages were <strong>3.3 with the nonopioid
        plan and 3.4 with the opioid plan</strong>. The difference in
        function was small and statistically inconclusive. People in the
        opioid group reported more medication-related symptoms.
      </P>
      <P>
        The study compared ways to start medication treatment for these
        conditions. It cannot tell someone already taking opioids long term
        whether to taper. Cancer pain, sickle cell disease and end-of-life
        care also require separate treatment decisions.
      </P>

      <H2 id="safety">What risks should I check?</H2>
      <P>
        Anti-inflammatory pills such as ibuprofen can cause stomach bleeding
        or kidney problems. Ask a pharmacist to review your prescriptions,
        over-the-counter products and supplements together. Check for duplicate
        ingredients and discuss any{" "}
        <Link className={link} href="/treatments/medication-organ-safety">kidney or liver concerns</Link>.
      </P>
      <P>
        Gabapentin can cause dizziness and sleepiness. Combining it with an
        opioid or other sedating medicine can increase the risk of dangerous
        breathing problems. Call emergency services for slow or difficult
        breathing or if someone cannot be awakened.
      </P>

      <H2 id="current">What if I already take an opioid?</H2>
      <P>
        <strong>Do not stop suddenly or change your dose on your own.</strong>{" "}
        Ask your prescriber how other options could fit into your current
        care. If you decide together to reduce a dose, discuss a gradual,
        individualized <Link className={link} href="/treatments/tapering-opioids">taper</Link>{" "}
        and how to get help with withdrawal symptoms.
      </P>
      <P>
        For confidential substance use treatment referrals in the US, the
        SAMHSA National Helpline is available around the clock at{" "}
        <a className={link} href="tel:+18006624357">1-800-662-4357</a>.
      </P>

      <H2 id="progress">How will I know whether treatment is helping?</H2>
      <P>
        Agree on a review date and write down what you can do now. For
        example, “I can climb six steps before I need a break.” At follow-up,
        compare the same task and describe any side effects or extra rest
        you needed afterward. Use a{" "}
        <Link className={link} href="/pain-diary">weekly pain diary</Link>{" "}
        to capture changes that a single pain score might miss.
      </P>
    </div>
  );
}
