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
    <Figure figureTitle="Causes of low back pain in primary care" caption="What's behind low back pain in primary care, to the nearest honest number: ~90% non-specific, ~5–10% nerve-root (radicular) pain, and roughly 1% serious underlying disease (Hartvigsen 2018).">
      <svg aria-hidden="true" viewBox="0 0 100 6" className="block h-auto w-full">
        <path d="M0 0H90V6H0Z" fill={FIG.nerve} />
        <path d="M90 0H99V6H90Z" fill={FIG.signal} />
        <path d="M99 0H100V6H99Z" fill={FIG.caution} />
      </svg>
      <dl className="mt-4 space-y-3 text-sm text-slate-800">
        <div className="border-s-4 ps-3" style={{ borderColor: FIG.nerve }}>
          <dt className="font-semibold">Non-specific · about 9 in 10</dt>
          <dd>No single structure identifiable. Muscles, ligaments, discs, or joints may be involved. Usually self-limiting.</dd>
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
        If your lower back hurts, the most useful thing to know first is how
        ordinary that is. The World Health Organization counts low back pain as
        the single leading cause of disability on Earth – about 619 million
        people were living with it in 2020, a number projected to reach 843
        million by 2050. It is not a niche complaint or a personal failing. It
        is close to a universal human experience, and medicine has learned a
        great deal about it, including some things that overturn what most of
        us were taught.
      </P>

      <KeyTakeaways
        items={[
          <>
            In roughly <strong>90% of cases</strong>, no test can pin low back
            pain on a single structure, and that is a normal finding, not a
            missed one.
          </>,
          <>
            Scans often show &ldquo;degeneration&rdquo; in people with no pain
            at all, so an early MRI usually changes nothing but your worry.
          </>,
          <>
            For most backs the evidence favors{" "}
            <strong>movement over rest</strong>: staying gently active speeds
            recovery.
          </>,
          <>
            A short list of red flags, and persistent or nerve-type pain, is
            what tells you when to seek care.
          </>,
        ]}
      />

      <H2 id="what-can-hurt">What can hurt in the lower back</H2>
      <GeneratorsFigure />
      <P>
        The lumbar spine is a load-bearing tower of five vertebrae, cushioned by
        discs, linked by small facet joints, anchored to the pelvis at the
        sacroiliac joints, laced with ligaments, moved by deep layers of muscle,
        and threaded with nerve roots on their way to the legs. Every one of
        those structures has a nerve supply, and every one of them can generate
        pain. A strained muscle after unfamiliar lifting, an irritated facet
        joint, a disc bulge pressing near a nerve root, an arthritic sacroiliac
        joint – all of them present, from the inside, as the same thing:
        &ldquo;my lower back hurts.&rdquo;
      </P>

      <H2 id="non-specific">Why &ldquo;non-specific&rdquo; is the accurate answer</H2>
      <CausesBarFigure />
      <P>
        Here is the fact that surprises almost everyone: in roughly{" "}
        <strong>90% of cases</strong>, no test can confidently pin low back pain
        on one structure. Clinicians call this{" "}
        <strong>non-specific low back pain</strong> – not because the pain
        isn&rsquo;t real, but because the back&rsquo;s many pain-capable parts
        sit millimeters apart, refer pain to the same places, and hurt in the
        same vocabulary. The Lancet&rsquo;s landmark review of the field is
        blunt about it: low back pain is a symptom, not a disease, and for most
        people a precise anatomical diagnosis is neither possible nor necessary
        for good care.
      </P>
      <PullQuote>
        Low back pain is a symptom, not a disease, and for most people, a
        precise anatomical diagnosis is neither possible nor necessary for good
        care.
      </PullQuote>
      <P>
        Non-specific also does not mean mild. It simply means the useful
        questions change, from &ldquo;which structure?&rdquo; to &ldquo;is
        anything dangerous going on?&rdquo; (usually no) and &ldquo;what will
        help this settle?&rdquo;. And when back pain persists, it often stops
        being one mechanism at all: long-lasting low back pain is the classic{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>
          mixed pain
        </Link>{" "}
        – tissue-driven, nerve-driven, and sensitization-driven features
        layered together.
      </P>

      <H2 id="imaging">What an MRI can and can&rsquo;t tell you</H2>
      <P>
        It feels intuitive that a scan should settle the question. The
        research says otherwise, and the numbers are worth knowing. In a
        systematic review of imaging in <em>pain-free</em> adults, disc
        degeneration was present in <strong>37% of 20-year-olds</strong> and{" "}
        <strong>96% of 80-year-olds</strong>; disc bulges in 30% of pain-free
        20-year-olds and 84% of pain-free 80-year-olds. These findings are so
        common in comfortable backs that researchers describe them as normal
        features of aging – wrinkles on the inside.
      </P>
      <P>
        That is why major guidelines advise <em>against</em> routine early
        imaging for low back pain unless red flags or significant nerve
        symptoms are present. A scan ordered too early rarely changes
        treatment, but it reliably produces alarming-sounding words (degeneration, bulge, desiccation) that can make a recovering back
        feel more fragile than it is. The reverse is equally important: a
        normal scan does not mean the pain isn&rsquo;t real.{" "}
        <Link href="/understanding-pain/how-pain-works" className={link}>
          Pain is made by the nervous system
        </Link>
        , and the scanner photographs structure, not pain.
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
        The modern playbook, distilled from the American College of
        Physicians&rsquo; guideline, starts somewhere many people
        don&rsquo;t expect: <strong>movement, not rest</strong>. Bed rest, the standard advice for most of a century, turned out to slow
        recovery; staying gently active speeds it. For a new episode,
        guidelines favor non-drug care first: heat, massage, spinal
        manipulation, and above all reassurance plus a gradual return to
        normal activity, because most episodes settle substantially within a
        few weeks.
      </P>
      <P>
        When pain persists, the evidence supports treatments that rebuild
        capacity rather than chase the pain: structured exercise therapy,
        physical therapy, and, because a sensitized pain system responds to
        brain-targeted care, approaches like cognitive behavioral therapy and
        mindfulness-based programs. Anti-inflammatory medications are the
        first-line drug class in guidelines; medication choices beyond that,
        including nerve-pain agents and duloxetine, are described territory
        for a conversation with your physician. Opioids sit explicitly at the
        end of the guideline ladder, an option only when other routes have
        failed and after a frank discussion of risks and benefits.
        If you or someone you love is struggling with opioid or other substance use, the SAMHSA National Helpline is free, confidential, and open 24/7 at 1-800-662-HELP (4357). For
        selected cases there are image-guided procedures – injections,
        radiofrequency ablation, and surgery has clear value mainly for
        specific problems like severe or progressive nerve compression, far
        less for non-specific pain.
      </P>
      <P>
        None of this is one-size-fits-all, and none of it is a prescription, which mix fits your back is exactly the conversation to have with your
        clinician. What the evidence does say clearly: for most backs, the
        path runs through movement, time, and confidence, not through the
        strongest available pill.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        Low back pain is one of the frontiers the field is actively working:
        non-opioid drug candidates in trials, smarter{" "}
        <Link href="/future-of-pain-medicine/neuromodulation" className={link}>
          neuromodulation
        </Link>{" "}
        for persistent nerve-related pain, and{" "}
        <Link href="/future-of-pain-medicine/mind-and-brain" className={link}>
          pain-reprocessing research
        </Link>{" "}
        aimed at the sensitized pain system itself. The{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pipeline tracker
        </Link>{" "}
        follows what&rsquo;s in development and what each approach would mean
        for backs like yours.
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
        If back pain is still limiting your life after six to twelve weeks of
        first-line care, or sooner, if nerve symptoms are significant – that
        is squarely the territory of{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          pain medicine
        </Link>
        . A specialist can sort out the mechanism, coordinate the physical and
        procedural options, and treat the pain system itself, not just the
        spine.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains how to get there.
      </P>
    </div>
  );
}
