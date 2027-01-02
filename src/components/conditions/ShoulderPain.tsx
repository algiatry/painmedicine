import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";
import { SiteMarker } from "../anatomy/marks";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – a schematic shoulder in front view: the ball (humeral head)
 * sitting in the shallow socket (glenoid), the rotator cuff tendons wrapping
 * the ball, the acromion roofing the joint, and the narrow subacromial space
 * between them. Amber site markers show where the common sources of pain sit.
 */
export function ShoulderFigure() {
  return (
    <Figure
      sources={figureSources.shoulderSites}
      caption="The rotator cuff tendons pass beneath a bony projection called the acromion. Pain can arise in nearby tissues, the joint capsule or the joint itself. Neck problems can also cause shoulder symptoms. The drawing cannot identify the cause of an individual’s pain."
    >
      <svg
        role="img"
        aria-labelledby="shoulder-anat-title shoulder-anat-desc"
        viewBox="0 0 680 320"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="shoulder-anat-title">Where shoulder pain can come from</title>
        <desc id="shoulder-anat-desc">
          A schematic front view of the right shoulder: the humeral head sits
          in the shallow glenoid socket of the shoulder blade, the rotator cuff
          tendons wrap over the ball, and the acromion forms a bony roof above
          them. Amber markers point to the subacromial space, the joint capsule,
          the joint surfaces, and a line from the neck for referred pain.
        </desc>

        {/* shoulder blade + glenoid socket (schematic) */}
        <path
          d="M300 120 C 290 150, 290 200, 305 250 L 350 300 L 390 300 L 372 250 C 362 210, 362 160, 372 125 Z"
          fill={FIG.ground}
          stroke={FIG.faint}
          strokeWidth="2"
        />
        {/* glenoid cartilage rim */}
        <path
          d="M372 128 C 358 160, 358 210, 372 246"
          fill="none"
          stroke={FIG.nerveBright}
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* acromion roof */}
        <path
          d="M300 112 C 330 86, 400 80, 462 98 L 468 112 C 408 100, 340 104, 304 126 Z"
          fill={FIG.soft}
          stroke={FIG.faint}
          strokeWidth="2"
        />
        <text x="412" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill={FIG.textMid}>
          ACROMION (roof)
        </text>

        {/* humerus shaft */}
        <path
          d="M400 232 L 404 310 L 456 310 L 452 232 Z"
          fill={FIG.ground}
          stroke={FIG.faint}
          strokeWidth="2"
        />
        {/* humeral head (ball) */}
        <circle cx="428" cy="186" r="56" fill={FIG.paper} stroke={FIG.faint} strokeWidth="2" />
        <circle cx="428" cy="186" r="56" fill="none" stroke={FIG.nerveBright} strokeWidth="4" strokeDasharray="0 0" strokeOpacity="0.9" />

        {/* rotator cuff tendons wrapping the ball */}
        <path
          d="M376 182 C 384 140, 428 118, 468 134"
          fill="none"
          stroke={FIG.nerve}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M380 168 C 392 150, 420 136, 452 136"
          fill="none"
          stroke={FIG.nerveDark}
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        {/* subacromial bursa (thin cushion under the roof) */}
        <path
          d="M352 128 C 380 108, 430 104, 462 118"
          fill="none"
          stroke={FIG.signalBright}
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />

        {/* joint capsule outline */}
        <path
          d="M368 236 C 330 220, 330 150, 370 128"
          fill="none"
          stroke={FIG.faint}
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* pain sites */}
        <SiteMarker x={408} y={118} size="md" />
        <SiteMarker x={347} y={200} size="md" />
        <SiteMarker x={376} y={246} size="sm" />

        {/* referred-pain line from the neck */}
        <path
          d="M120 60 C 180 70, 250 86, 300 96"
          fill="none"
          stroke={FIG.signal}
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        <circle cx="118" cy="58" r="5" fill={FIG.signal} />

        {/* labels, left column */}
        <text x="24" y="44" fontSize="13" fontWeight="700" fill={FIG.ink}>
          Referred from the neck
        </text>
        <text x="24" y="62" fontSize="12" fill={FIG.textMid}>
          nerve-root or spine pain felt in the shoulder
        </text>

        <text x="24" y="124" fontSize="13" fontWeight="700" fill={FIG.ink}>
          Subacromial space
        </text>
        <text x="24" y="142" fontSize="12" fill={FIG.textMid}>
          rotator cuff tendons and bursa under the roof
        </text>
        <path d="M212 132 L 392 120" fill="none" stroke={FIG.line} strokeWidth="1.5" />

        <text x="24" y="196" fontSize="13" fontWeight="700" fill={FIG.ink}>
          Joint capsule
        </text>
        <text x="24" y="214" fontSize="12" fill={FIG.textMid}>
          thickened and tight in frozen shoulder
        </text>
        <path d="M172 204 L 330 202" fill="none" stroke={FIG.line} strokeWidth="1.5" />

        <text x="24" y="262" fontSize="13" fontWeight="700" fill={FIG.ink}>
          Joint surfaces
        </text>
        <text x="24" y="280" fontSize="12" fill={FIG.textMid}>
          worn cartilage in osteoarthritis
        </text>
        <path d="M156 266 L 364 250" fill="none" stroke={FIG.line} strokeWidth="1.5" />

        {/* right labels */}
        <text x="500" y="150" fontSize="12" fontWeight="700" fill={FIG.nerveDark}>
          Rotator cuff
        </text>
        <text x="500" y="166" fontSize="11.5" fill={FIG.textMid}>
          four tendons that steer the ball
        </text>
        <text x="500" y="206" fontSize="12" fontWeight="700" fill={FIG.textMid}>
          Ball and socket
        </text>
        <text x="500" y="222" fontSize="11.5" fill={FIG.textMid}>
          big range, little bony support
        </text>
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – the trade-off, qualitatively: relief after an injection rises
 * fast and fades; relief from a course of exercise rises slowly and holds.
 * No numbers on purpose; the shapes are the point.
 */
