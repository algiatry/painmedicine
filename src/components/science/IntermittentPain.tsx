import Link from "next/link";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function IntermittentPain({ article }: { article: Article }) {
  return (
    <div>
      <H2 id="urgent">Can pain be urgent even if it stops?</H2>
      <P>
        <strong>Yes. Call emergency services now</strong> for chest pressure
        or squeezing, pain spreading from the chest to an arm or the jaw,
        or severe trouble breathing. Call for sudden weakness on one side,
        trouble speaking or a sudden, extremely painful headache, even if
        the symptoms pass.
      </P>
      <P>
        A suddenly painful arm or leg that turns cold, pale or numb also
        needs emergency care. A blocked artery can cut off blood flow.
      </P>
      <P>
        <strong>Get urgent help today</strong> for a hot, swollen, painful
        joint or joint pain with fever or chills. Get checked even if a
        similar episode cleared up on its own.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="between" />
      <P>
        <strong>“I feel fine until it starts again.”</strong> Intermittent
        pain comes in separate episodes. A clinician will want to know how
        long each one lasts and how much pain-free time you have in between.
        A few seconds of facial pain repeated many times a day is a different
        pattern from a headache that lasts all day twice a month.
      </P>
      <P>
        <strong>“It settles back to my usual ache.”</strong> A flare-up is
        a period when symptoms get worse. For example, a knee that usually
        aches on stairs may hurt enough during a flare to interrupt sleep.
        You can have a flare even if you cannot identify a trigger.
      </P>
      <P>
        Both patterns can be long term. Pain that keeps returning for more
        than three months can count as{" "}
        <Link className={link} href="/understanding-pain/acute-vs-chronic-pain">chronic pain</Link>,
        even with comfortable days in between. You can seek care much sooner.
      </P>

      <H2 id="clues">What might explain the timing?</H2>
      <P>
        <strong>Brief shocks in the face.</strong> Brushing your teeth, eating
        or washing your face can trigger sudden pain on one side in{" "}
        <Link className={link} href="/conditions/trigeminal-neuralgia">trigeminal neuralgia</Link>.
        Attacks can last a few seconds to about two minutes. New facial pain
        deserves assessment, including a check for dental problems.
      </P>
      <P>
        <strong>Calf pain during a walk.</strong> If cramping starts after a
        similar distance and eases when you stop, arrange an assessment.
        This can happen when narrowed arteries limit blood flow to working
        muscles. Clinicians call this pattern intermittent claudication.
        Tell them if the distance you can walk is getting shorter.
      </P>
      <P>
        <strong>Headaches lasting hours or days.</strong>{" "}
        <Link className={link} href="/conditions/migraine">Migraine</Link>{" "}
        attacks usually last four hours to three days. Nausea or sensitivity
        to light and sound can help distinguish the pattern. Record these
        symptoms alongside the headache in a{" "}
        <Link className={link} href="/headache-diary">headache diary</Link>.
      </P>
      <P>
        <strong>Joint pain on some days.</strong> Symptoms of{" "}
        <Link className={link} href="/conditions/knee-and-hip-osteoarthritis">osteoarthritis</Link>{" "}
        can vary with activity. If a different joint hurts each time, see
        how to describe{" "}
        <Link className={link} href="/understanding-pain/why-does-pain-move-around-my-body">
          pain that changes location
        </Link>.
      </P>

      <EvidenceTable table={article.studyTable} />

      <H2 id="flare">What can I do during a familiar flare?</H2>
      <P>
        Follow the plan you agreed on with your care team. For example,
        if long chores aggravate a familiar ache, try{" "}
        <Link className={link} href="/treatments/pacing-for-pain">pacing</Link>{" "}
        by splitting a task into shorter parts. Ask your clinician or
        pharmacist before changing how much medicine you take or how often.
      </P>
      <P>
        Arrange a review if episodes become more frequent, last longer,
        change in character or interfere with everyday life. New symptoms
        deserve a fresh assessment even if you already have a pain diagnosis.
      </P>

      <H2 id="diary">What should I write down?</H2>
      <P>
        Use a <Link className={link} href="/pain-diary">weekly pain diary</Link>{" "}
        to record the start and stop times, location, what you were doing,
        other symptoms and how you felt afterward. Include something the
        episode interrupted.
      </P>
      <P>
        For example, “Twice this week my left calf cramped about ten minutes
        into my walk. I stopped for five minutes and the pain went away.
        It came back when I walked home.” Bring what you have to the visit.
        You do not need a full week of notes to get help.
      </P>
    </div>
  );
}
