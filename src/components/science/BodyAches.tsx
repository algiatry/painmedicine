import Link from "next/link";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function BodyAches({ article }: { article: Article }) {
  return (
    <div>
      <H2 id="urgent">When do body aches need urgent care?</H2>
      <P>
        <strong>Call emergency services now</strong> if you have trouble breathing,
        persistent chest pressure, new confusion, difficulty staying awake or
        sudden loss of vision.
      </P>
      <P>
        <strong>Get emergency care now</strong> for severe muscle pain, new muscle
        weakness, tea-colored or cola-colored urine, or if you stop passing urine.
        After intense exertion or heat exposure, even one of these signs can
        point to serious muscle breakdown (rhabdomyolysis). It can harm your
        kidneys. Seek help even if your urine looks normal.
      </P>
      <P>
        <strong>Seek urgent care today</strong> if aching shoulders or hips come
        with a new headache around the temples, scalp tenderness or jaw pain
        when chewing, especially after age 50. An inflamed artery can threaten
        your sight. Get emergency care immediately for any new vision change.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="onset" />
      <P>
        <strong>You suddenly feel ill.</strong> Flu can bring on aches, chills,
        fatigue and a cough within a short time. You can have flu without a
        fever. If a fever or cough improves and then comes back worse, seek
        medical care right away.
      </P>
      <P>
        <strong>You did more than usual.</strong> After moving furniture, your
        thighs, back and arms might all ache. Soreness from exertion usually
        matches the muscles you used. Pain far beyond what you expected needs
        immediate assessment.
      </P>
      <P>
        <strong>You started a medicine or changed a dose.</strong> Some medicines,
        including statins used to lower cholesterol, can cause muscle aches.
        Contact the prescriber promptly about unexplained symptoms. Have the
        medicine name, dose and date of the change handy. Ask for advice
        before changing treatment yourself.
      </P>

      <EvidenceTable table={article.studyTable} />

      <H2 id="persistent">What if I wake up stiff or keep aching?</H2>
      <P>
        Notice how long it takes to move comfortably. If you are over 50 and
        both shoulders or hips have become painful and stiff, especially for
        more than 45 minutes each morning, arrange a prompt assessment. One
        possible cause is polymyalgia rheumatica, an inflammatory condition.
        Mention if dressing or getting out of a chair has become difficult.
      </P>
      <P>
        Long-lasting pain in many areas, fatigue and waking up unrefreshed
        can occur with <Link className={link} href="/conditions/fibromyalgia">fibromyalgia</Link>.
        Other conditions share these symptoms. If the pain seems centered in
        swollen joints, tell your clinician and see how{" "}
        <Link className={link} href="/understanding-pain/nerve-pain-vs-muscle-pain-vs-joint-pain">
          muscle and joint pain can differ
        </Link>.
      </P>

      <P>
        If the first few movements are the hardest, compare{" "}
        <Link className={link} href="/understanding-pain/why-do-i-wake-up-in-pain#location">
          morning pain in the heels, back and joints
        </Link>.
      </P>

      <H2 id="relief">What can help mild body aches at home?</H2>
      <P>
        For mild soreness after activity, take a break from heavy work.
        Try gentle movement as comfort allows. If you feel ill, make time
        for rest and sleep. Avoid pushing through worsening pain.
      </P>
      <P>
        Before taking a pain reliever, check the active ingredients in any
        cold or flu remedy you use. Many already contain acetaminophen
        (paracetamol). Taking a second product with the same ingredient can
        damage your liver. Follow the label and ask a pharmacist to check
        for overlap or interactions.
      </P>

      <P>
        If the location changes, compare patterns of{" "}
        <Link className={link} href="/understanding-pain/why-does-pain-move-around-my-body#patterns">
          aches that shift between different areas
        </Link>.
      </P>

      <H2 id="visit">When should I make an appointment?</H2>
      <P>
        Contact a clinician if muscle aches last longer than three days,
        keep returning or interfere with daily tasks. Seek help sooner for
        worsening symptoms or any of the warning signs above.
      </P>
      <P>
        Describe one activity that has changed. For example, “For the past
        week it has hurt to lift both arms to wash my hair. By breakfast
        I can reach overhead again.” Include when the aches began, where
        they hurt, how long stiffness lasts and any recent illness or change
        in activity or medicines.
      </P>
    </div>
  );
}