function TradeoffFigure() {
  return (
    <Figure sources={figureSources.shoulder} caption="In the SIX-Shoulder trial, the injection group reported greater improvement at six weeks. The exercise group reported greater improvement at six, nine and twelve months. The curves illustrate the timing of these differences. They do not plot exact scores.">
      <svg
        role="img"
        aria-labelledby="shoulder-trade-title shoulder-trade-desc"
        viewBox="0 0 680 260"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="shoulder-trade-title">Relief over time: injection versus exercise</title>
        <desc id="shoulder-trade-desc">
          A qualitative chart with time on the horizontal axis from the first
          visit to one year and relief on the vertical axis. An amber curve for
          corticosteroid injection rises quickly within weeks and then drifts
          down. A teal curve for exercise therapy rises gradually and stays high
          through one year, crossing above the injection curve after a few
          months.
        </desc>

        {/* axes */}
        <path d="M70 212 L 630 212" stroke={FIG.line} strokeWidth="2" />
        <path d="M70 212 L 70 36" stroke={FIG.line} strokeWidth="2" />
        <text x="70" y="236" textAnchor="middle" fontSize="12" fill={FIG.muted}>first visit</text>
        <text x="206" y="236" textAnchor="middle" fontSize="12" fill={FIG.muted}>6 weeks</text>
        <text x="420" y="236" textAnchor="middle" fontSize="12" fill={FIG.muted}>6 months</text>
        <text x="630" y="236" textAnchor="middle" fontSize="12" fill={FIG.muted}>1 year</text>
        <text x="36" y="40" fontSize="12" fill={FIG.muted} transform="rotate(-90 36 40)" textAnchor="end">
          relief
        </text>

        {/* injection: fast rise, fades */}
        <path
          d="M70 206 C 110 120, 160 78, 206 80 C 300 86, 400 120, 630 150"
          fill="none"
          stroke={FIG.signal}
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* exercise: slow rise, holds */}
        <path
          d="M70 206 C 150 190, 220 150, 300 112 C 380 78, 500 66, 630 64"
          fill="none"
          stroke={FIG.nerve}
          strokeWidth="4"
          strokeLinecap="round"
        />

        <text x="226" y="66" fontSize="13" fontWeight="700" fill={FIG.signalText}>
          Injection – fast, then fades
        </text>
        <text x="420" y="56" fontSize="13" fontWeight="700" fill={FIG.nerveDark}>
          Exercise – slow, then holds
        </text>
        <text x="630" y="196" textAnchor="end" fontSize="11.5" fill={FIG.muted}>
          shapes only, not to scale
        </text>
      </svg>
    </Figure>
  );
}

