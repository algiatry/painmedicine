import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { JournalFigure } from "@/components/science/JournalFigure";
import { H2, KeyTakeaways, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

function TimelineFigure() {
  return (
    <JournalFigure
      title="Acute versus chronic pain over time"
      description="Two schematic trajectories. The solid acute pain line falls as healing proceeds. The dashed chronic pain line stays elevated beyond about three months."
      sources={figureSources.duration}
      caption="Two possible courses after injury. The three-month mark helps classify pain. Healing times vary, and chronic pain can still improve."
      height={205}
    >
      <path d="M42 35V160H302M177 36V160" className="diagram-rule" strokeWidth="1.5" fill="none" />
      <text x="42" y="22" className="diagram-label" fontSize="15">Pain intensity</text>
      <text x="42" y="182" className="diagram-detail" fontSize="14">Injury</text>
      <text x="177" y="182" textAnchor="middle" className="diagram-detail" fontSize="14">≈ 3 months</text>
      <text x="302" y="182" textAnchor="end" className="diagram-detail" fontSize="14">Time →</text>
      <path d="M42 159C64 63 92 65 114 96S151 157 179 159H300" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <path d="M42 159C65 65 93 64 115 91S154 108 181 108H300" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
      <text x="300" y="99" textAnchor="end" className="diagram-label" fontSize="15">Chronic pain</text>
      <text x="300" y="149" textAnchor="end" className="diagram-label" fontSize="15">Acute pain</text>
    </JournalFigure>
  );
}

export default function AcuteVsChronic() {
  return (
    <div>
      <KeyTakeaways
        items={[
          <>Three months is a way to classify pain. <strong>You can ask for help sooner.</strong></>,
          <>A healed injury can still hurt. New or changing symptoms deserve a fresh assessment.</>,
          <>Recovery can start with a daily activity getting easier, even before pain fades.</>,
        ]}
      />

      <H2 id="acute">How long does pain last after an injury?</H2>
      <P>
        A minor burn may hurt for days. A broken bone can take weeks or
        longer to heal. After surgery, the expected course depends on the
        procedure. Ask your care team what should feel easier by your next
        visit and which changes should prompt a call.
      </P>
      <P>
        Think about a sprained ankle. At first you might struggle to stand.
        Later you can walk on level ground, but stairs still hurt. Comparing
        what you can do this week with last week can reveal progress that
        a single pain score misses.
      </P>

      <H2 id="chronic">When does pain become chronic?</H2>
      <P>
        Clinicians generally call pain chronic when it persists or recurs
        for <strong>more than three months</strong>. That includes pain
        with good days in between. Crossing that threshold tells you
        neither how much tissue has healed nor how long pain will continue.
      </P>
      <TimelineFigure />

      <P>
        If some days are pain-free, compare{" "}
        <Link className={link} href="/understanding-pain/why-does-pain-come-and-go">
          intermittent pain and flare-ups
        </Link>.
      </P>

      <H2 id="review">When should I get help?</H2>
      <P>
        Ask for an assessment if pain gets worse, changes, disrupts sleep
        or keeps you from everyday activities. After an operation, follow
        your discharge instructions and check{" "}
        <Link className={link} href="/conditions/persistent-postsurgical-pain#urgent">when to contact your surgical team urgently</Link>.
      </P>
      <P>
        <strong>Get emergency care now</strong> for back pain with new
        difficulty passing urine, loss of bladder or bowel control, numbness
        around the genitals or anus, or new weakness or numbness in both legs.
      </P>

      <P>
        If your results leave you with questions, explore{" "}
        <Link className={link} href="/understanding-pain/pain-despite-normal-tests">why pain can continue despite normal tests</Link>.
      </P>

      <H2 id="its-own-disease">What could still be causing pain?</H2>
      <P>
        In <strong>chronic secondary pain</strong>, a condition such as
        rheumatoid arthritis or a nerve injury helps explain the pain.
        Treating that condition can be important even years later.
      </P>
      <P>
        Clinicians may diagnose <strong>chronic primary pain</strong> when
        pain significantly disrupts life or causes distress and another
        condition does not adequately explain it. Primary and secondary
        pain can occur together. Both deserve care.
      </P>

      <H2 id="why-different">Why does pain persist after healing?</H2>
      <P>
        The nervous system can change how it responds to repeated experiences.
        Scientists call this <strong>neuroplasticity</strong>. During recovery,
        nerves around an injury may stay sensitive. Cells in the spinal cord
        and brain can also respond more strongly to incoming signals, a
        process called <Link className={link} href="/understanding-pain/central-sensitization">central sensitization</Link>.
      </P>
      <P>
        Imagine that the ankle has healed and a clinician has cleared you
        to use stairs. You might tense up before the first step because
        you remember how much it hurt. Expecting danger can increase pain
        and make you guard the ankle. That response can happen automatically.
        It takes a clinical assessment to work out whether sensitivity,
        a remaining ankle problem or both are involved.
      </P>
      <P>
        Researchers are studying <Link className={link} href="/future-of-pain-medicine/neuroinflammation">immune signals in the nervous system</Link>{" "}
        and <Link className={link} href="/future-of-pain-medicine/epigenetics#surgery">DNA marks linked with pain after surgery</Link>.
        Neither finding can tell you whether your own injury has healed.
      </P>

      <H2 id="reprocessing">Can the nervous system become less sensitive again?</H2>
      <P>
        One approach, <Link className={link} href="/future-of-pain-medicine/mind-and-brain#unlearn">pain reprocessing therapy</Link>{" "}
        (PRT), helps people reconsider sensations they have learned to fear
        and gradually try movements assessed as safe. A Colorado trial
        enrolled 151 adults with primary chronic back pain. Their pain had
        lasted about ten years on average and was generally mild to moderate.
      </P>
      <P>
        The therapy group had a physician visit and eight therapy sessions
        over four weeks. Another group received a saline injection they
        knew was a placebo. A third continued usual care.
      </P>
      <div className="my-5 rounded-xl border border-line p-4">
        <table className="w-full text-left text-sm">
          <caption className="pb-3 text-left font-semibold">
            Participants reporting little or no back pain
          </caption>
          <thead>
            <tr className="border-b border-line">
              <th className="py-2" scope="col">Group</th>
              <th scope="col">After treatment</th>
              <th scope="col">At 5 years</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["PRT", "33 of 50", "21 of 38"],
              ["Placebo", "10 of 51", "10 of 39"],
              ["Usual care", "5 of 50", "13 of 36"],
            ].map(([group, after, later]) => (
              <tr key={group} className="border-b border-line">
                <th className="py-3 pr-2" scope="row">{group}</th>
                <td>{after}</td>
                <td>{later}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <P>
          The <a className={link} href="https://pubmed.ncbi.nlm.nih.gov/34586357/">original trial</a>{" "}
          counted pain scores of 0 or 1 out of 10. Only 113 of 151 people
          responded at <a className={link} href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12311821/">five years</a>.
          We do not know how the others felt or whether relief lasted
          continuously between visits.
        </P>
      </div>
      <P>
        At five years, the therapy group also reported less disruption to
        daily life. Researchers found no clear advantage for sleep. These
        results leave uncertainty about severe pain and other conditions.
        The trial cannot establish that a new pain is safe to ignore.
      </P>

      <H2 id="hope">How can I track recovery?</H2>
      <P>
        Choose one activity with your clinician or physical therapist.
        For the ankle example, that might be walking down to the mailbox.
        Record how far you get comfortably, how you feel the next morning
        and what help you need. Ask when to increase activity and what
        symptoms mean you should pause and call.
      </P>
      <P>
        Bring your <Link className={link} href="/understanding-pain/measuring-pain">pain and activity notes</Link>{" "}
        to your next visit. If progress stalls, discuss whether the cause
        needs another look or whether a different mix of{" "}
        <Link className={link} href="/treatments/physical-and-behavioral-therapies">physical and behavioral therapies</Link>{" "}
        could help you reach your goal.{" "}
        <Link className={link} href="/what-is-pain-medicine/when-to-see-a-pain-specialist">
          When should I see a pain specialist?
        </Link>
      </P>
    </div>
  );
}
