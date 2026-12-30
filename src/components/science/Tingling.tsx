import Link from "next/link";
import AnswerFirst from "@/components/AnswerFirst";
import EvidenceTable from "@/components/EvidenceTable";
import type { Article } from "@/lib/understanding";
import { H2, P } from "./Figure";

const link = "font-semibold text-brand-strong underline underline-offset-4";

export default function Tingling({ article }: { article: Article }) {
  return (
    <div>
      <H2 id="emergency">When is numbness an emergency?</H2>
      <P>
        <strong>Call emergency services immediately</strong> for sudden numbness
        or weakness on one side of the body, a drooping face, trouble speaking,
        sudden vision changes or sudden loss of balance. Any one of these can
        signal a stroke. Call even if the symptoms clear. Note when they began
        and avoid driving yourself.
      </P>
      <P>
        <strong>Get emergency help now</strong> for new numbness around the
        genitals or bottom, trouble starting to urinate, loss of bladder or
        bowel control, or severe or worsening weakness or numbness in both legs.
        These can be signs of pressure on the nerves at the base of the spine.
        Numbness after a head, neck or back injury also needs emergency care.
      </P>

      <H2 id="temporary">Why does a hand or foot fall asleep?</H2>
      <P>
        Sitting on a foot or sleeping on an arm can briefly interfere with the
        blood supply to a nerve. As you shift position, you may feel a rush of
        prickling that fades within minutes. Clinicians call sensations like
        pins and needles <strong>paresthesia</strong>. Numbness means you feel
        less than usual, so you might miss a cut or burn.
      </P>
      <P>
        If the feeling stays, keeps returning or has no clear explanation,
        arrange a medical assessment. Mention it even if you have no pain.
      </P>

      <AnswerFirst blocks={article.answerFirst} id="patterns" />
      <P>
        <strong>My hand tingles at night.</strong> Pressure on a nerve at the
        wrist can cause carpal tunnel syndrome. Fingers may tingle or feel numb
        enough to wake you. Tell your clinician if you also struggle to grip
        a mug or turn a key.
      </P>
      <P>
        <strong>Both feet burn, but my toes feel numb.</strong> Peripheral
        neuropathy can affect the nerves in both feet. With{" "}
        <Link className={link} href="/conditions/diabetic-neuropathy">diabetic neuropathy</Link>,
        even a sheet can hurt while small injuries go unnoticed. Vitamin B12
        deficiency and some medicines can also affect nerves. If symptoms
        interrupt sleep, compare{" "}
        <Link className={link} href="/understanding-pain/pain-and-sleep#legs">nighttime leg symptoms</Link>.
      </P>
      <P>
        <strong>The tingling travels down one leg.</strong> Burning or shooting
        pain from the buttock down the back of the leg, sometimes into the foot,
        can happen with <Link className={link} href="/conditions/sciatica">sciatica</Link>.
        Coughing or sneezing may make it worse.
      </P>
      <P>
        These patterns help narrow down the possibilities. The same sensation
        can have several causes, and{" "}
        <Link className={link} href="/conditions/neuropathic-pain">nerve pain</Link>{" "}
        can occur alongside a loss of feeling.
      </P>

      <P>
        If several areas hurt on the same side, see{" "}
        <Link className={link} href="/understanding-pain/pain-on-one-side-of-the-body">
          possible causes of one-sided pain and when to get help
        </Link>.
      </P>

      <EvidenceTable table={article.studyTable} />

      <H2 id="protect">How can I protect numb skin?</H2>
      <P>
        Check numb areas for cuts, blisters and burns. If your feet are
        affected, look at the soles and between the toes each day. Use a
        mirror if you have trouble seeing them. Wear shoes that fit and keep
        heating pads and hot water bottles away from numb feet. If you have
        diabetes, contact your care team promptly about a new sore.
      </P>

      <H2 id="visit">What should I tell my clinician?</H2>
      <P>
        Name the exact area, when it started, how long it lasts and what changes
        it. For example, “For two weeks my right hand has tingled most nights.
        Changing position helps for a few minutes. Today I dropped my keys.”
        Bring a list of medicines and supplements. Ask before changing a dose or
        starting vitamins, since too much of some vitamins can also cause tingling.
      </P>
      <P>
        Your clinician may compare sensation, strength and reflexes on both
        sides. Depending on the pattern, they may check blood sugar or vitamin
        B12 levels, or order a nerve conduction study to see how well electrical
        signals travel along a nerve.
      </P>
    </div>
  );
}
