import { figureSources } from "@/lib/figureSources";
import { NerveGuide } from "../science/NervePlate";
import VisitQuestions from "./VisitQuestions";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export function PostureFigure() {
  return (
    <Figure sources={figureSources.stenosis}
      caption="With lumbar spinal stenosis, standing or walking can bring on leg symptoms. Sitting or leaning forward may create more room for nerves and ease symptoms."
      source={{ label: "Guide references", href: "/conditions/spinal-stenosis#refs-heading" }}>
      <NerveGuide kind="stenosis" />
    </Figure>
  );
}

export default function SpinalStenosis() {
  return (
    <div>
      <P>
        Lumbar spinal stenosis means that the space around the nerves in the lower back
        has become narrow. This often comes with age, as discs shrink and joints and
        ligaments thicken. Many people have a narrow spine on a scan and no symptoms.
      </P>

      <KeyTakeaways
        items={[
          <>The main sign is <strong>leg or buttock pain when you stand or walk</strong> that eases when you sit or bend forward.</>,
          <>A <strong>narrow spine on an MRI</strong> is not enough for a diagnosis. Your symptoms have to match.</>,
          <>The best-supported care without surgery is <strong>exercise, hands-on therapy and education together</strong>.</>,
          <><strong>New numbness in the groin</strong>, trouble passing urine, or new loss of bladder or bowel control is an emergency.</>,
        ]}
      />

      <H2 id="claudication">What does spinal stenosis feel like?</H2>
      <PostureFigure />
      <P>
        You may feel pain, heaviness, tingling, numbness or weakness in your buttocks or
        legs. It builds as you stand or walk. It eases when you sit or bend forward.
        Doctors call this <strong>neurogenic claudication</strong>.
      </P>

      <P>
        You may notice that you can walk farther while leaning on a shopping cart. Riding
        a bike may be easier than walking.
      </P>

      <P>
        Poor blood flow in the legs can also cause pain with walking. That pain tends to ease
        when you stop, even if you stay standing. Hip problems and nerve damage can feel
        similar too. A clinician can check your pulses, strength and reflexes to help tell
        them apart.
      </P>

      <H2 id="scan">Does a narrow spine on an MRI mean I have it?</H2>
      <P>
        Not by itself. In research on adults 55 and older with <strong>no symptoms</strong>,
        21% to 30% had moderate narrowing on a scan. An MRI cannot show how much pain you have or how
        far you can walk.
      </P>

      <P>
        A scan helps most when your symptoms fit and the result could change your care, such
        as when you are thinking about surgery. It can also look for another cause if
        weakness is getting worse.
      </P>

      <H2 id="why-it-hurts">Why does standing and walking hurt?</H2>
      <P>
        Standing up straight can leave even less room around the nerves. Walking also makes
        the nerves need more blood. Experts think that both play a part. Bending forward makes
        more room, so symptoms ease.
      </P>

      <P>
        This is different from{" "}
        <Link href="/conditions/sciatica" className={link}>sciatica</Link>, which usually affects one leg. Stenosis often affects both.
      </P>

      <H2 id="treatment">What helps without surgery?</H2>
      <P>
        A 2022 review found the best support for combining <strong>exercise, hands-on therapy
        and education</strong>. In one program, people could walk farther than those who
        exercised at home on their own. Exercise will not widen the spine, but it can help you
        do more.
      </P>

      <P>
        <strong>Medicines have little support</strong> for this kind of leg pain. A 2021
        guideline advised against using these for it:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>anti-inflammatories and acetaminophen</li>
        <li>muscle relaxants</li>
        <li>gabapentin and pregabalin</li>
        <li>opioids</li>
      </ul>

      <P>
        It said that some antidepressants used for nerve pain could be tried, but the evidence
        was very weak. You may take one of these medicines for another reason. Do not stop a
        prescribed medicine without talking to your clinician.
      </P>

      <P>
        <strong>Epidural steroid injections</strong> are not likely to help much. The 2022 review
        found no meaningful benefit from adding a steroid, and the 2021 guideline advised against
        them. A later review found that they may ease disability for some people, but not pain.
        Read more about{" "}
        <Link href="/treatments/epidural-steroid-injections" className={link}>epidural steroid injections</Link>.
      </P>

      <H2 id="surgery">When is surgery considered?</H2>
      <P>
        Surgery may be an option when leg symptoms still limit your life after other care, and
        your scan matches them. <strong>Decompression</strong> removes bone or ligament that is
        pressing on the nerves.
      </P>

      <P>
        In one trial of 169 people, those assigned to surgery and those assigned to physical
        therapy improved by about the same amount after two years. But more than half of the
        therapy group chose to have surgery during that time, so the result is hard to read. A
        2016 Cochrane review could not say with confidence which is better. Surgery also has
        more risk of side effects.
      </P>

      <P>
        <strong>Fusion</strong> joins bones in the spine together. It is a separate decision. In two
        trials, adding fusion to decompression did not lead to better results after two years,
        even when one bone had slipped forward. If you are offered fusion, ask why you need it.
      </P>

      <H2 id="urgent">When should I get urgent care?</H2>
      <P>
        Go to an emergency department right away for:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>leg weakness that is getting worse</li>
        <li>new numbness in your groin or inner thighs</li>
        <li>trouble passing urine, or new loss of bladder or bowel control</li>
      </ul>

      <P>
        These can be signs of pressure on the nerves at the base of the spine, called cauda
        equina syndrome. Get prompt care for falls, new major balance problems, fever with
        back pain, or symptoms after a serious injury.
      </P>

      <H2 id="whats-coming">What are researchers studying?</H2>
      <P>
        Researchers want to know which people do well with therapy and which do better with
        surgery. They are also testing smaller operations and{" "}
        <Link href="/future-of-pain-medicine/neuromodulation" className={link}>nerve stimulation</Link>.
      </P>

      <H2 id="visit-questions">What should I tell my clinician?</H2>
      <P>
        Give an example from your day, such as: “My legs feel heavy after five minutes of
        walking. Sitting down helps, and leaning on a shopping cart lets me walk farther.”
        A{" "}<Link href="/pain-diary" className={link}>weekly pain diary</Link>{" "}
        can help you remember what changed.
      </P>

      <VisitQuestions questions={[
        "Could something besides spinal narrowing explain my walking limits?",
        "Do my symptoms and exam match the findings on my scan?",
        "How could physical therapy help me walk farther?",
        "What improvement in walking could I expect from decompression surgery?",
        "What are the risks and recovery time for each option?",
      ]} />

      <H2 id="specialist">When should I see a specialist?</H2>
      <P>
        Ask for a visit if leg symptoms often stop you from standing or walking. A pain or spine
        specialist can check whether stenosis is the cause and whether your scan matches. They
        can also help you compare therapy and surgery.
      </P>
    </div>
  );
}
