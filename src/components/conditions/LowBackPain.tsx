import { figureSources } from "@/lib/figureSources";
import GlossaryLink from "@/components/GlossaryLink";
import VisitQuestions from "./VisitQuestions";
import Link from "next/link";
import { JournalFigure } from "@/components/science/JournalFigure";
import { Callout, Figure, H2, KeyTakeaways, P, PullQuote } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/** A schematic, with candidate structures identified by leader lines. */
export function GeneratorsFigure() {
  return (
    <JournalFigure
      title="What can hurt in the lower back"
      description="A schematic of the lower spine and sacrum, with five possible sources of pain labeled: muscles and ligaments, a disc, a facet joint, a nerve root, and a sacroiliac joint."
      sources={figureSources.lowBack}
      caption="Several structures in the lower back can contribute to pain. Similar changes can appear on scans of people without pain, so an image alone may not identify the cause."
      height={290}
    >
      <g stroke="currentColor" strokeWidth="1.8" fill="none">
        <rect x="31" y="30" width="18" height="165" rx="9" />
        {[32, 94, 156].map((y) => (
          <rect key={y} x="69" y={y} width="67" height="34" rx="5" />
        ))}
        {[72, 134].map((y) => (
          <g key={y}>
            <rect x="76" y={y} width="53" height="16" rx="4" />
            <circle cx="145" cy={y + 8} r="5" />
            <path d={`M70 ${y + 7}q-12 4 -19 21`} />
          </g>
        ))}
        <path d="M70 198h65l-12 42-20 15-20-15zM76 206l12 31m41-31-12 31" />
      </g>
      <g className="diagram-rule" strokeWidth="1.5" fill="none">
        <path d="M40 48H174M110 80H174M145 142H174M58 155v45h116M121 229v25h53" />
      </g>
      <g fill="currentColor">
        {[[40, 48], [110, 80], [145, 142], [58, 155], [121, 229]].map(([x,y]) => (
          <circle key={x} cx={x} cy={y} r="3" />
        ))}
      </g>
      <g className="diagram-label" fontSize="16" fontWeight="600">
        <text x="180" y="43">Muscles &amp;</text>
        <text x="180" y="61">ligaments</text>
        <text x="180" y="85">Disc</text>
        <text x="180" y="147">Facet joint</text>
        <text x="180" y="205">Nerve root</text>
        <text x="180" y="259">Sacroiliac joint</text>
      </g>
    </JournalFigure>
  );
}

/**
 * Figure 2 – the honest census: how often back pain has a nameable cause.
 * The 9% segment illustrates the reported 5–10% range.
 */
function CausesBarFigure() {
  return (
    <Figure figureTitle="Causes of low back pain in primary care" caption="Low back pain in primary care: about 90% has no single identifiable cause, 5–10% comes from a nerve root, and about 1% has a serious cause (Hartvigsen 2018).">
      <svg aria-hidden="true" viewBox="0 0 100 6" className="block h-auto w-full">
        <path d="M0 0H90V6H0Z" fill={FIG.nerve} />
        <path d="M90 0H99V6H90Z" fill={FIG.signal} />
        <path d="M99 0H100V6H99Z" fill={FIG.caution} />
      </svg>
      <dl className="mt-4 space-y-3 text-sm text-slate-800">
        <div className="border-s-4 ps-3" style={{ borderColor: FIG.nerve }}>
          <dt className="font-semibold">Non-specific · about 9 in 10</dt>
          <dd>No single cause can be found. Muscles, ligaments, discs or joints may be involved. It usually gets better on its own.</dd>
        </div>
        <div className="border-s-4 ps-3" style={{ borderColor: FIG.signal }}>
          <dt className="font-semibold">Nerve-root pain · about 5–10%</dt>
        </div>
        <div className="border-s-4 ps-3" style={{ borderColor: FIG.caution }}>
          <dt className="font-semibold">Serious causes · about 1%</dt>
          <dd>Includes fracture, infection, inflammatory disease, or cancer.</dd>
        </div>
      </dl>
    </Figure>
  );
}

