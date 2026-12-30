import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function ReferralTiming({ article }: { article: Article }) {
  return (
    <div>
      <H2 id="urgent">What should I do before waiting for a referral?</H2>
      <P>
        <strong>Call emergency services now</strong> for chest pressure or
        squeezing, severe trouble breathing, sudden weakness on one side or
        trouble speaking. Call even if stroke symptoms pass.
      </P>
      <P>
        <strong>Get emergency care now</strong> for back pain with new numbness
        around the genitals or bottom, difficulty passing urine, loss of
        bladder or bowel control, or weakness or numbness in both legs.
        A hot, swollen, painful joint needs urgent medical assessment today.
        See the <Link className={link} href="/conditions#urgent-care">urgent care guide</Link>{" "}
        for more warning signs.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="timing" />

      <P>
        For example, UK guidance from NICE says clinicians can consider
        referral for adults with <Link className={link} href="/conditions/neuropathic-pain">nerve pain</Link>{" "}
        even at the first assessment if pain is severe or substantially
        limits daily life, including sleep. The clinician may suggest a pain
        service, a specialist in the underlying condition or both.
      </P>

      <P>Ask how the clinic defines <Link className={link} href="/understanding-pain/acute-vs-chronic-pain">chronic pain</Link> and what information it needs from your clinician.</P>

      <H2 id="signs">What makes a pain consultation worth discussing?</H2>
      <P>
        Think about what has changed since you and your clinician agreed on
        a plan. These are examples you can use to start the conversation.
      </P>
      <dl className="my-6 space-y-5">
        <div>
          <dt className="font-semibold">“I still wake up four nights a week.”</dt>
          <dd className="mt-1 leading-relaxed">Pain keeps disrupting sleep, work or caring for yourself. Describe one task you have stopped doing or now need help with.</dd>
        </div>
        <div>
          <dt className="font-semibold">“I finished therapy, but I still cannot finish a shift.”</dt>
          <dd className="mt-1 leading-relaxed">Your agreed goal is still out of reach. Ask whether a new assessment or a coordinated rehabilitation plan could help.</dd>
        </div>
        <div>
          <dt className="font-semibold">“The medicine helps, but I feel too sleepy to work.”</dt>
          <dd className="mt-1 leading-relaxed">Contact the prescriber about side effects now. Ask whether a specialist could review alternatives if relief and side effects remain hard to balance.</dd>
        </div>
      </dl>
      <P>
        If you are steadily regaining activities and the plan feels manageable,
        you may prefer to continue with your current team and set a date to
        review progress. Ask what would bring that review forward.
      </P>

      <H2 id="route">Would a different specialist help more?</H2>
      <P>
        New or changing symptoms deserve reassessment. For example, persistent
        swelling in several joints may call for prompt rheumatology assessment,
        even with normal blood tests. A pain clinic appointment should not
        delay investigation of a possible underlying condition.
      </P>
      <P>
        If the main question is how to manage pain across several treatments,
        ask what a <Link className={link} href="/what-is-pain-medicine/what-does-a-pain-management-doctor-do">
          pain medicine physician
        </Link>{" "}
        could add. If you are unsure where to start,{" "}
        <Link className={link} href="/what-is-pain-medicine/what-kind-of-doctor-should-i-see-for-pain">
          compare specialties and referral requirements
        </Link>.
      </P>

      <EvidenceTable table={article.studyTable} />

      <H2 id="review">What if the answer is “let’s wait”?</H2>
      <P>
        Agree on a specific next step. You might ask, “What are we hoping
        will improve, when will we check, and if I still cannot sleep through
        the night, would you recommend a pain consultation then?”
      </P>
      <P>
        Use the <Link className={link} href="/visit-checklist">visit checklist</Link>{" "}
        to note the goal and review date. If a referral is underway, confirm
        who will manage your care until the appointment. Contact your care
        team sooner if symptoms worsen or change.
      </P>
    </div>
  );
}
