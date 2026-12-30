import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link = "font-semibold text-brand-strong underline underline-offset-4";

const SIGNALS = [
  { title: "Verifiable training", sub: "board-certified physicians you can look up in the ABMS registry" },
  { title: "A real evaluation", sub: "a long, thorough first assessment – history, exam, records" },
  { title: "A team, not a counter", sub: "multiple disciplines and non-drug options on the menu" },
  { title: "Safety habits", sub: "risks discussed, databases checked – routine, not accusatory" },
  { title: "Open coordination", sub: "plans shared with your primary care clinician, referrals expected" },
];

function SignalsFigure() {
  return (
    <Figure
      sources={figureSources.practice}
      caption="These five features can guide a conversation about a practice. Check an individual physician’s board certification separately."
    >
      <svg
        role="img"
        aria-labelledby="signals-title signals-desc"
        viewBox="0 0 680 330"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="signals-title">Five signals of a credentialed pain practice</title>
        <desc id="signals-desc">
          A checklist of five signals: verifiable training, a real evaluation,
          a team rather than a counter, safety habits, and open coordination.
        </desc>

        {SIGNALS.map((s, i) => {
          const y = 26 + i * 60;
          return (
            <g key={s.title}>
              <rect x="26" y={y} width="628" height="50" rx="12" fill={FIG.white} stroke={FIG.soft} strokeWidth="1.5" />
              <circle cx="56" cy={y + 25} r="14" fill={FIG.nerveGround} stroke={FIG.nerve} strokeWidth="2" />
              <path
                d={`M49 ${y + 25} l5 5 l9 -10`}
                fill="none"
                stroke={FIG.nerve}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="86" y={y + 21} fontSize="13.5" fontWeight="700" fill={FIG.ink}>
                {s.title}
              </text>
              <text x="86" y={y + 40} fontSize="12" fill={FIG.muted}>
                {s.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

export default function PainClinicsVsPainMedicine({ article }: { article: Article }) {
  return (
    <div>
      <H2 id="the-specialty">Who will see me at the clinic?</H2>
      <P>
        Ask the scheduler for the name and role of the person doing your
        assessment. If you are booking a second opinion, ask whether the
        clinician will review your previous records before the appointment.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="training" />
      <ol className="my-5 list-decimal space-y-3 pl-5">
        <li>Use the <a className={link} rel="noreferrer" href="https://www.fsmb.org/contact-a-state-medical-board">state medical board directory</a> to
          find the board where you will receive care. Match the physician’s name and license number.</li>
        <li>For an ABMS member board, search <a className={link} rel="noreferrer" href="https://www.certificationmatters.org/">Certification Matters</a>.
          Check the subspecialty as well as the primary specialty.</li>
        <li>If a record is missing or unclear, confirm the spelling and ask
          the issuing board directly. See <Link className={link} href="/what-is-pain-medicine/how-pain-physicians-train">how pain physicians train</Link>.</li>
      </ol>

      <SignalsFigure />
      <H2 id="evaluation">What will the first visit cover?</H2>
      <P>
        Ask which records to send, whether the team offers a range of options
        and how it arranges care outside the clinic. Some services focus on
        one treatment. Others bring together a <Link className={link} href="/what-is-pain-medicine/the-pain-team">pain team</Link>.
        Ask how each option relates to the activity you want to regain.
      </P>
      <H2 id="safety">How will the team check treatment safety?</H2>
      <P>
        Bring a list of medicines and supplements to <Link className={link} href="/what-is-pain-medicine/your-first-visit">your first visit</Link>.
        Ask about side effects, interactions, alternatives and what should prompt a call.
        If opioids are discussed, ask about overdose prevention and whether to carry naloxone.
      </P>
      <P>
        For help with substance use, the SAMHSA National Helpline is available at{" "}
        <a className={link} href="tel:+18006624357">1-800-662-HELP (4357)</a>.
      </P>
      <H2 id="coordination">Who will follow up and what will I pay?</H2>
      <P>
        Ask for a written estimate of visit fees and any separate facility or procedure charges.
        Check coverage with your insurer. Before you leave, confirm who handles refills,
        who will send the plan to your usual clinician and when to expect a call.
      </P>
      <P>
        Use the <Link className={link} href="/visit-checklist">visit checklist</Link> to record your questions.
        The <Link className={link} href="/find-help#questions">visit planner</Link> can help you choose what to ask first.
      </P>
      <EvidenceTable table={article.studyTable} />
    </div>
  );
}
