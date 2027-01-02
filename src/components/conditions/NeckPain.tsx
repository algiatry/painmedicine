import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export function PatternFigure() {
  const rows = [
    {
      y: 54,
      title: "Local neck pain",
      detail: "ache · stiffness · movement-sensitive",
      color: FIG.nerve,
    },
    {
      y: 126,
      title: "Nerve-root pain",
      detail: "electric arm pain · tingling · focal weakness",
      color: FIG.signal,
    },
    {
      y: 198,
      title: "Spinal cord pattern",
      detail: "clumsy hands · gait change · several limbs",
      color: FIG.caution,
    },
  ];

  return (
    <Figure sources={figureSources.neckPatterns}
      caption="The location is only the start. Clinicians separate local neck pain from a nerve-root pattern in one arm and the rarer spinal-cord pattern affecting coordination, walking, or several limbs.">
      <svg
        role="img"
        aria-labelledby="neck-pattern-title neck-pattern-desc"
        viewBox="0 0 680 290"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="neck-pattern-title">Three clinical patterns of neck pain</title>
        <desc id="neck-pattern-desc">
          Three rows distinguish local mechanical neck pain, nerve-root pain
          traveling into one arm, and warning signs of spinal cord involvement.
        </desc>
        {rows.map((row) => (
          <g key={row.title}>
            <rect
              x="38"
              y={row.y}
              width="604"
              height="54"
              rx="12"
              fill={FIG.ground}
              stroke={FIG.line}
            />
            <circle cx="70" cy={row.y + 27} r="9" fill={row.color} />
            <text x="98" y={row.y + 23} fontSize="16" fontWeight="700" fill={FIG.ink}>
              {row.title}
            </text>
            <text x="98" y={row.y + 42} fontSize="13" fill={FIG.textMid}>
              {row.detail}
            </text>
          </g>
        ))}
        <text x="38" y="30" fontSize="13" fontWeight="700" fill={FIG.textMid}>
          COMMON
        </text>
        <text x="642" y="270" textAnchor="end" fontSize="13" fontWeight="700" fill={FIG.cautionText}>
          NEEDS PROMPT ASSESSMENT
        </text>
      </svg>
    </Figure>
  );
}

