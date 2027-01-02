import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function InfusionVersusHomeFigure() {
  return (
    <Figure sources={figureSources.ketamine} caption="The infusion guidance describes monitoring for changes in sedation, blood pressure and breathing. The American Society of Anesthesiologists raises concerns about access to that monitoring with at-home ketamine. The diagram compares care settings without estimating complication rates.">
      <svg
        role="img"
        aria-labelledby="ketamine-settings-title ketamine-settings-desc"
        viewBox="0 0 680 400"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="ketamine-settings-title">
          Monitored ketamine infusion versus at-home ketamine
        </title>
        <desc id="ketamine-settings-desc">
          A ketamine vial at the top splits into two paths. On the left, a
          monitored clinic infusion with a pulse-oximeter trace, a
          blood-pressure reading, and a trained clinician present. On the
          right, a mailed lozenge at home with no monitor, no clinician, and a
          caution note that the same effects happen with no one watching.
        </desc>

        {/* the vial */}
        <g>
          <rect x="322" y="18" width="36" height="14" rx="3" fill={FIG.soft} stroke={FIG.faint} strokeWidth="1.5" />
          <rect x="314" y="32" width="52" height="78" rx="9" fill={FIG.nerveTint} stroke={FIG.nerveDark} strokeWidth="2.5" />
          <rect x="322" y="62" width="36" height="40" rx="5" fill={FIG.nerve} fillOpacity="0.35" />
          <text x="340" y="134" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
            Ketamine
          </text>
          <text x="340" y="152" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
            NMDA-receptor blocker · anesthetic since 1970 · DEA Schedule III
          </text>
        </g>

        {/* fork arrows */}
        <defs>
          <marker id="ketamine-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0 0 L 9 4.5 L 0 9 z" fill={FIG.faint} />
          </marker>
        </defs>
        <path
          d="M300 164 C 250 180, 215 194, 184 210"
          fill="none"
          stroke={FIG.faint}
          strokeWidth="2"
          markerEnd="url(#ketamine-arrow)"
        />
        <path
          d="M380 164 C 430 180, 465 194, 496 210"
          fill="none"
          stroke={FIG.faint}
          strokeWidth="2"
          markerEnd="url(#ketamine-arrow)"
        />
        <text x="214" y="176" textAnchor="middle" fontSize="12" fill={FIG.muted}>
          IV in a clinic
        </text>
        <text x="468" y="176" textAnchor="middle" fontSize="12" fill={FIG.muted}>
          lozenge by mail
        </text>

        {/* left card – monitored infusion */}
        <g>
          <rect x="24" y="222" width="308" height="160" rx="10" fill={FIG.nerveGround} stroke={FIG.nerve} strokeOpacity="0.45" />
          <text x="178" y="250" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
            Monitored infusion
          </text>
          {/* pulse-ox trace */}
          <path
            d="M44 300 h26 l8-18 8 32 8-26 6 12 h24 l8-18 8 32 8-26 6 12 h24"
            fill="none"
            stroke={FIG.nerveDark}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <text x="44" y="326" fontSize="11.5" fill={FIG.textMid}>
            oxygen &amp; heart rate on a screen
          </text>
          {/* BP reading */}
          <rect x="222" y="276" width="90" height="34" rx="6" fill={FIG.white} stroke={FIG.nerve} strokeOpacity="0.6" />
          <text x="267" y="298" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={FIG.nerveDark}>
            BP checked
          </text>
          {/* clinician */}
          <circle cx="248" cy="344" r="7" fill={FIG.nerveTint} stroke={FIG.nerveDark} strokeWidth="2" />
          <path d="M236 368 c0-10 24-10 24 0" fill="none" stroke={FIG.nerveDark} strokeWidth="2" strokeLinecap="round" />
          <text x="262" y="356" fontSize="11.5" fill={FIG.textMid}>
            trained clinician in the room
          </text>
          <text x="44" y="356" fontSize="11.5" fontWeight="600" fill={FIG.nerveDark}>
            rescue equipment at hand
          </text>
        </g>

        {/* right card – at home */}
        <g>
          <rect x="348" y="222" width="308" height="160" rx="10" fill={FIG.cautionGround} stroke={FIG.cautionEdge} />
          <text x="502" y="250" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
            At home, by mail
          </text>
          {/* flat line – no monitor */}
          <path
            d="M368 300 h180"
            fill="none"
            stroke={FIG.faint}
            strokeWidth="2"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          <text x="368" y="326" fontSize="11.5" fill={FIG.textMid}>
            no monitor · no blood-pressure check
          </text>
          {/* lozenge */}
          <rect x="574" y="286" width="54" height="26" rx="13" fill={FIG.white} stroke={FIG.faint} strokeWidth="1.8" />
          <text x="601" y="304" textAnchor="middle" fontSize="11" fill={FIG.muted}>
            lozenge
          </text>
          <text x="368" y="350" fontSize="11.5" fill={FIG.textMid}>
            telehealth visit, then no one in the room
          </text>
          <text x="368" y="370" fontSize="11.5" fontWeight="600" fill={FIG.cautionText}>
            same sedation and dissociation – no one watching
          </text>
        </g>
      </svg>
    </Figure>
  );
}

