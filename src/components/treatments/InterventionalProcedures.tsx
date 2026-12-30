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
        "A temporary response to a nerve block can help guide a decision about further treatment.",
        "Epidural steroid injections may offer modest, short-term relief for radiating nerve pain such as sciatica.",
        "A temporary spinal cord stimulation trial can help assess the benefits and drawbacks before an implant.",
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
        Nearly every procedure in the toolbox aims at one of a few
        addresses: the <strong>epidural space</strong> around irritated
        nerve roots; the <strong>small nerves serving the facet
        joints</strong> that stiffen with age; the{" "}
        <strong>sympathetic nerve chains</strong> involved in conditions
        like{" "}
        <Link href="/conditions/crps" className={link}>
          CRPS
        </Link>{" "}
        and upper-abdominal cancer pain; painful <strong>joints and
        muscle trigger points</strong>; and, for the implanted devices,
        the <strong>spinal cord and its nerve-root ganglia</strong>
        themselves. Clinicians often use live X-ray or ultrasound to guide
        placement. Sedation and recovery time vary by procedure.
      </P>

      <H2 id="blocks">Injections and blocks, and the question inside them</H2>
      <P>
        The most familiar procedure is the{" "}
        <Link href="/treatments/epidural-steroid-injections" className={link}>
          epidural steroid injection
        </Link>
        : for radiating nerve-root pain like{" "}
        <Link href="/conditions/sciatica" className={link}>
          sciatica
        </Link>
        , reviews show real but modest, mostly short-term relief, and
        little benefit for ordinary back pain. A different type of injection,
        a diagnostic block, can give clues about which nerves are involved.
        This can help guide a discussion about{" "}
        <Link href="/treatments/nerve-blocks-and-rfa" className={link}>
          radiofrequency ablation
        </Link>
        .
      </P>

      <H2 id="rfa">Radiofrequency ablation: test, then treat</H2>
      <P>
        For pain from the facet joints, the sequence is a diagnostic
        medial branch block, then heat to quiet those same nerves if the
        block answered yes. The{" "}
        <Link href="/treatments/nerve-blocks-and-rfa" className={link}>
          nerve blocks and radiofrequency ablation
        </Link>{" "}
        page covers that two-step logic, how long relief lasts, what the
        MINT trials found, and why NICE still considers denervation after
        a positive block.
      </P>

      <H2 id="stimulators">Stimulators: the therapy you can test-drive</H2>
      <P>
        Neuromodulation is the interventional world&rsquo;s deepest
        evidence story. The{" "}
        <Link href="/treatments/spinal-cord-stimulation" className={link}>
          spinal cord stimulation
        </Link>{" "}
        page covers the trial-first implant, who it helps, the newer
        waveforms, and the real limits.{" "}
        <Link href="/future-of-pain-medicine/neuromodulation" className={link}>
          Next-generation neuromodulation
        </Link>{" "}
        is where the hardware is headed.
      </P>

      <H2 id="pumps">Pumps, and the periphery</H2>
      <P>
        <Link href="/treatments/intrathecal-pumps" className={link}>
          Intrathecal pumps
        </Link>{" "}
        deliver medication into the spinal fluid, mostly for cancer pain
        that outruns pills.{" "}
        <Link href="/treatments/vertebroplasty-and-kyphoplasty" className={link}>
          Cement augmentation
        </Link>{" "}
        of painful spinal fractures has sham-controlled trials that did
        not beat a simulated procedure. A useful rule: the clinician who
        volunteers the evidence&rsquo;s limits is the one to trust with
        the needle. Joint cortisone shots are a different address, covered
        under{" "}
        <Link href="/treatments/joint-steroid-injections" className={link}>
          joint steroid injections
        </Link>
        .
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