export default function NeckPain() {
  return (
    <div>
      <P>
        Most neck pain comes from the muscles, joints and discs of the neck. It is usually not
        dangerous, and it often gets better within weeks. Where you feel it and what comes with
        it help show whether a nerve or the spinal cord is involved.
      </P>

      <KeyTakeaways
        items={[
          <>Pain that stays in the neck is <strong>common and rarely serious</strong>.</>,
          <>Pain, tingling or weakness <strong>down one arm</strong> can mean an irritated nerve.</>,
          <><strong>Clumsy hands or trouble walking</strong> can mean pressure on the spinal cord. Get checked promptly.</>,
          <><strong>Exercise and staying active</strong> have the best support for neck pain that lasts.</>,
        ]}
      />

      <H2 id="patterns">What kind of neck pain do I have?</H2>
      <PatternFigure />
      <P>
        <strong>Pain in the neck itself</strong> is the most common kind. Your neck may ache or
        feel stiff, and moving may change the pain. It can spread to the shoulder blade or the
        back of the head. Doctors often cannot point to one cause. The pain is still real.
      </P>

      <P>
        <strong>Nerve pain in the arm</strong> is called cervical radiculopathy. A disc or a
        narrowed space irritates a nerve in the neck. You may feel burning or electric pain,
        tingling, numbness or weakness in one arm. It is often worse than the neck pain.
      </P>

      <P>
        <strong>Pressure on the spinal cord</strong> is called myelopathy. It is less common and
        more serious. Your hands may feel clumsy, buttons may be hard to do, or walking may feel
        unsteady. Get checked promptly.
      </P>

      <H2 id="posture">Is my posture or phone to blame?</H2>
      <P>
        Probably not by itself. One study measured how far people bent their necks while texting,
        then followed 396 of them for a year. Bending farther did not raise the chance of neck
        pain. <strong>Poor sleep and too little activity did.</strong>
      </P>

      <P>
        Any position can ache if you hold it long enough. Change position often and take breaks to
        move. You do not need perfect posture.
      </P>

      <P>
        When pain lasts, poor sleep, stress and fear of moving can make it worse. That does not
        mean the pain is in your head. Learn about the{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>types of pain</Link>.
      </P>

      <H2 id="imaging">Do I need an X-ray or MRI?</H2>
      <P>
        Often not. Discs and joints change with age, and many people with worn discs have no pain.
        A scan can show a change that is not the cause.
      </P>

      <P>
        A scan helps when the result could change your care, such as after a serious injury, or if
        an infection, cancer or pressure on the spinal cord is possible. For new or worsening nerve
        pain in the arm, MRI is usually the most useful scan because it shows the nerves.
      </P>

      <H2 id="red-flags">When does neck pain need urgent care?</H2>
      <P>
        <strong>Call 911</strong> for neck pain after a serious injury, or with any of these:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>sudden weakness or numbness on one side</li>
        <li>a drooping face or trouble speaking</li>
        <li>sudden severe trouble with balance</li>
        <li>passing out</li>
        <li>a sudden, severe headache that is new for you</li>
      </ul>

      <P>
        These can be signs of a stroke or a torn artery.
      </P>

      <P>
        <strong>Go to an emergency department</strong> for new loss of bladder or bowel control.
        It can mean pressure on the spinal cord.
      </P>

      <P>
        <strong>Get prompt care</strong> for new clumsy hands, trouble walking, or weakness in more
        than one limb. Also get checked soon if you have neck pain with a fever, a weak immune
        system, a history of cancer, weight loss you cannot explain, or night pain that keeps
        getting worse. These signs do not prove that something is wrong, but a clinician should
        look into them.
      </P>

      <H2 id="treatment">What helps neck pain?</H2>
      <P>
        <strong>Staying active and exercise</strong> are the main treatments. A Cochrane review found
        that strengthening and stretching the neck, shoulders and upper back can ease long-lasting
        neck pain. It found no good studies of exercise for new neck pain. Hands-on therapy may also
        help.
      </P>

      <P>
        <strong>Medicines</strong> may ease pain for a short time. Anti-inflammatories and muscle
        relaxants can help new neck pain. Which one is safe depends on your health, so check with a
        pharmacist or clinician.
      </P>

      <P>
        <strong>Support for sleep, stress and worry</strong> can help if pain has taken over your days.
        See{" "}<Link href="/treatments/physical-and-behavioral-therapies" className={link}>physical and behavioral therapies</Link>.
      </P>

      <P>
        <strong>Nerve pain in the arm often improves.</strong> In studies of people with a slipped disc
        in the neck, most got much better within four to six months. An injection may bring
        short-term relief for some. Surgery may be considered if arm pain stays severe, weakness is
        getting worse, or the spinal cord is under pressure. For arm pain, surgery may help more at
        first, but studies disagree about whether the benefit lasts.
      </P>

      <H2 id="whats-coming">What are researchers studying?</H2>
      <P>
        Researchers are testing ways to match treatment to each type of neck pain. They are also
        studying{" "}<Link href="/future-of-pain-medicine/neuromodulation" className={link}>nerve stimulation</Link>{" "}and
        <Link href="/future-of-pain-medicine/pipeline" className={link}>new medicines</Link>.
      </P>

      <H2 id="specialist">When should I see a specialist?</H2>
      <P>
        See a clinician soon for arm weakness, numbness that does not go away, or severe arm pain.
        Ask about a{" "}<Link href="/what-is-pain-medicine" className={link}>pain specialist</Link>{" "}
        if neck pain still limits you after you have tried exercise and other first steps. They can
        check the cause again and help you plan what to try next.
      </P>
    </div>
  );
}
