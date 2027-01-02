import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const FEEDERS = [
  "Anesthesiology",
  "Physical medicine & rehab",
  "Neurology / psychiatry",
  "Emergency medicine",
  "Family medicine",
  "Radiology",
];

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function PathwayFigure() {
  return (
    <Figure
      sources={figureSources.trainingRoutes}
      caption="These are examples of US training routes. The timeline assumes a four-year residency. Residency length varies, and each board sets its own certification requirements. Completing a fellowship alone does not establish board certification."
    >
      <svg
        role="img"
        aria-labelledby="train-title train-desc"
        viewBox="0 0 680 360"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="train-title">The training pathway to pain medicine</title>
        <desc id="train-desc">
          Examples of specialty backgrounds leading to a 12-month pain medicine fellowship. Board eligibility varies. The sample timeline includes four years each for medical school and residency.
        </desc>
        <defs>
          <marker
            id="train-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill={FIG.nerve} />
          </marker>
        </defs>

        {/* feeder residencies */}
        {FEEDERS.map((f, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 22 + col * 160;
          const y = 30 + row * 62;
          return (
            <g key={f}>
              <rect x={x} y={y} width="150" height="42" rx="10" fill={FIG.white} stroke={FIG.faint} strokeWidth="1.5" />
              <text x={x + 75} y={y + 26} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={FIG.text}>
                {f}
              </text>
            </g>
          );
        })}
        <text x="181" y="238" textAnchor="middle" fontSize="12" fill={FIG.muted}>
          examples of prior training
        </text>

        {/* converging arrows */}
        <g fill="none" stroke={FIG.nerve} strokeWidth="2" markerEnd="url(#train-arrow)">
          <path d="M340 82 Q400 100 442 118" />
          <path d="M340 144 Q400 144 442 140" />
          <path d="M340 200 Q400 176 442 158" />
        </g>

        {/* fellowship */}
        <rect x="450" y="102" width="200" height="72" rx="13" fill={FIG.nerveGround} stroke={FIG.nerve} strokeWidth="2" />
        <text x="550" y="131" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={FIG.ink}>
          Pain medicine fellowship
        </text>
        <text x="550" y="152" textAnchor="middle" fontSize="12" fill={FIG.nerveDark}>
          12 months, ACGME-accredited
        </text>

        {/* exam */}
        <line x1="550" y1="178" x2="550" y2="206" stroke={FIG.nerve} strokeWidth="2.5" markerEnd="url(#train-arrow)" />
        <rect x="430" y="212" width="240" height="60" rx="13" fill={FIG.signalGround} stroke={FIG.signal} strokeWidth="1.8" />
        <text x="550" y="236" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.ink}>
          One shared board exam
        </text>
        <text x="550" y="256" textAnchor="middle" fontSize="11.5" fill={FIG.signalTextDark}>
          check eligibility with your board
        </text>

        {/* years timeline */}
        <g>
          <rect x="60" y="308" width="248" height="16" rx="8" fill={FIG.line} />
          <rect x="312" y="308" width="248" height="16" rx="8" fill={FIG.faint} />
          <rect x="564" y="308" width="62" height="16" rx="8" fill={FIG.nerve} />
          <text x="184" y="345" textAnchor="middle" fontSize="11.5" fill={FIG.muted}>
            medical school · 4 yrs
          </text>
          <text x="436" y="345" textAnchor="middle" fontSize="11.5" fill={FIG.muted}>
            residency · 4 yrs
          </text>
          <text x="595" y="345" textAnchor="middle" fontSize="11.5" fill={FIG.nerveDark}>
            fellowship
          </text>
          <text x="60" y="300" textAnchor="start" fontSize="11" fontWeight="600" fill={FIG.textMid}>
            Example with a four-year residency
          </text>
        </g>
      </svg>
    </Figure>
  );
}

