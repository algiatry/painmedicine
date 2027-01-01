import { figureSources } from "@/lib/figureSources";
import type { Article } from "@/lib/understanding";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 — the trial-first pathway. Spinal cord stimulation is almost the
 * only therapy in pain medicine you test-drive before committing, so the
 * figure leads with that: evaluation, a temporary week-long trial, and a
 * branch that only reaches a permanent implant if the trial worked.
 */
function TrialPathwayFigure() {
  const steps: { n: string; title: string; body: string[]; x: number }[] = [
    {
      n: "1",
      title: "Evaluation",
      body: ["Is the pain nerve-type,", "and other options tried?"],
      x: 20,
    },
    {
      n: "2",
      title: "Temporary trial",
      body: ["Thin leads through the skin,", "worn about a week at home"],
      x: 250,
    },
    {
      n: "3",
      title: "Decision",
      body: ["Review relief and function", "Discuss risks and goals"],
      x: 480,
    },
  ];
  return (
    <Figure sources={figureSources.stimulatorTrial}
      caption="A temporary trial lets you assess pain and daily activities before deciding about a permanent implant. A reduction in pain of at least 50% is a common trial goal. Discuss function, side effects and your priorities with the care team. A successful trial cannot guarantee lasting relief.">
      <svg
        role="img"
        aria-labelledby="scs-path-title scs-path-desc"
        viewBox="0 0 700 180"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="scs-path-title">The trial-first pathway</title>
        <desc id="scs-path-desc">
          Three stages left to right: evaluation, a temporary week-long trial
          worn at home, and a discussion of pain relief, function, risks
          and personal goals before deciding whether to proceed.
        </desc>
        {steps.map((s, i) => (
          <g key={s.n}>
            {i > 0 && (
              <path
                d={`M${s.x - 26} 80 L${s.x - 6} 80`}
                stroke={FIG.textMid}
                strokeWidth="2"
                markerEnd="url(#scs-arrow)"
              />
            )}
            <rect
              x={s.x}
              y={30}
              width="200"
              height="100"
              rx="14"
              fill={FIG.nerveGround}
              stroke={FIG.nerveDark}
              strokeWidth="2"
            />
            <circle cx={s.x + 28} cy={60} r="13" fill={FIG.signal} />
            <text
              x={s.x + 28}
              y={65}
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill={FIG.white}
            >
              {s.n}
            </text>
            <text
              x={s.x + 50}
              y={58}
              fontSize="15"
              fontWeight="700"
              fill={FIG.ink}
            >
              {s.title}
            </text>
            <text x={s.x + 20} y={92} fontSize="11.5" fill={FIG.textMid}>
              {s.body[0]}
            </text>
            <text x={s.x + 20} y={110} fontSize="11.5" fill={FIG.textMid}>
              {s.body[1]}
            </text>
          </g>
        ))}
        <defs>
          <marker
            id="scs-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill={FIG.textMid} />
          </marker>
        </defs>
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 — what the trials found, favorable and not, with the comparison
 * each one made. Placebo-controlled results sit beside the open-label ones.
 */
function EvidenceFigure() {
  const cards: { title: string; body: [string, string]; x: number; y: number }[] =
    [
      {
        title: "Painful diabetic neuropathy",
        body: ["High-frequency (10 kHz)", "randomized trial, JAMA Neurology"],
        x: 20,
        y: 30,
      },
      {
        title: "Complex regional pain syndrome",
        body: ["Randomized evidence from", "Kemler (NEJM) and ACCURATE (DRG)"],
        x: 360,
        y: 30,
      },
      {
        title: "Chronic back and leg pain",
        body: ["Closed-loop beat open-loop", "in the blinded EVOKE trial"],
        x: 20,
        y: 150,
      },
      {
        title: "Burst vs conventional",
        body: ["About 1.3 points better on 10,", "no clear quality-of-life gap (2026)"],
        x: 360,
        y: 150,
      },
      {
        title: "Burst vs placebo after surgery",
        body: ["No clear difference in disability,", "50 people (JAMA, 2022)"],
        x: 20,
        y: 270,
      },
      {
        title: "Low back pain vs placebo",
        body: ["Probably no better at six months", "(Cochrane review, 2023)"],
        x: 360,
        y: 270,
      },
    ];
  return (
    <Figure sources={figureSources.stimulatorStudies}
      caption="These trials studied different conditions and stimulation methods. Most compared a stimulator with usual care or with another stimulator. Only the last two compared it with placebo. These results cannot rank devices for an individual.">
      <svg
        role="img"
        aria-labelledby="scs-ev-title scs-ev-desc"
        viewBox="0 0 700 390"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="scs-ev-title">What stimulator trials have found</title>
        <desc id="scs-ev-desc">
          Six cards: painful diabetic neuropathy supported by a 10 kHz
          randomized trial; complex regional pain syndrome supported by the
          Kemler and ACCURATE trials; chronic back and leg pain, where
          closed-loop stimulation beat open-loop in the EVOKE trial; a
          comparison showing burst stimulation about 1.3 points better than
          conventional on a 10-point scale, with no clear quality-of-life gap;
          a placebo-controlled trial of burst stimulation after spine surgery
          that found no clear difference in disability; and a Cochrane review
          that found stimulation probably no better than placebo for low back
          pain at six months.
        </desc>
        {cards.map((c) => (
          <g key={c.title}>
            <rect
              x={c.x}
              y={c.y}
              width="320"
              height="96"
              rx="14"
              fill={FIG.signalGround}
              stroke={FIG.signalDark}
              strokeWidth="2"
            />
            <text
              x={c.x + 22}
              y={c.y + 34}
              fontSize="14.5"
              fontWeight="700"
              fill={FIG.ink}
            >
              {c.title}
            </text>
            <text x={c.x + 22} y={c.y + 58} fontSize="11.5" fill={FIG.textMid}>
              {c.body[0]}
            </text>
            <text x={c.x + 22} y={c.y + 74} fontSize="11.5" fill={FIG.textMid}>
              {c.body[1]}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export default function SpinalCordStimulation({ article }: { article: Article }) {
  return (
    <div>
      <P>
        A spinal cord stimulator is a small implanted device. It sends mild
        electrical pulses to the spinal cord to change pain signals. It does not
        repair the cause of the pain. It is usually considered only after medicines
        and simpler treatments have not helped enough.
      </P>

      <KeyTakeaways
        items={[
          <>You usually <strong>try a temporary version first</strong>, for about a week, before deciding on an implant.</>,
          <>It has helped some people with <strong>painful diabetic nerve damage</strong> and <strong>complex regional pain syndrome</strong>.</>,
          <>For <strong>low back pain</strong>, a Cochrane review found that it probably works no better than placebo at six months.</>,
          <>Relief can fade, and some people need more surgery. In one review, about <strong>12% had it removed within three years</strong>.</>,
        ]}
      />

      <H2 id="how-it-works">What is it, and how does it work?</H2>
      <P>
        The system has two main parts. Thin wires called <strong>leads</strong> sit in
        a space just outside the spinal cord. They connect to a small
        battery-powered <strong>pulse generator</strong> under the skin, often in the
        lower back or buttock. You adjust it with a remote or a phone app.
      </P>
      <P>
        The pulses seem to change how the{" "}
        <Link className={link} href="/understanding-pain/how-pain-works">spinal cord passes on pain signals</Link>.
        Researchers are still learning exactly how.
      </P>
      <P>
        A stimulator is not the same as a{" "}
        <Link className={link} href="/treatments/intrathecal-pumps">pain pump</Link>, which sends medicine into the
        fluid around the spinal cord and needs refills.
      </P>

      <H2 id="trial-first">What happens in the trial period?</H2>
      <TrialPathwayFigure />
      <P>
        A clinician places temporary leads through a needle and connects them to a
        device you wear outside your body. You go home and use it for about a week.
      </P>
      <P>
        Before you start, pick an activity you want to get easier, such as walking to a
        nearby store. Afterward, go over your pain and what you could do with your
        clinician. Ask what happens if the trial is uncomfortable.
      </P>
      <P>
        In one review, about 16% of people did not go on to an implant after the trial.
        A good week cannot promise lasting relief.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="who-and-evidence" />
      <EvidenceTable table={article.studyTable} />
      <EvidenceFigure />
      <P>
        <strong>Painful diabetic nerve damage.</strong> In a trial of 216 people, 79% of
        those with a stimulator had at least half their pain relieved after three
        months. With usual care alone, it was 5%. Read more about{" "}
        <Link className={link} href="/conditions/diabetic-neuropathy">diabetic neuropathy</Link>.
      </P>
      <P>
        <strong>Complex regional pain syndrome.</strong> In a small trial, pain fell more
        with a stimulator plus physical therapy than with physical therapy alone. There
        was no clear gain in what people could do. Read more about{" "}
        <Link className={link} href="/conditions/crps">CRPS</Link>.
      </P>
      <P>
        In both trials, people knew which treatment they had. Hopes for a new device, and
        the extra care that comes with it, can affect how people rate their pain.
      </P>

      <H2 id="placebo">Does it work better than placebo?</H2>
      <P>
        In a placebo trial, everyone has the implant, but it is switched on for only part
        of the time. This helps show what the pulses themselves do.
      </P>
      <P>
        One trial tested 50 people who still had leg pain after back surgery. Their
        disability improved by about the same amount whether the device was sending
        burst pulses or not. This trial used one type of stimulation, so others may
        differ.
      </P>
      <P>
        A 2023 Cochrane review of <strong>low back pain</strong> found that stimulation
        probably does not improve pain, function or quality of life more than placebo at
        six months. That result came from the same 50-person trial. The reviewers did not
        support using stimulators for low back pain outside a clinical trial.
      </P>
      <P>
        Reviews that compare stimulators with usual medical care are more favorable. A
        2024 review of 13 studies found less back and leg pain at six months. Some of its
        authors were funded by a device maker, and it did not compare stimulators with
        placebo.
      </P>

      <H2 id="newer-devices">What are the newer types?</H2>
      <P>
        Older devices cause a tingling feeling where the pain is. Newer types include:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>
          <strong>High-frequency and burst stimulation</strong>, which can work without
          tingling. In a 2026 review, burst lowered pain about 1.3 points more than older
          stimulation on a 10-point scale, but quality of life was not clearly better.
        </li>
        <li>
          <strong>Dorsal root ganglion (DRG) stimulation</strong>, which targets a small
          cluster of nerve cells. In a trial of leg pain from CRPS or nerve injury, 81% had
          at least half their pain relieved at three months, compared with 56% with standard
          stimulation.
        </li>
        <li>
          <strong>Closed-loop stimulation</strong>, which adjusts itself as you move. In a
          trial of back and leg pain, it helped more people than a device that did not
          adjust, and the difference lasted three years. Both groups had real stimulation,
          so the trial cannot show how either compares with placebo.
        </li>
      </ul>

      <H2 id="limits">What are the risks and limits?</H2>
      <P>
        A stimulator needs surgery. Problems can include infection, bleeding, nerve injury,
        pain near the device, and leads that move or break. In a 2026 review of 33 studies,
        24% of people had at least one problem, and 3% had a serious one.
      </P>
      <P>
        <strong>Relief can fade.</strong> Another 2026 review found that after three years,
        about 12% of people had the device removed. About another third had less than half
        their pain relieved.
      </P>
      <P>
        <strong>It may not replace other treatment.</strong> A study of insurance records
        compared 1,260 people who had stimulators with similar people who did not. After two
        years, they were just as likely to be taking opioids long term.
      </P>
      <P>
        The device can also affect whether you can have an MRI. Ask about this before you
        choose one. After surgery, call your team right away for fever, spreading redness or
        fluid from the wound. Get emergency care for new leg weakness, new numbness, or new
        trouble with your bladder or bowels.
      </P>

      <H2 id="specialist">When should I ask about it?</H2>
      <P>
        It may be worth asking about if you have long-lasting nerve pain that limits your
        life, and medicines and other{" "}
        <Link className={link} href="/treatments/interventional-procedures">procedures</Link> have not helped enough. You
        will usually have a mental health check as part of the process. This is to help plan
        your care, not because your pain is not real.
      </P>
      <P>
        Questions to ask:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>What is causing my pain, and what do trials show for that cause?</li>
        <li>Were those trials compared with placebo?</li>
        <li>How many of your patients need another operation or have the device removed?</li>
        <li>What other options do I have if I decide not to do this?</li>
      </ul>
      <P>
        Read about{" "}
        <Link className={link} href="/future-of-pain-medicine/neuromodulation">other kinds of nerve stimulation</Link>{" "}
        being studied.
      </P>
    </div>
  );
}
