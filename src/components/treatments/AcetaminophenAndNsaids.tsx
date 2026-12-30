import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export default function AcetaminophenAndNsaids() {
  return (
    <div>
      <H2 id="compare">Ibuprofen, naproxen or acetaminophen?</H2>
      <P>
        Start with the active ingredient on the Drug Facts label. The same
        brand can sell several formulas. These examples refer to single-ingredient
        products for adults in the U.S.
      </P>
      <dl className="my-6 space-y-3">
        {[
          ["Ibuprofen (Advil, Motrin)", "Relieves pain and reduces inflammation. Common uses include menstrual cramps and toothache. It is the shorter-acting of these two NSAIDs."],
          ["Naproxen sodium (Aleve)", "Also reduces pain and inflammation. Its longer action means more time between doses. Taking ibuprofen while waiting for the next dose can increase the risk of bleeding."],
          ["Acetaminophen (Tylenol, paracetamol)", "Relieves pain and fever with little effect on swelling. It may be an option for a headache if you need to avoid NSAIDs. Check cold and flu products for the same ingredient."],
        ].map(([name, description]) => (
          <div key={name} className="rounded-xl border border-line bg-surface p-4">
            <dt className="font-bold text-ink">{name}</dt>
            <dd className="mt-1 text-body">{description}</dd>
          </div>
        ))}
      </dl>
      <H2 id="ibuprofen-vs-naproxen">Ibuprofen vs. naproxen — which lasts longer?</H2>
      <P>
        Naproxen lasts longer. Typical adult over-the-counter labels allow
        8 to 12 hours between doses of naproxen sodium and 4 to 6 hours for
        ibuprofen. A longer interval tells you how often a medicine can be
        taken. It cannot tell you which will relieve more pain.
      </P>
      <P>
        <strong>Do not take ibuprofen and naproxen together.</strong> Both
        are nonsteroidal anti-inflammatory drugs (NSAIDs). If you already
        took one and still hurt, tell a pharmacist the product, strength,
        amount and time before switching or adding anything. Follow your
        own label for timing and daily limits.
      </P>
      <H2 id="sprain">Does swelling mean I need an NSAID?</H2>
      <P>
        For a fresh sprain, strain or bruise, acetaminophen may ease pain
        just as well. A{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/32797734/">Cochrane review</a>{" "}
        found no difference in pain between oral NSAIDs and acetaminophen
        at one to two hours (1,178 participants) or after one to three days
        (1,232 participants). Most participants were young adults.
      </P>
      <P>
        That comparison measured pain relief. The evidence about swelling
        was less certain. Results for a new injury may differ from those for{" "}
        <Link className={link} href="/conditions/arthritis-pain">arthritis</Link>{" "}
        or ongoing back pain.
      </P>
      <Figure
        sources={figureSources.commonAnalgesics}
        caption="Acetaminophen and NSAIDs can both ease pain. The exact way acetaminophen works remains uncertain. NSAIDs such as ibuprofen also reduce inflammation. The diagram simplifies where these drugs act."
      >
        <svg role="img" aria-labelledby="an-title an-desc" viewBox="0 0 700 150" className="mx-auto block h-auto w-full max-w-3xl">
          <title id="an-title">Acetaminophen versus NSAIDs</title>
          <desc id="an-desc">Two panels: acetaminophen acting centrally, NSAIDs acting at injured tissue.</desc>
          <rect x="16" y="16" width="324" height="118" rx="12" fill={FIG.nerveGround} stroke={FIG.nerve} strokeOpacity="0.4" />
          <text x="178" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>Acetaminophen</text>
          <text x="178" y="78" textAnchor="middle" fontSize="12" fill={FIG.textMid}>brain and spinal cord</text>
          <text x="178" y="100" textAnchor="middle" fontSize="12" fill={FIG.textMid}>little anti-inflammatory effect</text>
          <rect x="360" y="16" width="324" height="118" rx="12" fill={FIG.signalGround} stroke={FIG.signal} strokeOpacity="0.4" />
          <text x="522" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>NSAIDs</text>
          <text x="522" y="78" textAnchor="middle" fontSize="12" fill={FIG.textMid}>prostaglandins at the tissue</text>
          <text x="522" y="100" textAnchor="middle" fontSize="12" fill={FIG.textMid}>sprain, joint, dental, menstrual</text>
        </svg>
      </Figure>
      <H2 id="acetaminophen">How can I avoid taking acetaminophen twice?</H2>
      <P>
        Suppose you took Tylenol for a headache and now want a nighttime
        cold medicine. Look under “Active ingredients” on both boxes.
        If both list acetaminophen, skip the second product and ask a
        pharmacist for an alternative. Prescription labels may abbreviate
        acetaminophen as APAP.
      </P>
      <P>
        <strong>If you may have taken too much, get help immediately, even
        if you feel well.</strong> Liver injury can develop before symptoms
        appear. In the U.S., call Poison Control at{" "}
        <a className={link} href="tel:18002221222">1-800-222-1222</a>.
        Elsewhere, contact your local poison center. If someone collapses,
        has trouble breathing or cannot be awakened, call emergency services.
      </P>
      <H2 id="nsaids">Who should ask before taking a pain reliever?</H2>
      <P>
        <strong>Before ibuprofen or naproxen,</strong> check with a clinician
        if you have had an ulcer or stomach bleeding, heart disease, high
        blood pressure or{" "}
        <Link className={link} href="/treatments/pain-medicines-and-kidney-disease">kidney disease</Link>.
        Ask about interactions if you use aspirin, a blood thinner or{" "}
        <Link className={link} href="/treatments/topicals-for-pain">diclofenac gel</Link>.
        If you are pregnant, ask before taking any pain medicine. Avoid
        NSAIDs from 20 weeks of pregnancy onward unless your clinician directs you.
      </P>
      <P>
        <strong>Before acetaminophen,</strong> ask about safe options if you
        have{" "}
        <Link className={link} href="/treatments/pain-medicines-and-liver-disease">liver disease</Link>{" "}
        or drink three or more alcoholic drinks a day. See{" "}
        <Link className={link} href="/treatments/medication-organ-safety">
          how pain medicines affect different organs
        </Link>.
      </P>
      <P>
        Seek emergency help for chest pain, sudden weakness on one side,
        vomiting blood or black, tarry stools. These can signal a heart
        attack, stroke or internal bleeding.
      </P>
      <H2 id="which">How long should I use an over-the-counter pain reliever?</H2>
      <P>
        Use the lowest effective dose for the shortest time. For adults,
        stop and contact a clinician if pain worsens or lasts longer than
        10 days, or sooner if your label says so. If pain keeps returning,
        ask about the cause and other treatments. For example, staying
        active as tolerated can help with{" "}
        <Link className={link} href="/conditions/low-back-pain">low back pain</Link>.
        Bring a list of all your{" "}
        <Link className={link} href="/treatments/medications-for-pain">pain medicines</Link>{" "}
        to the visit.
      </P>
    </div>
  );
}
