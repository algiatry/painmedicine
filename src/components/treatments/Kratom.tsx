import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function LeafForkFigure() {
  return (
    <Figure
      sources={figureSources.kratomProducts}
      caption="Kratom leaves naturally contain trace amounts of 7-OH. Products with added or concentrated 7-OH can expose people to much higher amounts. Both types carry risks."
    >
      <svg
        role="img"
        aria-labelledby="kratom-fork-title kratom-fork-desc"
        viewBox="0 0 740 372"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="kratom-fork-title">
          Kratom leaf products versus concentrated 7-OH products
        </title>
        <desc id="kratom-fork-desc">
          A kratom leaf at the top splits into two paths: traditional leaf
          products with trace 7-OH on the left, and concentrated 7-OH tablets
          on the right, which carry a risk warning.
        </desc>

        {/* the leaf */}
        <g>
          <path
            d="M370 24 C 322 40, 308 84, 370 122 C 432 84, 418 40, 370 24 Z"
            fill={FIG.nerveTint}
            stroke={FIG.nerveDark}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M370 32 V 114 M370 56 L 344 70 M370 56 L 396 70 M370 84 L 350 96 M370 84 L 390 96"
            fill="none"
            stroke={FIG.nerveDark}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text x="370" y="146" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
            Kratom leaf (Mitragyna speciosa)
          </text>
          <text x="370" y="164" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
            7-OH occurs naturally in trace amounts
          </text>
        </g>

        {/* fork arrows */}
        <defs>
          <marker id="kratom-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0 0 L 9 4.5 L 0 9 z" fill={FIG.faint} />
          </marker>
        </defs>
        <path
          d="M330 176 C 270 192, 230 204, 196 218"
          fill="none"
          stroke={FIG.faint}
          strokeWidth="2"
          markerEnd="url(#kratom-arrow)"
        />
        <path
          d="M410 176 C 470 192, 510 204, 544 218"
          fill="none"
          stroke={FIG.faint}
          strokeWidth="2"
          markerEnd="url(#kratom-arrow)"
        />
        <text x="163" y="186" textAnchor="middle" fontSize="12" fill={FIG.muted}>
          dried &amp; ground
        </text>
        <text x="586" y="186" textAnchor="middle" fontSize="12" fill={FIG.muted}>
          extracted or synthesized
        </text>

        {/* left card – traditional leaf products */}
        <g>
          <rect x="30" y="228" width="330" height="118" rx="10" fill={FIG.nerveGround} stroke={FIG.nerve} strokeOpacity="0.45" />
          <text x="195" y="256" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
            Traditional leaf products
          </text>
          <text x="195" y="277" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            powder · tea · capsules
          </text>
          <text x="195" y="297" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            mostly mitragynine among alkaloids
          </text>
          <text x="195" y="323" textAnchor="middle" fontSize="12" fontWeight="600" fill={FIG.nerveDark}>
            product contents can vary
          </text>
        </g>

        {/* right card – concentrated 7-OH */}
        <g>
          <rect x="380" y="228" width="330" height="118" rx="10" fill={FIG.cautionGround} stroke={FIG.cautionEdge} />
          <text x="545" y="256" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
            Concentrated 7-OH products
          </text>
          <text x="545" y="277" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            tablets · gummies · shots
          </text>
          <text x="545" y="297" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            isolated or synthetic 7-OH, far above leaf levels
          </text>
          <text x="545" y="323" textAnchor="middle" fontSize="12" fontWeight="600" fill={FIG.cautionText}>
            risk of dependence and overdose
          </text>
        </g>
      </svg>
    </Figure>
  );
}