export default function Ketamine() {
  return (
    <div>
      <P>
        Ketamine is a medicine used to put people to sleep for surgery. Some clinics
        give smaller amounts through a vein for chronic pain. It may ease pain for a
        short time in some people, but the proof is weak. It is not approved by the FDA
        for pain.
      </P>

      <KeyTakeaways
        items={[
          <>A 2025 Cochrane review found <strong>no clear evidence</strong> that ketamine eases chronic pain.</>,
          <>If it does help, relief may last <strong>days to a couple of weeks</strong>.</>,
          <>It can make you very sleepy, raise your blood pressure and slow your breathing. <strong>Someone trained should watch you.</strong></>,
          <>Using it often can <strong>damage your bladder</strong> and lead to addiction.</>,
        ]}
      />

      <InfusionVersusHomeFigure />

      <H2 id="what-it-is">What is ketamine?</H2>
      <P>
        The FDA approved ketamine in 1970 to put people to sleep for surgery. Doctors
        may also use it in other ways. This is legal and is called off-label use. It
        means the FDA has not checked whether ketamine is safe and works for pain.
      </P>

      <P>
        A related medicine, esketamine (Spravato), is a nasal spray approved for some
        types of depression. It is given in certified clinics. It is not approved for
        pain.
      </P>

      <P>
        Ketamine is a controlled drug because people can misuse it.
      </P>

      <H2 id="how-it-works">How does it work?</H2>
      <P>
        Ketamine is not an opioid. It blocks <strong>NMDA receptors</strong> on nerve
        cells. These help pain signals get louder in the spinal cord. When pain goes on
        for a long time, the system can become too sensitive. Ketamine may turn it down
        for a while. Learn{" "}
        <Link href="/understanding-pain/how-pain-works" className={link}>how pain works</Link>.
      </P>

      <P>
        NMDA receptors are also found all over the brain. That is why ketamine can make
        you feel dreamy, or as if you are outside your body. It can also cause
        sleepiness, blurred vision, nausea, and higher blood pressure and heart rate.
        Here is{" "}
        <Link href="/future-of-pain-medicine/psychedelics#ketamine" className={link}>how ketamine differs from psychedelics</Link>.
      </P>

      <H2 id="evidence">Does it help chronic pain?</H2>
      <P>
        <strong>We do not know for sure.</strong> The studies are small, and they do not
        all agree.
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>2019 review:</strong> seven trials with 211 people. Pain was about 2 points lower out of 10 than with a placebo, for up to two weeks. Six of the seven trials had serious flaws.</li>
        <li><strong>2025 Cochrane review:</strong> a stricter look at 39 ketamine studies. It found no clear evidence that ketamine eases chronic pain, whether given through a vein, by mouth or on the skin. Ketamine given through a vein may cause more side effects.</li>
      </ul>

      <P>
        It is also hard to run a fair test. Ketamine feels so different from a placebo
        that people can often guess which one they got. That can change how they rate
        their pain.
      </P>

      <P>
        Ketamine is used most often for{" "}
        <Link href="/conditions/crps" className={link}>complex regional pain syndrome (CRPS)</Link>{" "}
        and some kinds of{" "}
        <Link href="/conditions/neuropathic-pain" className={link}>nerve pain</Link>.
        Most CRPS studies reported less pain, but many had no placebo group or were
        small.
      </P>

      <P>
        We do not know whether repeat treatments are safe over many years.
      </P>

      <H2 id="infusion-vs-home">Is it safe to use at home?</H2>
      <P>
        It is riskier than at a clinic. Ketamine can act quickly, and{" "}
        <strong>no one may be there to help</strong> if you become too sleepy or have
        trouble breathing.
      </P>

      <P>
        <strong>At a clinic,</strong> staff should check your oxygen, heart rate and
        blood pressure. Someone trained to help you breathe should be there, with
        emergency equipment.
      </P>

      <P>
        <strong>At home,</strong> ketamine usually comes as a lozenge, tablet or nasal
        spray made by a compounding pharmacy. The FDA does not approve these products or
        check their quality before they are sold. In 2023, it warned that taking them at
        home is especially risky because no one is watching for problems. It described a
        person who took ketamine by mouth outside a clinic and had slowed breathing.
      </P>

      <H2 id="asa">What do anesthesiologists say?</H2>
      <P>
        The American Society of Anesthesiologists (ASA) has called for stricter rules.
        In June 2026, it raised &ldquo;grave concerns&rdquo; about ketamine sent to
        people&rsquo;s homes. It also warned about clinics where no doctor is in charge.
      </P>

      <P>
        Its guidance covers ketamine given by needle for depression and other mood
        problems. It says that a doctor should be close by and ready to help in person.
        A video visit does not count. The same questions are worth asking at a pain
        clinic.
      </P>

      <H2 id="risks">What are the risks?</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>During treatment:</strong> feeling detached or confused, sleepiness, nausea, and higher blood pressure and heart rate. Slow breathing can also happen.</li>
        <li><strong>Bladder damage:</strong> people who use ketamine often may need to pass urine more often or urgently, or have pain or blood in the urine. Stopping ketamine is important for recovery.</li>
        <li><strong>Addiction:</strong> you may need more to get the same effect, and find it hard to stop.</li>
        <li><strong>Memory and mood problems:</strong> these are linked to heavy use over a long time.</li>
      </ul>

      <P>
        The danger is greater if you mix ketamine with opioids, alcohol, or sedatives
        such as Xanax. Tell the clinic about everything you take. Do not drive after
        treatment until your clinic says it is safe.
      </P>

      <P>
        <strong>Call 911</strong> if someone who has used ketamine cannot be woken, is
        breathing slowly, has chest pain or a seizure, or is very agitated. Give
        naloxone if they may have taken an opioid too. Naloxone does not reverse
        ketamine.
      </P>

      <P>
        Call your doctor soon if you have bladder pain, blood in your urine, or need to
        go much more often.
      </P>

      <P>
        If ketamine or any other drug feels hard to control, call the SAMHSA National
        Helpline at <strong>1-800-662-HELP (4357)</strong>. It is free and confidential.
      </P>

      <H2 id="fit">Is it right for me?</H2>
      <P>
        Ketamine is not a first choice for pain. A specialist may suggest it when pain
        is severe and other care has not helped enough. That includes{" "}
        <Link href="/treatments/medications-for-pain" className={link}>other medicines</Link>,
        physical therapy, pain skills and{" "}
        <Link href="/treatments/interventional-procedures" className={link}>procedures</Link>.
        Insurance may not pay for it, so ask about the full cost first.
      </P>

      <P>
        Questions to ask the clinic:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>What is causing my pain, and why might ketamine help?</li>
        <li>Who will watch me, and what are they trained to do?</li>
        <li>How many treatments would I have, and when would we stop?</li>
        <li>How will we know whether it is working?</li>
        <li>What is the plan if it does not help?</li>
      </ul>

      <P>
        Our <Link href="/find-help" className={link}>find help</Link> page shows how to
        check a pain specialist.
      </P>
    </div>
  );
}
