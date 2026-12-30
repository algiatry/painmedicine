import { figureSources } from "@/lib/figureSources";
import type { Article } from "@/lib/understanding";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import GlossaryLink from "@/components/GlossaryLink";
import VisitQuestions from "./VisitQuestions";
import Link from "next/link";
import { JournalSequence } from "@/components/science/JournalFigure";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import GuidePlate from "../science/MigrainePlate";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

function PhasesFigure() {
  return (
    <JournalSequence
      title="The four phases of a migraine attack"
      source={{ label: "Guide references", href: "#refs-heading" }}
      description="A schematic sequence of prodrome, aura when present, headache, and postdrome. The stages are not drawn to scale."
      sources={figureSources.migrainePhases}
      caption="These are four possible phases of a migraine attack. Some people skip phases, including aura. Symptoms can start before the headache and continue after it eases. The timeline is schematic."
      stages={[
        { name: "Prodrome", lines: ["Hours to a day before", "Yawning, cravings, or mood shifts"] },
        { name: "Aura, when present", lines: ["About 1 in 3 people with migraine", "Can include shimmering zigzags"] },
        { name: "Headache", lines: ["4–72 hours without effective treatment", "Throbbing pain; light or sound sensitivity"] },
        { name: "Postdrome", lines: ["Up to a day after", "Fog and fatigue"] },
      ]}
    />
  );
}

export function EngineFigure({ sourceHref = "#refs-heading" }: { sourceHref?: string }) {
  return (
    <Figure
      sources={figureSources.migrainePathway}
      caption="Migraine pain can occur at the temple or behind the eye. The lines show simplified nerve branches, and the rings mark possible pain sites. CGRP is one messenger involved in pain signaling."
      source={{ label: "Guide references", href: sourceHref }}
    >
      <GuidePlate />
      <dl className="sr-only print:not-sr-only">
        <dt>Possible pain sites</dt>{" "}
        <dd>Amber rings mark the temple and the area behind the eye.</dd>{" "}
        <dt>Trigeminal nerve</dt>{" "}
        <dd>Teal lines show branches serving the forehead, cheek and lower jaw.</dd>{" "}
        <dt>CGRP</dt>{" "}
        <dd>Calcitonin gene-related peptide can bind to a receptor and help transmit pain signals.</dd>
      </dl>
      <p className="mt-3 text-center text-sm text-slate-700">
        Figure references{" "}
        <a className="underline" href="https://my.clevelandclinic.org/health/body/21581-trigeminal-nerve">Trigeminal nerve anatomy</a>
        {" · "}
        <a className="underline" href="https://americanmigrainefoundation.org/resource-library/cgrp-antibodies-and-receptor-blockers/">CGRP signaling</a>
      </p>
    </Figure>
  );
}

