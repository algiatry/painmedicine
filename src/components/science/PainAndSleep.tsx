import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "./Figure";
import { FIG } from "@/lib/fig";

function CycleFigure() {
  return (
    <Figure sources={figureSources.sleepCycle}
      caption="Pain and sleep problems can occur together. In several studies that followed people over time, poor sleep predicted later pain more strongly than pain predicted later sleep problems. The arrows show associations.">
      <svg
        role="img"
        aria-labelledby="cycle-title cycle-desc"
        viewBox="0 0 680 250"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="cycle-title">The pain and sleep cycle</title>
        <desc id="cycle-desc">
          Two boxes labeled &ldquo;a bad night&rdquo; and &ldquo;a worse pain
          day&rdquo; joined by two curved arrows. The arrow from bad night to
          worse pain day is thicker, marked as the stronger direction.
        </desc>
        <defs>
          <marker
            id="arrow-strong"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill={FIG.signalDark} />
          </marker>
          <marker
            id="arrow-weak"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill={FIG.muted} />
          </marker>
        </defs>

        {/* a bad night */}
        <rect x="30" y="90" width="180" height="70" rx="14" fill={FIG.ground} stroke={FIG.faint} strokeWidth="1.5" />
        <path
          d="M132 111 a17 17 0 1 0 4 24 a14 14 0 0 1 -4 -24 z"
          fill={FIG.textMid}
        />
        <text x="120" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          A bad night
        </text>

        {/* a worse pain day */}
        <rect x="470" y="90" width="180" height="70" rx="14" fill={FIG.signalGround} stroke={FIG.signal} strokeWidth="1.5" />
        <g stroke={FIG.signalDark} strokeWidth="2.2" strokeLinecap="round">
          <line x1="548" y1="106" x2="556" y2="122" />
          <line x1="560" y1="102" x2="560" y2="120" />
          <line x1="572" y1="106" x2="564" y2="122" />
        </g>
        <text x="560" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
          A worse pain day
        </text>

        {/* strong arrow: sleep -> pain (top) */}
        <path
          d="M215 95 Q340 30 465 95"
          fill="none"
          stroke={FIG.signalDark}
          strokeWidth="5"
          strokeLinecap="round"
          markerEnd="url(#arrow-strong)"
        />
        <text x="340" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.signalText}>
          The stronger direction
        </text>
        <text x="340" y="54" textAnchor="middle" fontSize="12" fill={FIG.signalTextDark}>
          poor sleep predicts future pain
        </text>

        {/* weak arrow: pain -> sleep (bottom) */}
        <path
          d="M465 158 Q340 222 215 158"
          fill="none"
          stroke={FIG.muted}
          strokeWidth="2.5"
          strokeLinecap="round"
          markerEnd="url(#arrow-weak)"
        />
        <text x="340" y="230" textAnchor="middle" fontSize="12" fill={FIG.muted}>
          pain disturbs sleep
        </text>
      </svg>
    </Figure>
  );
}

const CONSOLE = [
  {
    label: "Rested",
    origin: 40,
    accent: FIG.nerve,
    meters: [
      { name: "Pain amplifier (sensory cortex)", pct: 0.4, warn: false },
      { name: "Built-in pain brakes", pct: 0.75, warn: false },
      { name: "Pain-inhibits-pain reflex", pct: 0.7, warn: false },
    ],
  },
  {
    label: "After a sleepless night",
    origin: 400,
    accent: FIG.signalDark,
    meters: [
      { name: "Pain amplifier (sensory cortex)", pct: 0.85, warn: true },
      { name: "Built-in pain brakes", pct: 0.3, warn: false },
      { name: "Pain-inhibits-pain reflex", pct: 0.1, warn: false },
    ],
  },
];

