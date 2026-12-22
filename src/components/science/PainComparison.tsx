import Link from "next/link";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";
const columns = ["Nerve Pain (Neuropathic)", "Muscle Pain (Myalgia)", "Joint Pain (Arthralgia)"];
const rows = [
  ["How it typically feels", "Burning, tingling or electric jolts", "Dull ache, tightness or cramps", "Deep ache or pain with movement"],
  ["Where you feel it", "Along a nerve or in both feet or hands", "In a tender area of muscle", "In or around a joint, such as a knee"],
  ["Common triggers", "Light touch or certain positions", "Using or stretching a sore muscle", "Bearing weight, bending or moving after rest"],
  ["Swelling and stiffness", "Numbness may stand out more than swelling", "Tightness, sometimes bruising or swelling after a strain", "Stiffness after rest, sometimes swelling or warmth"],
  ["Typical causes", "Diabetic neuropathy, shingles or nerve compression", "Overuse, a strain or unfamiliar exercise", "Osteoarthritis, inflammatory arthritis, gout or injury"],
];

function Comparison() {
  return (
    <>
      <table className="my-5 hidden w-full table-fixed text-left text-sm leading-relaxed sm:table print:table">
        <caption className="sr-only">Typical symptoms, triggers and causes by pain source</caption>
        <thead className="bg-brand text-background">
          <tr>
            {["Feature", ...columns].map((label) => (
              <th key={label} scope="col" className="p-3 align-top">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([feature, ...values]) => (
            <tr key={feature} className="border-b border-line even:bg-surface">
              <th scope="row" className="p-3 align-top text-ink">{feature}</th>
              {values.map((value) => <td key={value} className="p-3 align-top">{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="my-5 space-y-5 sm:hidden print:hidden">
        {rows.map(([feature, ...values]) => (
          <div key={feature} className="overflow-hidden rounded-xl border border-line">
            <h3 className="bg-brand px-4 py-2 text-base font-semibold text-background">{feature}</h3>
            <dl className="divide-y divide-line px-4 text-base">
              {values.map((value, i) => (
                <div className="py-2" key={value}>
                  <dt className="font-semibold text-brand-strong">{columns[i]}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}

export default function PainComparison() {
  return (
    <>
      <H2 id="compare">Quick comparison</H2>
      <P>
        Two people can point to the same knee and need different care.
        Strengthening exercises may help an arthritic knee, while burning
        that travels down the leg may call for a nerve exam.
        <strong> Symptoms can overlap.</strong> Use these clues to describe
        your pain to a clinician.
      </P>
      <P>
        If a joint is hot and swollen or you suddenly cannot put weight on
        it, <a className={link} href="#care">check when to get urgent help</a> first.
      </P>
      <Comparison />
      <P>
        These labels describe possible sources of pain. Clinicians also
        classify <Link className={link} href="/understanding-pain/types-of-pain">how pain signals arise</Link>.
        Muscle and joint pain can share a mechanism, and either can occur
        alongside nerve pain.
      </P>

      <H2 id="nerve">1. Nerve pain (neuropathic pain)</H2>
      <P>
        Damage or disease affecting sensory nerves can cause a mix of
        <Link className={link} href="/understanding-pain/burning-tingling-pins-and-needles">burning, pins and needles</Link>, electric jolts and numbness. A sheet
        brushing a foot may hurt even when part of the foot feels numb.
        Pain from a touch that would usually feel harmless is called <strong><Link className={link} href="/understanding-pain/why-does-my-skin-hurt-to-touch">allodynia</Link></strong>.
      </P>
      <P>
        Notice where the feeling travels. <Link className={link} href="/conditions/sciatica">Sciatica</Link>{" "}
        can run from the buttock down the back of one leg. With{" "}
        <Link className={link} href="/conditions/diabetic-neuropathy">diabetic neuropathy</Link>,
        symptoms often start in both feet and may{" "}
        <Link className={link} href="/understanding-pain/pain-and-sleep#night">flare at night</Link>.
        Describe any change in sensation as well as the pain.
      </P>

      <H2 id="muscle">2. Muscle pain (myalgia)</H2>
      <P>
        Think of your thighs the day after a long downhill walk. The muscle
        may feel tired, tender to pressure or sore as you lower yourself
        into a chair. A cramp or spasm can feel like a sudden, tight knot.
        If this wakes you up, compare{" "}
        <Link className={link} href="/understanding-pain/pain-and-sleep#legs">
          nighttime leg cramps, restless legs and nerve pain
        </Link>.
        A strain may start sharply during an activity and leave a localized
        dull ache afterward.
      </P>
      <P>
        A recent change in activity and relief when you rest the muscle
        are useful clues. Gentle heat can soothe lingering tightness.
        After a fresh strain, avoid heat and massage for the first couple
        of days because they can increase swelling. If you{" "}
        <Link className={link} href="/understanding-pain/why-does-my-body-ache-all-over">ache all over</Link>,
        consider recent illness or changes in medication as well.
      </P>

      <H2 id="joint">3. Joint pain (arthralgia)</H2>
      <P>
        A joint may ache deep inside, feel stiff after sitting or hurt
        when it takes your weight. You might notice a grinding or crackling
        sensation called <strong>crepitus</strong>. A sound alone cannot
        identify the cause. Swelling, warmth and how far you can bend the
        joint give your clinician more information.
      </P>
      <P>
        Time your morning stiffness from when you get up until moving
        becomes easier. With <Link className={link} href="/conditions/knee-and-hip-osteoarthritis">osteoarthritis</Link>,
        it often eases within 30 minutes. Longer stiffness, especially
        with several swollen joints, can suggest inflammation from a
        condition such as rheumatoid arthritis. The timing is a clue,
        not a diagnostic cutoff.
      </P>

      <H2 id="treatment">Which treatments can help?</H2>
      <P>
        A pain management plan starts with the likely cause and a goal,
        such as sleeping through the night or climbing stairs.
      </P>
      <h3 className="mt-6 text-xl font-semibold text-ink">Nerve pain</h3>
      <P>
        For some forms of neuropathic pain, clinicians may offer{" "}
        <Link className={link} href="/treatments/antidepressants-and-anticonvulsants">duloxetine or gabapentin</Link>.
        Choices differ for sciatica. Capsaicin cream may help a small area
        of nerve pain. Physical therapy can help with balance or mobility.
        For selected patients, a specialist may use a{" "}
        <Link className={link} href="/treatments/interventional-procedures">nerve block</Link>{" "}
        to investigate a suspected pain source or provide temporary relief.
      </P>
      <h3 className="mt-6 text-xl font-semibold text-ink">Muscle pain</h3>
      <P>
        Give a fresh strain a break from the activity that caused it.
        Resume gentle movement as pain allows. A pharmacist can check
        whether acetaminophen or a topical anti-inflammatory gel is suitable.
        For persistent tender spots, physical therapy and massage therapy
        may help. Evidence for routine trigger point injections is limited.
      </P>
      <h3 className="mt-6 text-xl font-semibold text-ink">Joint pain</h3>
      <P>
        For knee osteoarthritis, strengthening exercises and a{" "}
        <Link className={link} href="/treatments/topicals-for-pain">topical anti-inflammatory</Link>{" "}
        such as diclofenac are options. If a gel is unsuitable or does
        too little, a clinician may consider an oral anti-inflammatory
        after reviewing risks. A <Link className={link} href="/treatments/joint-steroid-injections">steroid injection</Link>{" "}
        into an arthritic joint may provide short-term relief, typically
        2 to 10 weeks for osteoarthritis. Inflammatory arthritis needs
        assessment for treatment of the underlying disease.
      </P>
      <aside className="my-6 rounded-xl border border-line bg-surface p-5" aria-label="Medication safety">
        <strong className="text-ink">Use pain medicines safely</strong>
        <P>
          Follow the label or prescription. For anti-inflammatory pain
          medicines such as ibuprofen, use the lowest effective dose for
          the shortest time needed. Check with a pharmacist before combining
          gels and tablets, especially if you take blood thinners, have
          kidney disease or a history of ulcers, or are pregnant.
        </P>
        <P>
          Check <Link className={link} href="/treatments/medication-organ-safety">active ingredients</Link>{" "}
          in cold remedies and pain relievers. Taking two products that
          contain acetaminophen can cause an overdose. Ask your prescriber
          before changing or stopping a regular nerve pain medicine.
        </P>
      </aside>

      <H2 id="care">When should I seek medical care?</H2>
      <ul className="my-5 list-disc space-y-4 pl-5">
        <li><strong>Get emergency care now</strong> if you cannot walk or
          bear weight on a painful joint, or if a joint looks out of place
          after an injury. Back pain with new bladder or bowel problems,
          numbness around the genitals or anus, or weakness or numbness
          in both legs also needs emergency care.</li>
        <li><strong>Seek urgent care today</strong> for a hot, swollen,
          painful joint, even without fever. Joint pain with fever, chills
          or feeling generally ill also needs prompt assessment for infection.</li>
        <li><strong>Arrange a visit</strong> for new tingling or numbness,
          recurring swelling, prolonged morning stiffness or pain that
          keeps getting worse or interferes with sleep or everyday tasks.</li>
      </ul>
      <P>
        Before your visit, <Link className={link} href="/understanding-pain/measuring-pain">write down</Link>{" "}
        where the pain starts, where it travels, what brings it on and
        one activity it limits. A description like “My knee aches on
        stairs, but my toes burn in bed” can help your clinician investigate
        two symptoms separately.
      </P>
    </>
  );
}