export default function LowBackPain() {
  return (
    <div>
      <P>
        Most people have low back pain at some point. The World Health
        Organization estimates that 619 million people were living with it in
        2020, and it is the leading cause of disability worldwide. Most new
        episodes ease within weeks. This guide covers what can hurt, when a
        scan helps, what you can try and which signs need emergency care.
      </P>

      <KeyTakeaways
        items={[
          <>
            In about <strong>90% of cases</strong>, no single cause can be
            found. That is a normal result. It does not mean something was
            missed.
          </>,
          <>
            Scans often show worn discs in people who have no pain, so an early
            MRI rarely changes treatment.
          </>,
          <>
            <strong>Staying gently active</strong> helps most backs recover
            faster than bed rest.
          </>,
          <>
            New groin numbness, bladder or bowel trouble, or worsening leg
            weakness needs <strong>emergency care</strong>.
          </>,
        ]}
      />

      <H2 id="what-can-hurt">What can hurt in the lower back</H2>
      <GeneratorsFigure />
      <P>
        Your lower spine has five bones, called vertebrae. Discs cushion them,
        and small facet joints link them. Ligaments and deep muscles hold them
        steady. The sacroiliac joints connect the spine to the pelvis, and
        nerve roots pass through on their way to the legs.
      </P>
      <P>
        Any of these parts can hurt. A strained muscle, a sore joint and a
        bulging disc can all feel much the same: &ldquo;my lower back
        hurts.&rdquo;
      </P>

      <H2 id="non-specific">Why there is often no single cause</H2>
      <CausesBarFigure />
      <P>
        In about <strong>90% of cases</strong>, no test can tie low back pain to
        one structure. Clinicians call this{" "}
        <strong>non-specific low back pain</strong>. The pain is real. The parts
        of the back sit close together and can send pain to the same places, so
        it is hard to tell them apart.
      </P>
      <PullQuote>
        You can get good care for back pain without knowing exactly which part
        hurts.
      </PullQuote>
      <P>
        Non-specific pain can still be severe. Two questions matter more than
        which part hurts: is there a sign of something dangerous, and what will
        help you recover? Serious causes are uncommon, at about 1% of cases.
      </P>
      <P>
        When back pain lasts for months, it can become{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>
          mixed pain
        </Link>
        . Sore tissue, irritated nerves and a more sensitive nervous system can
        all add to it.
      </P>

      <H2 id="imaging">What an MRI can and can&rsquo;t tell you</H2>
      <P>
        A scan shows structure. It cannot show pain. One large review looked at
        scans of adults with <em>no back pain</em>. It found worn discs in{" "}
        <strong>37% of 20-year-olds</strong> and{" "}
        <strong>96% of 80-year-olds</strong>. Bulging discs appeared in 30% of
        20-year-olds and 84% of 80-year-olds. Many of these changes are a normal
        part of aging.
      </P>
      <P>
        That is why major guidelines advise <em>against</em> an early scan
        unless you have red flags or significant nerve symptoms. An early scan
        rarely changes treatment. It can also bring worrying words, such as
        &ldquo;degeneration,&rdquo; into a back that is already healing.
      </P>
      <P>
        A normal scan does not mean your pain isn&rsquo;t real.{" "}
        <Link href="/understanding-pain/how-pain-works" className={link}>
          Your nervous system makes pain
        </Link>
        , and a scan cannot picture that.
      </P>

      <H2 id="nerve-pain">Could leg pain be sciatica or spinal stenosis?</H2>
      <P>
        Where the pain travels and what changes it can help a clinician decide
        what to examine. These patterns can overlap. Spinal stenosis can also
        irritate a nerve root and cause sciatica.
      </P>
      <dl className="my-5 space-y-4 text-body">
        <div>
          <dt className="font-bold">Pain mainly in the lower back</dt>
          <dd>Describe which movements hurt and whether the pain spreads into your buttocks or legs.</dd>
        </div>
        <div>
          <dt className="font-bold"><Link className={link} href="/conditions/sciatica#recognizing">Sciatica</Link></dt>
          <dd>Sharp, burning or electric pain may travel from the buttock down one leg. Mention tingling, numbness or changes in strength.</dd>
        </div>
        <div>
          <dt className="font-bold"><Link className={link} href="/conditions/spinal-stenosis#claudication">Lumbar spinal stenosis</Link></dt>
          <dd>Standing or walking may bring on leg pain or heaviness. Tell your clinician if sitting or leaning forward helps.</dd>
        </div>
      </dl>

      <H2 id="red-flags">When does low back pain need emergency care?</H2>
      <Callout tone="caution" title="Go to an emergency department immediately">
        With back pain, any of these signs can indicate a nerve emergency. Watch for
        new numbness around the groin or inner thighs, new trouble passing urine
        or controlling the bladder or bowels, or worsening leg weakness.
        Do not wait for all the signs to appear.
      </Callout>
      <P>
        These changes can occur with <GlossaryLink>cauda equina syndrome</GlossaryLink>,
        a rare compression of nerves at the base of the spine. Prompt treatment
        can help prevent permanent loss of function.
      </P>
      <P>
        Back pain after major trauma or with fever also needs immediate evaluation.
        Tell a clinician promptly about unexplained weight loss, pain that is
        worst at rest or at night, or a history of cancer or osteoporosis.
      </P>

      <H2 id="treatment">How low back pain is treated today</H2>
      <P>
        <strong>Movement usually helps more than rest.</strong> Bed rest was
        once standard advice, but it can slow recovery. For a new episode, the
        American College of Physicians suggests starting without medicine.
        Options include heat, massage, acupuncture and spinal manipulation. Most
        people improve over time whichever they choose. Return to your usual
        activities step by step.
      </P>
      <P>
        If pain lasts, the guideline still starts without medicine. Options
        include exercise, a rehabilitation program, yoga, tai chi, mindfulness
        training and cognitive behavioral therapy. These can build strength and confidence, and help you do
        more of what matters to you.
      </P>
      <P>
        If those do not help enough, anti-inflammatory medicines are the usual
        first choice of drug. Duloxetine is one second-line option. Opioids come
        last, only when other treatments have failed and after a clear talk
        about risks and benefits. If opioid or other substance use is a worry
        for you or someone you love, the SAMHSA National Helpline is free,
        confidential and open 24/7 at 1-800-662-HELP (4357).
      </P>
      <P>
        Some people are offered injections or radiofrequency ablation, which are
        guided by imaging. Surgery helps most with specific problems, such as
        severe or worsening nerve compression. It helps far less with
        non-specific pain. Ask your clinician which options fit your back and
        your health.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Researchers are testing non-opioid drugs, new forms of{" "}
        <Link href="/future-of-pain-medicine/neuromodulation" className={link}>
          neuromodulation
        </Link>{" "}
        for lasting nerve pain, and{" "}
        <Link href="/future-of-pain-medicine/mind-and-brain" className={link}>
          pain reprocessing therapy
        </Link>
        , which aims to calm an oversensitive pain system. The{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pipeline tracker
        </Link>{" "}
        shows what is being studied and what is approved.
      </P>

      <P>
        <Link className={link} href="/understanding-pain/acute-vs-chronic-pain#reprocessing">What a five-year study of pain reprocessing therapy found</Link>
      </P>

      <H2 id="visit-questions">What should I tell my clinician?</H2>
      <P>
        For a routine visit, give an example from your day.
        “My back aches when I stand at the sink. Sitting helps, and I can walk to the end of the block.”
        A <Link className={link} href="/pain-diary">weekly pain diary</Link>{" "}
        can help you remember what changed.
      </P>
      <VisitQuestions questions={[
        "What did you find when you checked my movement and strength?",
        "Would an MRI change the treatment plan?",
        "Which activities can I keep doing while I recover?",
        "How could physical therapy help with tasks I find difficult?",
        "When should we reassess if daily activities are still difficult?",
      ]} />

      <P>
        <Link className={link} href="/future-of-pain-medicine/neuroinflammation#back-pain">Did targeting neuroinflammation reduce chronic low back pain?</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/epigenetics#yoga">What yoga studies found about DNA marks and back pain</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/precision-pain-medicine#mechanism">How matching back care to disability risk affected daily function</Link>
      </P>

      <P>
        <Link className={link} href="/understanding-pain/pain-and-sleep#care">When nighttime back pain needs medical care</Link>
      </P>

      <H2 id="specialist">When to see a pain specialist</H2>
      <P>
        Ask about{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          pain medicine
        </Link>{" "}
        if back pain still limits your life after six to twelve weeks of care.
        Ask sooner if you have significant nerve symptoms. A specialist can look
        for what is driving the pain and coordinate therapy, medicines and
        procedures.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains how to get there.
      </P>
    </div>
  );
}
