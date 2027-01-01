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
        An attack can have up to four phases. You may not have all of them.
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>
          <strong>Prodrome:</strong> early signs, such as yawning, food cravings,
          mood changes or a stiff neck. They can start hours or even a day or more
          before the headache.
        </li>
        <li>
          <strong>Aura:</strong> about one in three people get this. Many see zigzag
          lines or a blind spot that slowly spreads. Each symptom usually lasts 5 to
          60 minutes, though some last longer.
        </li>
        <li>
          <strong>Headache:</strong> often throbbing and on one side, lasting hours
          to days. Light, sound, smells and movement can make it worse.
        </li>
        <li>
          <strong>Postdrome:</strong> tiredness and trouble thinking clearly after
          the pain eases. It can last up to a day.
        </li>
      </ul>

      <H2 id="engine">What happens in the brain and nerves</H2>
      <EngineFigure />
      <P>
        Migraine is a condition of the brain and nerves. It often runs in families.
        During an attack, the <strong>trigeminal nerve</strong>, which carries
        feeling from the head and face, becomes active. It releases a chemical
        messenger called <strong>CGRP</strong> that helps drive the pain.
      </P>
      <P>
        Some newer medicines work by blocking CGRP. Read{" "}
        <Link className={link} href="/future-of-pain-medicine/biologics-and-gene-therapy">how these medicines were developed</Link>.
      </P>

      <H2 id="triggers">What can trigger an attack?</H2>
      <P>
        Common triggers include stress, too much or too little sleep, skipped meals,
        hormone changes and bright light. Triggers differ from person to person, and
        the same one may not cause an attack every time.
      </P>
      <P>
        You do not need to avoid everything on a list. Start with a regular routine
        for meals, exercise and{" "}
        <Link className={link} href="/understanding-pain/pain-and-sleep">sleep</Link>. A diary can help you see
        patterns.
      </P>
      <P>
        Some “triggers” may be early signs of an attack. If you crave chocolate
        before a headache, the craving may be part of the migraine, not the cause.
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
        Researchers are testing medicines that block another messenger, called{" "}
        <strong>PACAP</strong>. In an early trial, one given by IV reduced migraine
        days a little more than placebo over four weeks. Larger trials are planned or
        under way. It is not approved. The{" "}
        <Link className={link} href="/future-of-pain-medicine/pipeline">pipeline tracker</Link> follows new pain
        treatments.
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

      <H2 id="specialist">When to see a specialist</H2>
      <P>
        Ask about{" "}
        <Link className={link} href="/what-is-pain-medicine">specialist care</Link> if migraine still costs you
        several days a month, if no one has talked with you about prevention, or if
        you take medicine for headaches on many days. A headache or pain specialist
        can help. <Link className={link} href="/find-help">Finding pain care near you</Link> explains how to start looking.
      </P>
    </div>
  );
}