export default function Migraine({ article }: { article: Article }) {
  return (
    <div>
      <P>
        How do you describe an attack that starts before your head hurts?
        Changes in energy, concentration or appetite can appear hours before
        pain. After the headache lifts, fatigue can still interrupt your day.
        Tracking the whole episode can make these patterns easier to discuss.
      </P>

      <KeyTakeaways items={[
        "Migraine affects about one person in seven. Symptoms vary across attacks.",
        "An attack can include prodrome, aura, headache and postdrome. Some phases may be absent.",
        "Treating an attack and reducing future migraine days are different goals.",
      ]} />

      <H2 id="phases">An attack is more than a headache</H2>
      <PhasesFigure />
      <P>
        A migraine attack is a sequence, and the headache is its loudest
        middle chapter. Many attacks announce themselves a day early in the{" "}
        <strong>prodrome</strong> (yawning, food cravings, mood shifts,
        neck stiffness) driven by deep brain regions like the hypothalamus
        waking up first. About one in three people then experience{" "}
        <strong>aura</strong>: a slow electrical wave crossing the
        brain&rsquo;s surface, felt most often as shimmering zigzags or a
        growing blind spot. Visual symptoms can spread gradually. An
        individual aura symptom typically lasts 5 to 60 minutes, though some
        can last longer. The <strong>headache phase</strong> brings the signature:
        throbbing, often one-sided pain lasting hours to days, with a
        nervous system so amplified that light, sound, smells, and ordinary
        movement all hurt. And then the <strong>postdrome</strong> – the
        migraine hangover of fog and fatigue that costs many people another
        day. The prodrome hides a useful insight: some famous
        &ldquo;triggers&rdquo; are really early symptoms. Craving chocolate
        may not cause the attack; the attack, already underway, may be
        causing the craving.
      </P>

      <H2 id="engine">The engine: a nerve, a peptide, a sensitive brain</H2>
      <EngineFigure />
      <P>
        For most of a century migraine was blamed on blood vessels
        stretching. The modern picture is neurological. The inherited part
        is a brain whose sensory networks sit closer to their tipping point.
        The attack part is traceable: the <strong>trigeminal nerve</strong>
        (the great sensory nerve of the head) activates and releases{" "}
        <strong>CGRP</strong>, a peptide that inflames the brain&rsquo;s
        pain-sensitive coverings and drives the throbbing, movement-hating
        pain, while brainstem and thalamic circuits amplify every other
        sense. That specificity is the story: CGRP is not a metaphor but a
        molecule, and blocking it works, the arc told in full in{" "}
        <Link href="/future-of-pain-medicine/biologics-and-gene-therapy" className={link}>
          biologics &amp; gene-targeted therapy
        </Link>
        .
      </P>

      <H2 id="triggers">Triggers</H2>
      <P>
        Trigger lists are where migraine advice usually goes to die:
        everything from weather to wine gets blamed, and patients end up
        policing their lives. The evidence supports a humbler model:
        triggers are probabilistic, they stack, and they act on a brain
        whose threshold is already set by sleep, stress, hormones, and
        routine. The highest-yield moves are unglamorous:{" "}
        <strong>regularity</strong> (of sleep, meals, hydration, caffeine,
        and exercise) raises the threshold an attack has to clear.{" "}
        <Link href="/understanding-pain/pain-and-sleep" className={link}>
          Sleep
        </Link>{" "}
        earns special mention: it is one of the few levers with mechanism
        and evidence on its side. A diary can help you spot patterns.
        Something that seems to trigger an attack may actually be an early symptom.
      </P>

      <H2 id="diagnosis">How is migraine diagnosed? When is a headache an emergency?</H2>
      <P>
        <strong>Seek emergency care now</strong> for a sudden, severe headache that
        peaks in seconds, new weakness or trouble speaking, or headache with fever
        and a stiff neck. A first episode of possible aura also needs emergency
        evaluation. Even if you have had migraine for years, a major change in
        pattern or a first severe headache after age 50 needs urgent assessment.
      </P>
      <P>
        Clinicians ask how long attacks last, whether activity makes the pain
        worse and whether nausea or sensitivity to light and sound comes with it.
        No single blood test or scan can confirm migraine. A history and exam
        help determine whether you need other tests.
      </P>
      <P>
        To prepare for a visit, compare the timing of{" "}
        <Link href="/conditions/tension-and-cluster-headache" className={link}>tension, cluster and migraine headaches</Link>.
        Mention pain with chewing or brief electric shocks in the face. Clinicians
        may also consider{" "}
        <Link href="/conditions/tmj-disorders" className={link}>jaw joint and muscle disorders</Link>{" "}
        or <Link href="/conditions/trigeminal-neuralgia" className={link}>trigeminal neuralgia</Link>.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="treatment" />
      <EvidenceTable table={article.studyTable} />
      <P>
        <strong>Acute options</strong> include anti-inflammatory medicines, triptans and some gepants.
        A clinician can review heart and blood vessel conditions, other medicines
        and past side effects before recommending an option. Opioids are generally
        avoided for routine migraine care.
        If you or someone you love is struggling with opioid or other substance use, the SAMHSA National Helpline is free, confidential, and open 24/7 at 1-800-662-HELP (4357).
      </P>
      <P>
        <strong>Preventive options</strong> include certain blood pressure and seizure
        medicines, antidepressants, CGRP antibodies and preventive gepants.
        Botulinum toxin injections are an option for chronic migraine.
        <Link href="/treatments/cgrp-and-headache-treatments" className={link}> Compare migraine medicines and their risks</Link>.
      </P>
      <P>
        What counts as improvement? The{" "}
        <Link href="/research-observatory/migraine" className={link}>two rimegepant trials</Link>{" "}
        measured freedom from pain at two hours and changes in monthly migraine days
        separately. For your visit, record days with migraine, activities you
        missed and days you used acute medicines. Frequent use of some medicines
        can contribute to <GlossaryLink>medication-overuse headache</GlossaryLink>.
      </P>

      <H2 id="whats-coming">What&rsquo;s coming</H2>
      <P>
        The CGRP era proved that decoding a mechanism yields drugs; the
        field is now working the next peptides, with{" "}
        <strong>PACAP</strong>-blocking antibodies furthest along in trials
        for people CGRP drugs miss. The{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>
          pipeline tracker
        </Link>{" "}
        follows the candidates; migraine research remains the clearest
        demonstration in all of pain medicine that the frontier pays out.
      </P>

      <P>See how researchers used headache diaries to <Link className={link} href="/future-of-pain-medicine/psychedelics#headaches">compare psilocybin with an active placebo</Link>.</P>

      <H2 id="headache-days">How do I count headache days?</H2>
      <P>
        Count calendar days separately from attacks. A headache that starts
        Monday evening and continues into Tuesday counts as two headache
        days. Two headaches on Wednesday count as one headache day.
        If you took medicine for relief only on Monday, that adds one
        medicine day to your record.
      </P>
      <P>
        <Link className={link} href="/headache-diary">Print a weekly headache diary</Link>{" "}
        to record how long symptoms lasted, what you took and which activities
        you missed. Bring the record to your visit, including days without pain.
      </P>
      <H2 id="visit-questions">What should I ask about migraine treatment?</H2>
      <VisitQuestions questions={[
        "Which changes in my usual symptoms need emergency care?",
        "What should I do at the start of an attack, and what if it continues?",
        "Could the number of days I use medicine for relief be affecting my headaches?",
        "Would prevention help given how often I miss work or other activities?",
        "What should we track to decide whether treatment is helping?",
      ]} />

      <P>
        <Link className={link} href="/future-of-pain-medicine/microbiome#migraine">Can probiotics prevent migraine attacks?</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/neuroinflammation#migraine">What a trial of ibudilast found for chronic migraine</Link>
      </P>

      <P>
        <Link className={link} href="/future-of-pain-medicine/mitochondria#migraine">How many people had fewer attacks with CoQ10?</Link>
      </P>

      <H2 id="specialist">When to bring in a specialist</H2>
      <P>
        If migraine is costing you multiple days a month despite a fair
        acute-treatment plan, if prevention has never been discussed, or if
        you suspect the medication-overuse trap has already closed,
        that is the moment for{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          specialist care
        </Link>
        : headache medicine and pain medicine both live here.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains how to start looking.
      </P>
    </div>
  );
}
