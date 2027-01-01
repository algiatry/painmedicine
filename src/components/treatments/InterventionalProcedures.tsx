import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import GuideCallout from "@/components/GuideCallout";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";
import { SpineSide } from "../anatomy/SpineSide";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – the precision map: where the main procedures aim, on the
 * spine's side view. SpineSide's first page use.
 */
function TargetsFigure() {
  return (
    <Figure sources={figureSources.procedureTargets}
      caption="These procedures have different targets. An epidural injection delivers medicine near a spinal nerve root. Radiofrequency ablation can target small nerves serving a facet joint. A spinal cord stimulator uses leads in the epidural space. The diagram simplifies their positions.">
      <svg
        role="img"
        aria-labelledby="tgt-title tgt-desc"
        viewBox="0 0 680 360"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="tgt-title">Where interventional procedures aim</title>
        <desc id="tgt-desc">
          A side view of the spine with the lumbar region highlighted. An
          amber marker sits at a lumbar nerve root for epidural injection; a
          second marker sits at the facet-joint line for radiofrequency
          ablation; a dashed lead runs along the spinal canal for a
          stimulator. Labels identify each target.
        </desc>

        <g transform="translate(70 8) scale(0.74)">
          <SpineSide highlight="lumbar" />
        </g>

        {/* epidural / nerve-root target (anterior lumbar) */}
        <circle cx="118" cy="232" r="11" fill={FIG.signalTint} opacity="0.9" />
        <circle cx="118" cy="232" r="5" fill={FIG.signal} />

        {/* facet / RFA target (posterior lumbar) */}
        <circle cx="172" cy="244" r="11" fill={FIG.signalTint} opacity="0.9" />
        <circle cx="172" cy="244" r="5" fill={FIG.signal} />

        {/* stimulator lead along the canal */}
        <path
          d="M160 132 C163 160 166 195 167 220"
          fill="none"
          stroke={FIG.nerveDark}
          strokeWidth="3"
          strokeDasharray="7 5"
          strokeLinecap="round"
        />
        <rect x="154" y="118" width="12" height="18" rx="4" fill={FIG.nerveTint} stroke={FIG.nerveDark} strokeWidth="2" />

        {/* labels */}
        <g fontSize="14" fontWeight="700" fill={FIG.ink}>
          <text x="330" y="84">Stimulator lead</text>
          <text x="330" y="196">Epidural injection</text>
          <text x="330" y="300">Radiofrequency ablation</text>
        </g>
        <g fontSize="12" fill={FIG.textMid}>
          <text x="330" y="103">in the epidural space, pulsing the cord –</text>
          <text x="330" y="119">placed after a take-home trial</text>
          <text x="330" y="215">medication delivered around the</text>
          <text x="330" y="231">irritated nerve root</text>
          <text x="330" y="319">heat quiets the small nerves serving</text>
          <text x="330" y="335">the arthritic facet joints</text>
        </g>
        <g stroke={FIG.line} strokeWidth="1.5" fill="none">
          <path d="M322 90 Q250 100 172 126" />
          <path d="M322 204 Q230 216 131 230" />
          <path d="M322 306 Q250 290 184 248" />
        </g>
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – the window rule: what each procedure buys, honestly, and what
 * every window is for.
 */
function WindowsFigure() {
  const rows = [
    { label: "Steroid injection", w: 120, note: "weeks to a few months" },
    { label: "Radiofrequency ablation", w: 260, note: "months for some people" },
    { label: "Stimulator (after a trial)", w: 430, note: "benefit may continue for years" },
  ];
  return (
    <Figure sources={figureSources.procedureDuration}
      caption="The bars illustrate possible time frames for people who experience relief. They use different time scales. Follow-up studies of stimulation track people using a device over time. The bars cannot predict how long relief will last or compare success rates.">
      <svg
        role="img"
        aria-labelledby="win-title win-desc"
        viewBox="0 0 680 260"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="win-title">How long relief might last</title>
        <desc id="win-desc">
          Some people experience weeks of relief after an injection, months after
          ablation or years with a stimulator. Others have little or no relief.
        </desc>

        {rows.map((r, i) => {
          const y = 36 + i * 62;
          return (
            <g key={r.label}>
              <text x="24" y={y + 19} fontSize="13.5" fontWeight="700" fill={FIG.ink}>
                {r.label}
              </text>
              <rect x="216" y={y} width="440" height="28" rx="6" fill={FIG.ground} />
              <rect x="216" y={y} width={r.w} height="28" rx="6" fill={FIG.nerve} />
              <text x="222" y={y + 47} fontSize="11.5" fill={FIG.textMid}>
                {r.note}
              </text>
            </g>
          );
        })}
        <text x="216" y="242" fontSize="12.5" fontWeight="700" fill={FIG.signalText}>
          Relief varies and may fade.
        </text>
      </svg>
    </Figure>
  );
}

export default function InterventionalProcedures() {
  return (
    <div>
      <P>
        Start by asking what the procedure is meant to do. A diagnostic block
        can help narrow down a possible source of pain. A treatment may aim to
        reduce symptoms enough to walk farther, sleep better or participate in
        rehabilitation. One procedure can serve both purposes.
      </P>
      <KeyTakeaways items={[
        "A nerve block can help show where pain comes from. Relief may be brief.",
        "Epidural steroid injections may ease sciatica a little for a short time. They have not been shown to help spinal stenosis.",
        "Spinal cord stimulators have helped some kinds of nerve pain. A Cochrane review did not support them for low back pain.",
      ]} />

      <GuideCallout
        id="procedure-guides"
        title="Which procedure did your clinician mention?"
        tocLabel="Find your procedure"
        guides={[
          {
            href: "/treatments/epidural-steroid-injections",
            title: "Epidural steroid injections",
            description: "What the injection is used for, how long relief may last, and which risks to discuss.",
          },
          {
            href: "/treatments/nerve-blocks-and-rfa",
            title: "Nerve blocks and radiofrequency ablation",
            description: "Why a clinician may start with a nerve block and how the results can inform the next step.",
          },
          {
            href: "/treatments/spinal-cord-stimulation",
            title: "Spinal cord stimulation",
            description: "What happens during a stimulator trial and what to consider before an implant.",
          },
        ]}
      />

      <H2 id="risks">What risks and recovery questions should I ask about?</H2>
      <P>
        The risk of bleeding, infection or nerve injury depends on the procedure
        and your health. Tell the care team about allergies, recent infections
        and all medicines, especially blood thinners. Ask for instructions
        before changing any medicine.
      </P>
      <ul className="my-5 list-disc space-y-3 ps-6">
        <li>What alternatives do I have, including waiting or continuing my current care?</li>
        <li>Will I need sedation, a ride home or time away from work?</li>
        <li>What symptoms after the procedure require emergency care? Who can I reach after hours?</li>
        <li>For an implant, what could lead to another operation to adjust or remove it?</li>
      </ul>
      <P>
        <Link className={link} href="/visit-checklist">Bring a printable visit checklist</Link>{" "}
        and ask for written recovery instructions specific to the procedure.
      </P>

      <H2 id="the-map">Where do pain procedures work?</H2>
      <TargetsFigure />
      <P>
        Most procedures aim at one of these places:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>The epidural space</strong>, around irritated nerve roots in the spine.</li>
        <li><strong>Small nerves</strong> that serve the joints at the back of the spine, called facet joints.</li>
        <li>
          <strong>Sympathetic nerves</strong>, which may be involved in{" "}
          <Link className={link} href="/conditions/crps">CRPS</Link> and some cancer pain in the upper belly.
        </li>
        <li><strong>Painful joints or tight spots</strong> in muscles.</li>
        <li><strong>The spinal cord</strong> or nearby nerve clusters, for implanted devices.</li>
      </ul>
      <P>
        Clinicians often use X-ray or ultrasound to guide the needle. Sedation and
        recovery time vary.
      </P>

      <H2 id="blocks">What do injections and nerve blocks do?</H2>
      <P>
        An{" "}
        <Link className={link} href="/treatments/epidural-steroid-injections">epidural steroid injection</Link>{" "}
        puts anti-inflammatory medicine near an irritated nerve root. For{" "}
        <Link className={link} href="/conditions/sciatica">sciatica</Link>, a review of 30 trials found a small
        benefit that did not last. It found no clear benefit for spinal stenosis.
      </P>
      <P>
        A <strong>diagnostic block</strong> is different. It numbs a nerve for a
        short time to see if that nerve is carrying your pain. The result can help
        you decide about{" "}
        <Link className={link} href="/treatments/nerve-blocks-and-rfa">radiofrequency ablation</Link>.
      </P>

      <H2 id="rfa">What is radiofrequency ablation?</H2>
      <P>
        Radiofrequency ablation uses heat to stop small nerves from sending pain
        signals. It is mainly used for facet joint pain in the spine. You have a
        test block first. If that eases your pain, ablation may be an option.
      </P>
      <P>
        Results are mixed. In three trials, adding it to an exercise program did not
        bring a meaningful extra benefit for long-lasting low back pain. Some
        guidelines still consider it after a successful test block. Read{" "}
        <Link className={link} href="/treatments/nerve-blocks-and-rfa">how the evidence compares</Link>.
      </P>

      <H2 id="stimulators">What is a spinal cord stimulator?</H2>
      <P>
        A{" "}
        <Link className={link} href="/treatments/spinal-cord-stimulation">spinal cord stimulator</Link> is a small
        implanted device that sends electrical pulses to the spinal cord. You try a
        temporary version first, to see if it helps in daily life.
      </P>
      <P>
        Trials have found relief for painful diabetic nerve damage and CRPS, though
        people usually knew which treatment they had. <strong>Low back pain is
        different.</strong> A 2023 Cochrane review found that a stimulator probably
        does not ease it more than placebo at six months. Ask which kind of pain
        you have, and what the studies show for it.
      </P>
      <P>
        Read about{" "}
        <Link className={link} href="/future-of-pain-medicine/neuromodulation">newer kinds of nerve stimulation</Link>.
      </P>

      <H2 id="pumps">What other procedures are there?</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>
          <Link className={link} href="/treatments/intrathecal-pumps">Pain pumps</Link> send medicine into the
          fluid around the spinal cord. They are used mostly for cancer pain when
          other treatment is not enough.
        </li>
        <li>
          <Link className={link} href="/treatments/vertebroplasty-and-kyphoplasty">Vertebroplasty</Link> puts
          bone cement into a broken bone in the spine. In trials, it did not work
          better than a pretend procedure.
        </li>
        <li>
          <Link className={link} href="/treatments/joint-steroid-injections">Joint steroid injections</Link> put
          anti-inflammatory medicine into a sore joint.
        </li>
      </ul>
      <P>
        Ask your clinician what the evidence does not show, as well as what it does.
      </P>

      <H2 id="window-rule">How long might relief last?</H2>
      <WindowsFigure />
      <P>
        A numbing block may last hours. Other treatments can help for weeks
        or months, and some people get little or no relief. Temporary improvement
        after a block cannot guarantee the outcome of a later procedure.
      </P>
      <P>
        Before treatment, choose a daily activity to track alongside pain.
        For example, record how long you can stand to prepare a meal. Ask
        when to reassess and what to do if relief fades. The{" "}
        <Link className={link} href="/understanding-pain/measuring-pain">guide to measuring pain</Link>{" "}
        explains how to describe changes at a follow-up visit.
      </P>

      <H2 id="specialist">What does an interventional pain specialist do?</H2>
      <P>
        An interventional pain specialist evaluates what might be causing
        your pain and whether a procedure could help. A consultation gives
        you a chance to discuss other options before deciding. Ask the
        specialist to explain the goal in your case.
      </P>
      <ul className="my-5 list-disc space-y-3 ps-6">
        <li><strong>Testing a possible source of pain.</strong> If a nerve block
          gives me temporary relief, what would that suggest? What would we
          do differently if it gave me no relief?</li>
        <li><strong>Treating symptoms.</strong> Which activity might become
          easier? When should we check whether the benefit was worth the
          risks and recovery time?</li>
      </ul>
      <P>
        Learn about <Link href="/what-is-pain-medicine" className={link}>pain medicine training</Link>,
        see how to <Link href="/find-help#certified" className={link}>check a specialist’s credentials</Link>{" "}
        or <Link href="/find-help#questions" className={link}>prepare questions for a first visit</Link>.
      </P>
    </div>
  );
}
