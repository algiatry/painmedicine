import Link from "next/link";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function MigratoryPain({ article }: { article: Article }) {
  return (
    <div>
      <H2 id="care">When does moving pain need urgent care?</H2>
      <P>
        <strong>Call emergency services now</strong> for chest pressure or
        squeezing, pain spreading from the chest to an arm, neck or jaw,
        or severe trouble breathing.
      </P>
      <P>
        <strong>Get emergency care now</strong> for severe abdominal pain.
        Seek urgent medical advice today if pain near the belly button
        moves toward the lower right side, keeps getting worse or does
        not go away. This can happen with appendicitis.
      </P>
      <P>
        <strong>Get urgent help today</strong> for a painful, hot, swollen
        joint or joint pain with fever, chills or feeling unwell. A joint
        infection needs quick treatment. Seek emergency care if you cannot
        walk or put weight on the joint.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="patterns" />
      <dl className="my-6 space-y-4">
        {[
          ["“My ankle got better, then my knee hurt.”",
            "This is a migratory pattern. Pain eases in one place as it starts somewhere else. Tell your clinician if swelling also shifted."],
          ["“It shoots from my buttock down to my foot.”",
            "Pain traveling along a connected path is often called radiating pain. Notice where it starts and how far it reaches."],
          ["“Both wrists still hurt, and now my knees ache too.”",
            "More areas are becoming painful while the earlier ones still hurt. Record which areas hurt at the same time."],
        ].map(([example, explanation]) => (
          <div key={example} className="border-l-2 border-brand-strong pl-4">
            <dt className="font-semibold">{example}</dt>
            <dd className="mt-1 leading-relaxed">{explanation}</dd>
          </div>
        ))}
      </dl>

      <H2 id="joints">Why might pain move from joint to joint?</H2>
      <P>
        <strong>Separate attacks of inflammation.</strong> In a condition
        called palindromic rheumatism, a joint can become painful and swollen,
        then feel normal again between attacks. A later attack may affect
        another joint. Arrange a visit even if the swelling disappears
        before your appointment.
      </P>
      <P>
        <strong>Recent infections or tick exposure.</strong> Lyme arthritis
        can cause obvious swelling, often in a knee. Swelling may come and go
        or shift between joints. Mention possible tick exposure, including
        where you traveled or spent time outdoors.
      </P>
      <P>
        If a child or teenager develops painful, swollen joints after a sore
        throat or skin infection, seek prompt medical assessment. One possible
        cause is rheumatic fever, which can follow a group A strep infection
        by one to five weeks and can affect the heart. The timing alone
        cannot establish the cause.
      </P>

      <H2 id="other">What if the pain travels or feels widespread?</H2>
      <P>
        <Link className={link} href="/conditions/sciatica">Sciatica</Link>{" "}
        can cause shooting pain and tingling down one leg. Get emergency
        care for new numbness around your genitals or bottom, difficulty
        passing urine or loss of bladder or bowel control with these symptoms.
      </P>
      <P>
        If several places ache at once, the most painful spot may change
        from day to day. Long-lasting widespread pain with fatigue and poor
        sleep can occur with{" "}
        <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>.
        A change in location alone cannot identify the cause. For new symptoms,
        see <Link className={link} href="/understanding-pain/why-does-my-body-ache-all-over">
          common causes of body aches
        </Link>.
      </P>

      <P>
        If the same spot keeps hurting at different times, see{" "}
        <Link className={link} href="/understanding-pain/why-does-pain-come-and-go">
          why pain can come and go
        </Link>.
      </P>

      <EvidenceTable table={article.studyTable} />

      <H2 id="track">What should I record for my appointment?</H2>
      <P>
        Book a visit if the pain keeps returning, spreads or interferes
        with sleep or daily activities. Alongside your{" "}
        <Link className={link} href="/understanding-pain/measuring-pain">pain score</Link>,
        note the date, location, swelling, stiffness and any time you felt
        well between episodes. A photo of swelling can help if it fades.
      </P>
      <P>
        For example, “On Monday my right wrist hurt too much to turn a key.
        By Wednesday it felt normal. On Friday my left knee started aching
        on stairs.” Mention recent illnesses and any fever or rash. Seek help
        for warning signs immediately, even if this is the first episode.
      </P>
    </div>
  );
}
