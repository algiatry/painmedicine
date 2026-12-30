import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import Link from "next/link";
import { H2, P } from "../science/Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function PainDoctor({ article }: { article: Article }) {
  return (
    <div>
      <P>
        If you are deciding whether to book a consultation, see{" "}
        <Link className={link} href="/what-is-pain-medicine/when-to-see-a-pain-specialist">
          signs it may be time to ask for a referral
        </Link>.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="assessment" />

      <P>
        Imagine you have back and leg pain. You used to walk your child to
        school, but now you stop twice on the way. That detail gives the
        doctor a starting point for the exam and a way to judge progress later.
      </P>
      <P>
        Bring a short timeline, previous reports and the names of treatments
        that helped or caused side effects. Note how far you can walk before
        stopping and how long you need to rest afterward.
      </P>
      <P>
        You can ask, “What do you think is causing this, and what are you
        still unsure about?” A working diagnosis is the best explanation
        so far. It can change as new information comes in.
      </P>

      <H2 id="tests">Will I need an MRI or other tests?</H2>
      <P>
        A useful question is “What would we do differently depending on
        the result?” For example, specialist guidance on{" "}
        <Link className={link} href="/conditions/low-back-pain">low back pain</Link>{" "}
        with or without sciatica recommends considering imaging when the
        result is likely to change care. Bring earlier reports so the
        doctor can see what has already been checked.
      </P>
      <P>
        Sometimes a procedure helps answer a specific question. A doctor may
        use a nerve block to see whether temporarily numbing a particular
        nerve changes your familiar pain. Ask what to record afterward and
        how the doctor will interpret partial or short-lived relief.
      </P>

      <H2 id="options">What treatments might we discuss?</H2>
      <P>
        <strong>Movement and everyday activities.</strong> A doctor might
        coordinate physical therapy around a goal such as walking farther.
        A pain psychologist can teach skills for managing flare-ups, distress
        or fear of movement. Learn how{" "}
        <Link className={link} href="/treatments/physical-and-behavioral-therapies">
          physical and behavioral therapies
        </Link>{" "}
        can work together.
      </P>
      <P>
        <strong>Medication review.</strong> Expect questions about prescription
        medicines, over-the-counter products and side effects. A medicine that
        eases pain but leaves you too sleepy to work presents a trade-off.
        Ask about alternatives, interactions and who will manage changes to
        your <Link className={link} href="/treatments/medications-for-pain">medicines</Link>.
        A referral alone does not guarantee a prescription or a refill.
      </P>
      <P>
        <strong>Injections and other procedures.</strong> If the doctor
        suggests a procedure, ask whether the aim is to learn about the
        source of pain, provide relief or both. Ask how likely it is to
        help, how long benefit might last, what the risks are and what your
        options are if you decide to wait. See the{" "}
        <Link className={link} href="/treatments/interventional-procedures">guide to pain procedures</Link>.
      </P>

      <H2 id="follow-up">How will we know if the plan works?</H2>
      <P>
        Agree on one activity to track alongside pain intensity and side
        effects. For the school walk, a useful note might be “I stopped
        once instead of twice, but I still needed to rest all afternoon.”
        That gives the doctor a reason to ask about both the improvement
        and its cost.
      </P>
      <P>
        Decide when to review progress and what changes should prompt an
        earlier call. A <Link className={link} href="/pain-diary">weekly pain diary</Link>{" "}
        can help you compare ordinary days with difficult ones.
      </P>

      <EvidenceTable table={article.studyTable} />

      <H2 id="coordination">Who looks after me between visits?</H2>
      <P>
        Some consultations end with recommendations for your referring
        clinician. Other clinics provide ongoing care. Before you leave,
        ask who will explain test results, handle prescriptions and respond
        if symptoms change. Ask for a copy of the plan to share with your
        primary care clinician.
      </P>
      <P>
        If you are preparing for an appointment, use the{" "}
        <Link className={link} href="/visit-checklist">visit checklist</Link>{" "}
        to bring your treatment history and top questions.
      </P>
    </div>
  );
}