function ConsoleFigure() {
  return (
    <Figure sources={figureSources.sleepLoss}
      caption="Laboratory studies found greater pain sensitivity and weaker pain inhibition after sleep deprivation. The bars show the direction of group findings. Their heights do not represent measured amounts.">
      <svg
        role="img"
        aria-labelledby="console-title console-desc"
        viewBox="0 0 720 240"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="console-title">The pain system, rested vs. sleep-deprived</title>
        <desc id="console-desc">
          Two panels of three meters. Rested: amplifier moderate, pain brakes
          and pain-inhibits-pain reflex high. After a sleepless night: amplifier
          high, brakes low, reflex nearly off.
        </desc>

        <line x1="360" y1="30" x2="360" y2="220" stroke={FIG.soft} strokeWidth="1.5" />

        {CONSOLE.map((p) => {
          const cx = p.origin + 130;
          return (
            <g key={p.label}>
              <text x={cx} y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
                {p.label}
              </text>
              {p.meters.map((m, i) => {
                const y = 84 + i * 48;
                const x = p.origin + 20;
                return (
                  <g key={m.name}>
                    <text x={x} y={y} fontSize="12.5" fill={FIG.textMid}>
                      {m.name}
                    </text>
                    <rect x={x} y={y + 8} width="220" height="10" rx="5" fill={FIG.soft} />
                    <rect
                      x={x}
                      y={y + 8}
                      width={220 * m.pct}
                      height="10"
                      rx="5"
                      fill={m.warn ? FIG.caution : p.accent}
                    />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function PainAndSleep() {
  return (
    <div>
      <KeyTakeaways
        items={[
          <>Notice whether pain builds before bed, starts with a change of position or wakes you later.</>,
          <>You can work on sleep while your care team investigates the pain.</>,
          <>For ongoing insomnia, ask about <strong>cognitive behavioral therapy for insomnia (CBT-I)</strong>.</>,
        ]}
      />

      <H2 id="night">Why is pain worse at night?</H2>
      <P>
        <strong>Your body clock.</strong> In a{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/36103407/">controlled laboratory study</a>,
        sensitivity to pain peaked in the middle of the night and was lowest
        in the afternoon. Researchers could separate this daily rhythm from
        the effects of staying awake. Your own symptoms may follow a different
        schedule.
      </P>
      <P>
        <strong>Nerve pain.</strong> In eight human studies in a{" "}
        <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/34850188/">review of nerve pain</a>,
        pain tended to build during the day and peak in the late evening
        or early night. With <Link className={link} href="/conditions/diabetic-neuropathy">diabetic neuropathy</Link>,
        feet may burn or tingle even before you lie down. A sheet brushing
        your toes can hurt once you get into bed.
      </P>
      <P>
        <strong>Position.</strong> If you feel comfortable reading in a chair
        but wake when you roll onto a sore{" "}
        <Link className={link} href="/conditions/shoulder-pain">shoulder</Link>,
        tell your clinician which position brings on the pain and whether
        turning over relieves it. That detail can be more useful than the
        time on the clock.
      </P>

      <H2 id="care">When should I get medical help?</H2>
      <P>
        <strong>Get emergency care now</strong> for back pain with new
        trouble passing urine, loss of bladder or bowel control, numbness
        around the genitals or anus, or new weakness or numbness in both legs.
      </P>
      <P>
        <strong>Seek urgent care today</strong> for sudden severe back pain,
        pain that gets worse quickly, or back pain with fever, chills or
        feeling generally unwell.
      </P>
      <P>
        <strong>Arrange an appointment</strong> if pain regularly wakes you
        or <Link className={link} href="/conditions/low-back-pain">back pain</Link>{" "}
        is worse at night or stays painful at rest. Mention unexplained weight
        loss. If back pain began before age 45 and has lasted over three
        months, waking in the second half of the night and feeling better
        with movement are clues clinicians use when checking for inflammatory
        back pain. Timing alone cannot confirm it.
      </P>
      <P>
        If someone notices loud snoring, pauses in breathing or gasping,
        ask about <a className={link} href="https://www.nhlbi.nih.gov/health/sleep-apnea/symptoms">sleep apnea</a>.
        Pain may be only one reason your sleep keeps breaking up.
      </P>

      <H2 id="legs">Why do my legs hurt at night?</H2>
      <P>
        <strong>Check for warning signs first.</strong> New pain and swelling in
        one leg can signal a blood clot. Get urgent medical help today if you
        suspect a clot, even if the pain feels like a cramp. If you also have
        chest pain or shortness of breath, call emergency services immediately.
      </P>
      <P>
        Think back to the first thing you noticed when you woke up. Did a
        muscle tighten suddenly, did you feel an urge to move, or did the
        sheet hurt your skin?
      </P>
      <P>
        <strong>A tight knot in the calf.</strong> A leg cramp can make it hard
        to move for a few seconds to several minutes. Gently stretching the
        cramped muscle may help. The calf can still feel sore the next day.
      </P>
      <P>
        <strong>An urge to move as soon as you settle down.</strong> With
        restless legs syndrome (RLS), lying still in the evening can bring on
        tingling or an uncomfortable pulling sensation. Walking may ease it,
        only for the feeling to return when you lie down again.
      </P>
      <P>
        <strong>Burning feet or painful light touch.</strong> If even a light
        sheet stings, or your toes also feel numb, ask about{" "}
        <Link className={link} href="/conditions/neuropathic-pain">nerve pain</Link>.
        Arrange a check for new symptoms, especially if you have diabetes.
      </P>
      <P>
        These patterns can overlap. If symptoms keep interrupting sleep, tell
        your clinician how long each episode lasts and what happens when you
        move. For example, “Walking helps, but the tingling comes back within
        five minutes of lying down.”
      </P>

      <H2 id="tonight">What can I try tonight?</H2>
      <ol className="my-5 list-decimal space-y-3 pl-5">
        <li><strong>Ease pressure.</strong> Try a comfortable position within
          any movement restrictions from your care team. If sheets hurt your
          feet, loosen the covers. A bed cradle can lift bedding off sensitive skin.</li>
        <li><strong>If you feel wide awake,</strong> try quiet reading in
          dim light. If you can safely get up, move to a chair until you feel
          sleepy. Keep your path clear and use enough light to avoid a fall.</li>
        <li><strong>Stick to your medication plan.</strong> Check with your
          pharmacist or prescriber before taking an extra dose, changing
          timing or adding a sleep aid.</li>
        <li><strong>Tomorrow morning,</strong> get up at your usual time.
          Avoid driving if you feel sleepy.</li>
      </ol>

      <H2 id="both-ways">Can poor sleep make pain worse the next day?</H2>
      <CycleFigure />
      <P>
        Pain can keep you awake, and a restless night can make familiar pain
        harder to manage. In six of nine studies that looked at both
        directions over time, sleep problems predicted later pain more
        strongly than pain predicted later sleep problems.
      </P>

      <H2 id="one-night">What can change after one night?</H2>
      <P>
        After a night without sleep, healthy volunteers felt pain at lower
        temperatures during a heat test. In a separate diary study, people
        tended to report more pain after a night of poorer sleep quality.
        One rough night does not mean your condition has progressed.
      </P>

      <H2 id="the-brakes">How does sleep loss affect pain control?</H2>
      <ConsoleFigure />
      <P>
        Your <Link className={link} href="/understanding-pain/how-pain-works">nervous system</Link>{" "}
        can sometimes dampen one painful sensation in response to another.
        In a laboratory experiment, that effect weakened after 24 hours awake.
        Repeated stimulation also became more painful. A night of interrupted
        sleep at home may affect you differently from a full night awake in a lab.
      </P>

      <H2 id="how-common">How common is broken sleep with chronic pain?</H2>
      <P>
        Across 12 studies of 3,597 people with chronic non-cancer pain,
        about three in four reported significant sleep problems on a sleep
        quality questionnaire. A high score can prompt a conversation about
        sleep, but it cannot identify what keeps waking you.
      </P>

      <H2 id="what-helps">Does insomnia treatment help with pain?</H2>
      <P>
        CBT-I helps you change habits and thoughts that keep you awake.
        For example, a therapist can help you plan what to do when you
        start worrying about how little time you have left to sleep.
        You can ask about CBT-I alongside{" "}
        <Link className={link} href="/treatments/physical-and-behavioral-therapies">treatment for pain</Link>.
      </P>
      <P>
        A <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/33616613/">randomized trial</a>{" "}
        enrolled 327 older adults with insomnia and osteoarthritis pain.
        Among those who answered the sleep questionnaire at one year,
        the following proportions had scores in the insomnia remission range.
      </P>
      <dl className="my-5 space-y-3 rounded-xl border border-line p-4">
        <div>
          <dt className="font-semibold">Telephone CBT-I</dt>
          <dd>67 of 119 people (56%)</dd>
        </div>
        <div>
          <dt className="font-semibold">Education about sleep and osteoarthritis</dt>
          <dd>33 of 128 people (26%)</dd>
        </div>
      </dl>
      <P>
        The CBT-I group also reported less fatigue at one year. The early
        difference in pain between groups had faded by then. These percentages
        describe insomnia relief. They cannot tell you how many people became pain-free.
      </P>

      <P>
        If the pain starts as you get out of bed, see{" "}
        <Link className={link} href="/understanding-pain/why-do-i-wake-up-in-pain">
          why joints can feel stiff in the morning
        </Link>.
      </P>

      <H2 id="diary">What should I track before my appointment?</H2>
      <P>
        For a few mornings, jot down what you remember without watching
        the clock overnight. Note when pain began, what woke you, what
        helped and how you felt the next day. Here is one example.
      </P>
      <blockquote className="my-4 border-l-2 border-brand pl-4">
        My feet started burning after dinner. I woke twice when the covers
        touched my toes. Loosening the sheet helped me fall asleep again.
        I still felt too tired for my morning walk.
      </blockquote>
      <P>
        Bring your notes and medication list. Alongside a{" "}
        <Link className={link} href="/understanding-pain/measuring-pain">pain score</Link>,
        choose a goal like waking less often or having enough energy for
        that walk. Ask when to review progress.
      </P>
    </div>
  );
}