export default function Kratom() {
  return (
    <div>
      <P>
        Kratom is a tree from Southeast Asia. People take its leaves as a powder,
        capsule, tea or extract. Some use it for pain. It acts on the same receptors in
        the brain as opioid medicines. We do not know yet whether it is safe or works
        for chronic pain.
      </P>

      <KeyTakeaways
        items={[
          <>Kratom has <strong>not been proven to help chronic pain</strong>. No large trial has tested it.</>,
          <>You can become <strong>dependent</strong> on it. Stopping can cause withdrawal.</>,
          <><strong>Mixing it with opioids, alcohol or sedatives</strong> is especially dangerous.</>,
          <><strong>7-OH products are much stronger</strong> than kratom leaf. Above a set level, they are now illegal under federal law.</>,
        ]}
      />

      <LeafForkFigure />

      <H2 id="what-it-is">What is kratom?</H2>
      <P>
        Kratom is a tree in the coffee family. People in Southeast Asia have chewed its
        leaves or made tea from them for hundreds of years. In the United States, it is
        sold as powder, capsules, drinks and strong extracts. About 1.7 million
        Americans used it in 2021. Many say they take it for pain, anxiety, low mood or
        opioid withdrawal.
      </P>

      <H2 id="how-it-works">How does it work?</H2>
      <P>
        The main active chemical is <strong>mitragynine</strong>. It partly turns on
        opioid receptors, the same ones that morphine acts on. That is why some
        scientists call it an &ldquo;atypical opioid&rdquo;. It may also act on other
        brain chemicals. People often say that small amounts make them alert and larger
        amounts make them sleepy, but studies have not confirmed this.
      </P>

      <P>
        In lab studies, mitragynine seems to slow breathing less than standard opioids
        do. That does not prove that kratom is safe for people. Your body also turns
        some of it into a stronger chemical called <strong>7-OH</strong>.
      </P>

      <H2 id="evidence">Does kratom help with pain?</H2>
      <P>
        <strong>We do not know.</strong> Many users say it helps them. But people who
        feel better are more likely to keep using it and to say so. Surveys cannot show
        how well it works.
      </P>

      <P>
        The best-known trial was small. It included 26 young men who already used kratom
        every day. They held a hand in ice water before and after a kratom drink. On
        average, they lasted about 11 seconds before it and 25 seconds after. A placebo
        drink made no difference.
      </P>

      <P>
        That is a sign that kratom can dull short-term pain. It does not show that it
        helps back pain, arthritis or nerve pain, or that it is safe to use for months.
        No large trial has tested it in people with chronic pain.
      </P>

      <H2 id="risks">What are the risks?</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Common side effects</strong> include nausea, constipation, dizziness and sleepiness.</li>
        <li><strong>Dependence.</strong> If you use it often, stopping can cause muscle aches, poor sleep, a runny nose, irritability and low mood.</li>
        <li><strong>Serious harm is less common.</strong> It includes seizures, liver damage and slowed breathing.</li>
        <li><strong>You may not know what you are taking.</strong> Strength varies between products. Some have contained heavy metals. In 2018, kratom products were linked to a Salmonella outbreak in many states.</li>
      </ul>

      <P>
        Poison centers received 258 reports about kratom in 2015 and 3,434 in 2025.
        Between those years, 233 of the people in these reports died. About 4 in 5
        deaths involved other substances too, most often opioids.{" "}
        <strong>That leaves about 1 in 5 in which no other substance was reported.</strong>{" "}
        These reports do not prove that kratom was the cause.
      </P>

      <P>
        Kratom can also change how your body handles other medicines. Check with a
        pharmacist or doctor before you mix them.
      </P>

      <P>
        <strong>Call 911</strong> if someone cannot be woken, is breathing slowly or
        gasping, has blue lips or has a seizure. Give naloxone if you have it. It may
        help if an opioid or 7-OH is involved. If the person is awake and you are
        worried, call Poison Help at <strong>1-800-222-1222</strong>.
      </P>

      <P>
        If you use kratom every day, do not stop suddenly without talking to a
        clinician. They can help you cut down. Medicines used for opioid addiction have
        helped some people stop, but this has mostly been shown in small case reports.
      </P>

      <P>
        For free, confidential help with kratom, opioids or other drugs, call the SAMHSA
        National Helpline at <strong>1-800-662-HELP (4357)</strong>. It is open 24 hours
        a day.
      </P>

      <H2 id="seven-oh">What is 7-OH?</H2>
      <P>
        7-OH is short for 7-hydroxymitragynine. Kratom leaf has only tiny amounts. It is{" "}
        <strong>much stronger</strong> at opioid receptors than mitragynine. In lab
        studies, it slowed breathing the way opioids do.
      </P>

      <P>
        Companies sell 7-OH as tablets, gummies and drinks, often in gas stations and
        smoke shops. It may be made in a lab. The FDA says that these products are not
        the same as kratom leaf. The label may still say &ldquo;kratom&rdquo;, so check
        for &ldquo;7-OH&rdquo; or &ldquo;7-hydroxymitragynine&rdquo;.
      </P>

      <P>
        On December 9, 2026, the Drug Enforcement Administration (DEA) put these
        products in <strong>Schedule I</strong>, the strictest group of controlled
        drugs. The order covers 7-OH and a related chemical, mitragynine pseudoindoxyl.
        It applies when:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>a product has more than 1 milligram of them per gram, or per milliliter of liquid, or</li>
        <li>there is less than 100 times as much mitragynine as 7-OH.</li>
      </ul>

      <P>
        The order lasts until December 9, 2028, unless the DEA changes it. Two lab-made
        relatives, MGM-15 and MGM-16, are in Schedule I in any amount.
      </P>

      <H2 id="legal-status">Is kratom legal?</H2>
      <P>
        <strong>Federal law:</strong> Kratom leaf with only its natural trace of 7-OH is
        not a controlled drug. But the FDA has not approved it for any use. The FDA also
        says that it cannot legally be sold as a medicine or a dietary supplement, or
        added to food.
      </P>

      <P>
        <strong>State law:</strong> In December 2026, the DEA counted 11 states that ban
        7-OH: Alabama, Arkansas, Connecticut, Indiana, Kansas, Louisiana, Massachusetts,
        North Dakota, Tennessee, Vermont and Wisconsin. Some of these laws also ban
        kratom leaf. About 19 states have rules for how kratom is made, labeled and
        sold. Laws change often, and some cities have their own. Check before you buy or
        travel.
      </P>

      <H2 id="talk">What should I tell my doctor?</H2>
      <P>
        Say that you use kratom, or are thinking about it. Tell them what product you
        take, how often and why. Bring the package if you can. This matters most before
        surgery, before a new prescription, and if you are pregnant or have liver
        disease.
      </P>

      <P>
        You are not asking for permission. Your doctor needs to know so that they can
        check for drug interactions, plan anesthesia and help with withdrawal. They can
        also go over{" "}
        <Link href="/treatments/comparing-your-options" className={link}>other ways to treat your pain</Link>.
        Researchers are testing new pain medicines too. See the{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>pain treatment pipeline</Link>.
      </P>
    </div>
  );
}