export default function HowPainPhysiciansTrain() {
  return (
    <div>
      <P>
        Doctors can come to pain medicine from several fields. Most do a year of extra
        training, called a fellowship. Many then pass an exam to become board-certified.
        These are two separate steps, and you can check whether your doctor is
        certified.
      </P>

      <PathwayFigure />

      <KeyTakeaways
        items={[
          <>An accredited pain medicine fellowship lasts <strong>12 months</strong>. It comes after residency.</>,
          <><strong>Six national boards</strong> certify doctors in pain medicine. They all use the same exam.</>,
          <>A fellowship or a job at a pain clinic <strong>does not prove</strong> that a doctor is certified.</>,
          <>You can <strong>look up</strong> a doctor&rsquo;s certification and license online.</>,
        ]}
      />

      <H2 id="the-road">How long does training take?</H2>
      <P>
        Often about nine years after college:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Medical school:</strong> four years.</li>
        <li><strong>Residency:</strong> often four years. This is training in one field, such as anesthesiology or neurology. Some fields take less time, and some take more.</li>
        <li><strong>Pain medicine fellowship:</strong> one year.</li>
      </ul>

      <P>
        During the fellowship, doctors learn to examine the nerves, muscles and joints
        and to read scans. They also learn to do procedures, plan rehabilitation, and
        spot mental health needs that affect pain. The program must meet rules set by
        the ACGME, the group that accredits doctor training in the United States.
      </P>

      <P>
        In the 2023–2024 school year, 118 accredited programs were training 414 pain
        medicine fellows.
      </P>

      <H2 id="one-standard">What does board-certified mean?</H2>
      <P>
        It means that a doctor has met a board&rsquo;s training rules and passed its
        exam. Six boards in the American Board of Medical Specialties (ABMS) certify
        doctors in pain medicine:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>anesthesiology</li>
        <li>physical medicine and rehabilitation</li>
        <li>psychiatry and neurology</li>
        <li>emergency medicine</li>
        <li>family medicine</li>
        <li>radiology</li>
      </ul>

      <P>
        All six require a year of training in pain medicine. The American Board of
        Anesthesiology has run the exam since 1993.
      </P>

      <P>
        Certification shows training and knowledge. It cannot tell you how well a doctor
        listens, or whether they are right for you. Here are{" "}
        <Link className={link} href="/what-is-pain-medicine/your-first-visit">questions to ask at your first visit</Link>.
      </P>

      <H2 id="kept-current">Does certification last forever?</H2>
      <P>
        No. Doctors have to keep it up. For example, the American Board of
        Anesthesiology asks its doctors to take courses, answer questions throughout the
        year and work on improving care. Doctors newly certified by that board must meet
        these rules every five years. So check that a certificate is current, not just
        that the doctor earned one.
      </P>

      <H2 id="verify">How do I check a doctor?</H2>
      <P>
        Get the doctor&rsquo;s full name. Ask for the person you will actually see, not
        just the clinic&rsquo;s name. Then check two things:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Board certification.</strong> Search <a className={link} href="https://www.certificationmatters.org/" target="_blank" rel="noreferrer">Certification Matters</a>, the ABMS lookup for patients. Look for &ldquo;Pain Medicine&rdquo;, not just the doctor&rsquo;s main field.</li>
        <li><strong>License.</strong> Search the website of the medical board in your state. Many also list discipline, such as a suspended license.</li>
      </ul>

      <P>
        If you cannot find the doctor, do not assume the worst. Names change, and
        records can be out of date. Ask the office which board certified them, then
        check with that board. Our{" "}
        <Link className={link} href="/find-help">find help</Link> page has the links.
      </P>

      <H2 id="distinctions">What else should I know?</H2>
      <P>
        <strong>Other groups also certify doctors in pain.</strong> Some are not part of
        ABMS. They have their own exams and rules, and some hospitals accept them. Ask
        what training the board requires. On this site, &ldquo;board-certified pain
        physician&rdquo; means a doctor with an ABMS certificate in pain medicine.
      </P>

      <P>
        <strong>Hospice and palliative medicine is a different field.</strong> It cares
        for people with a serious illness. It has its own training and certificate.
      </P>

      <P>
        <strong>Anyone can use the words &ldquo;pain clinic&rdquo;.</strong> The name
        does not tell you who works there. See{" "}
        <Link className={link} href="/what-is-pain-medicine/pain-clinics-vs-pain-medicine">how to tell what a pain clinic offers</Link>.
      </P>
    </div>
  );
}