export default function ShoulderPain() {
  return (
    <div>
      <P>
        Your shoulder moves more freely than any other joint. Muscles and tendons, more than bone, hold
        it in place. Most shoulder pain comes from these soft tissues. It is usually not dangerous, but
        it can take months to settle.
      </P>

      <KeyTakeaways
        items={[
          <>A cortisone shot may <strong>help sooner</strong>. Exercise or good advice may do <strong>as well or better</strong> over a year.</>,
          <>Tears in the rotator cuff are common with age. In one study, <strong>about two-thirds</strong> caused no pain.</>,
          <>Surgery to make more room under the shoulder bone works <strong>no better than placebo surgery</strong>.</>,
          <><strong>Call 911</strong> for shoulder pain with chest pressure, trouble breathing, sweating or nausea.</>,
        ]}
      />

      <H2 id="what-hurts">What can cause shoulder pain?</H2>
      <ShoulderFigure />
      <P>
        <strong>Subacromial pain</strong> is the most common kind. It comes from the tendons and
        cushion under the bone at the top of your shoulder. You may feel it on the outside of your
        upper arm, when you reach up or lie on that side. It is also called impingement, bursitis or
        rotator cuff tendinopathy.
      </P>

      <P>
        <strong>Frozen shoulder</strong> makes the lining of the joint thick and tight. Pain often
        comes first, then stiffness in every direction. It is more common in middle age and in people
        with diabetes.
      </P>

      <P>
        <strong>Osteoarthritis</strong> can cause a deep ache and stiffness. <strong>An unstable
        shoulder</strong> may slip or feel loose, often after it has been dislocated.
      </P>

      <P>
        <strong>Pain from somewhere else</strong> can show up in the shoulder. A nerve in the neck is
        one cause. See our{" "}<Link href="/conditions/neck-pain" className={link}>neck pain guide</Link>. Less often, it is the heart, a
        lung or the gallbladder.
      </P>

      <H2 id="why-it-hurts">Why does my shoulder hurt?</H2>
      <P>
        Tendons can get sore when you do more than they are used to. This can happen with a new sport,
        a lot of overhead work or a fall. Sometimes there is no clear reason.
      </P>

      <P>
        Poor sleep and worry can make pain worse. That is how the{" "}
        <Link href="/understanding-pain/how-pain-works" className={link}>pain system</Link>{" "}works. It does not mean you are imagining it. See
        <Link href="/understanding-pain/pain-and-sleep#tonight" className={link}>what to try when pain wakes you at night</Link>.
      </P>

      <H2 id="injection-vs-rehab">Is a cortisone shot or exercise better?</H2>
      <TradeoffFigure />
      <P>
        A shot may help sooner. Exercise may help more later, but studies disagree.
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>A Dutch trial of 200 people</strong> compared one shot with 12 sessions of exercise. The shot group was doing better at six weeks. The exercise group was doing better at 6, 9 and 12 months. The size of the difference is uncertain.</li>
        <li><strong>A UK trial of 708 people</strong> with rotator cuff pain found that up to six exercise sessions worked no better over a year than one session of good advice. Adding a shot helped a little at eight weeks, but not over the year.</li>
      </ul>

      <P>
        So the choice may depend on how soon you need relief. Talk it over with your clinician. You can
        also{" "}<Link href="/treatments/comparing-your-options" className={link}>compare your options</Link>.
      </P>

      <H2 id="other-treatments">What else can help?</H2>
      <P>
        For most shoulder pain that did not start with an injury, the first steps are the same. Keep
        moving your arm as much as you comfortably can. Cut back on what sets off the pain, but do not
        stop using your shoulder. A pharmacist can help you choose a{" "}
        <Link href="/treatments/medications-for-pain" className={link}>pain medicine</Link>{" "}that is safe for you.
      </P>

      <P>
        <strong>Frozen shoulder</strong> may need a different plan. In a 2020 review, a steroid shot into
        the joint eased pain more than no treatment or physical therapy in the first 12 weeks. You may
        hear that frozen shoulder always goes away by itself. A 2017 review did not support that. Without
        treatment, people improved but not completely.
      </P>

      <P>
        <strong>Surgery</strong> is not often needed. An operation to make more room under the bone,
        called decompression, works no better than placebo surgery for pain or movement. Surgery may
        still be discussed for a large tear after an injury, a shoulder that keeps slipping out, or
        severe arthritis.
      </P>

      <H2 id="imaging">Do I need a scan?</H2>
      <P>
        Usually not at first, if there was no injury or warning sign. A 2026 review advised against early
        scans because they often show changes that are not the cause of the pain.
      </P>

      <P>
        In one Japanese village, researchers scanned 664 people. About 1 in 5 had a full tear in the
        rotator cuff, and about two-thirds of those tears caused no symptoms. Tears were more common with
        age.
      </P>

      <P>
        A scan is useful after an injury, if the cause is unclear, or if surgery is being planned. It also
        helps if you have a fever, weight loss or a history of cancer. An X-ray is often the first test.
      </P>

      <H2 id="red-flags">When does shoulder pain need urgent care?</H2>
      <P>
        <strong>Call 911</strong> for shoulder pain with chest pressure, trouble breathing, sweating or
        nausea. It can be a heart attack.
      </P>

      <P>
        <strong>Get emergency care</strong> after a fall or accident if:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>you cannot move your arm</li>
        <li>your shoulder has changed shape or is badly swollen</li>
        <li>your hand is numb, cold or pale</li>
      </ul>

      <P>
        <strong>Get prompt care</strong> for:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>a hot, red, swollen shoulder with fever, which can be an infection</li>
        <li>new severe pain in both shoulders, especially after age 50</li>
        <li>night pain that keeps getting worse, with weight loss or a history of cancer</li>
        <li>weakness or pins and needles that do not go away</li>
      </ul>

      <H2 id="whats-coming">What are researchers studying?</H2>
      <P>
        Researchers want to predict whose shoulder will get better with time and who needs more help early
        on. Read about{" "}<Link href="/future-of-pain-medicine/precision-pain-medicine" className={link}>precision pain medicine</Link>.
      </P>

      <H2 id="specialist">When should I see someone about it?</H2>
      <P>
        See a clinician if your shoulder is getting stiffer, if pain is getting worse, or if it has not
        started to improve after about two weeks of care at home. A physical therapist or a{" "}
        <Link href="/what-is-pain-medicine" className={link}>pain specialist</Link>{" "}can help if pain still limits you after that. You
        may need a surgeon for a tear after an injury, an unstable shoulder or severe arthritis.
      </P>
    </div>
  );
}
