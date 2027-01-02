import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

export function PainLayersFigure() {
  const layers = [
    { y: 50, label: "Lesions & inflammation", note: "cycle-linked tissue signals", color: FIG.signal },
    { y: 112, label: "Organs & adhesions", note: "ovary · bowel · bladder · movement", color: FIG.caution },
    { y: 174, label: "Pelvic-floor guarding", note: "muscles tighten around pain", color: FIG.nerve },
    { y: 236, label: "Nervous-system sensitivity", note: "the alarm can stay amplified", color: FIG.nerveDark },
  ];

  return (
    <Figure
      sources={figureSources.endometriosisLayers}
      caption="Pain with endometriosis can involve more than one process. A study of women with persistent pelvic pain found muscle tenderness and increased sensitivity. The layers show possible contributors. Their order does not indicate disease stage."
    >
      <svg
        role="img"
        aria-labelledby="endo-layers-title endo-layers-desc"
        viewBox="0 0 680 330"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="endo-layers-title">Four layers of endometriosis-associated pain</title>
        <desc id="endo-layers-desc">
          Four stacked bands show lesions and inflammation, involved organs and
          adhesions, pelvic-floor muscle guarding, and nervous-system sensitivity.
        </desc>
        {layers.map((layer) => (
          <g key={layer.label}>
            <rect x="48" y={layer.y} width="584" height="48" rx="12" fill={FIG.ground} stroke={FIG.line} />
            <rect x="48" y={layer.y} width="10" height="48" rx="5" fill={layer.color} />
            <text x="82" y={layer.y + 21} fontSize="15" fontWeight="700" fill={FIG.ink}>
              {layer.label}
            </text>
            <text x="82" y={layer.y + 39} fontSize="12.5" fill={FIG.textMid}>
              {layer.note}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export default function Endometriosis() {
  return (
    <div>
      <P>
        In endometriosis, tissue like the lining of the uterus grows in other places. It
        is often found on the ovaries and the lining of the pelvis. It can cause severe
        period pain, pain at other times, and trouble getting pregnant. It affects about
        1 in 10 women and girls of reproductive age around the world.
      </P>

      <KeyTakeaways
        items={[
          <>Period pain that <strong>stops you from living your life</strong> is worth checking. It is not something you have to put up with.</>,
          <>You <strong>do not always need surgery</strong> to be diagnosed or to start treatment.</>,
          <>A <strong>normal scan does not rule it out</strong>.</>,
          <>Hormone treatment can ease pain, but <strong>it is not a fertility treatment</strong>. Tell your clinician if you want to get pregnant.</>,
        ]}
      />

      <H2 id="pattern">What does endometriosis feel like?</H2>
      <P>
        Common signs include:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>period pain bad enough to keep you from school, work or sleep</li>
        <li>pelvic pain between periods</li>
        <li>deep pain during or after sex</li>
        <li>pain with bowel movements or passing urine, often around your period</li>
        <li>feeling very tired</li>
        <li>trouble getting pregnant</li>
      </ul>

      <P>
        Pain may spread to your back, hips or legs. Some people have no symptoms.
      </P>

      <P>
        Other conditions can feel much the same. They include irritable bowel syndrome,
        bladder pain and tight pelvic floor muscles. You can have more than one. A{" "}
        <Link href="/pain-diary" className={link}>pain diary</Link> that also tracks
        your periods can help your clinician see the pattern.
      </P>

      <H2 id="diagnosis">Do I need surgery to find out?</H2>
      <P>
        Not always. In the past, doctors often relied on keyhole surgery, called
        laparoscopy, to confirm endometriosis. Current guidelines allow a clinician to
        make a likely diagnosis from your symptoms, an exam and scans. You can then
        start treatment.
      </P>

      <P>
        Ultrasound and MRI can often show cysts on the ovaries and deep endometriosis.
        They often miss small patches on the surface of the pelvis. That is why a normal
        scan does not rule it out.
      </P>

      <P>
        Surgery may still make sense if your scans are normal but symptoms go on, if
        treatment has not helped, or if it could change a decision about pregnancy.
      </P>

      <H2 id="layers">Why can the pain be worse than the scan looks?</H2>
      <PainLayersFigure />
      <P>
        How much endometriosis a surgeon sees does not tell you how much it hurts.
        Several things can add to the pain:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>the patches can cause swelling and irritate nerves</li>
        <li>scar tissue can make organs stick together</li>
        <li>pelvic floor muscles can tighten and become sore</li>
        <li>the spinal cord and brain can become more sensitive to signals from the pelvis</li>
      </ul>

      <P>
        This is why treating the patches may help a lot but leave some pain behind. The
        pain is still real. Learn about the{" "}
        <Link href="/understanding-pain/types-of-pain" className={link}>types of pain</Link>.
      </P>

      <H2 id="treatment">What treatments can help?</H2>
      <P>
        The right choice depends on your symptoms, side effects, cost, and whether you
        want to get pregnant now or later.
      </P>

      <P>
        <strong>Pain relievers.</strong> Anti-inflammatory medicines are often tried
        first, alone or with hormones.
      </P>

      <P>
        <strong>Hormone treatment.</strong> This includes birth control pills, patches
        and rings, and progestogens. Progestogens come as pills, shots, implants or a
        hormonal IUD. A 2025 Cochrane review found that progestogen pills probably ease
        overall pain more than a placebo does. They eased pelvic pain about as well as
        birth control pills did.
      </P>

      <P>
        <strong>GnRH medicines</strong> lower estrogen further. They are usually used
        when other hormones have not helped. In two trials of one of these, about 3 in 4
        people had clearly less period pain, compared with about 3 in 10 on placebo. The
        gain was smaller for pain between periods. These medicines can cause hot flashes
        and bone loss, so ask how your bones will be protected.
      </P>

      <P>
        <strong>Surgery.</strong> A surgeon can remove or destroy the patches and free
        organs that are stuck. Guidelines list it as an option for pain. But a Cochrane
        review could not say for certain how much it helps, because the trials were
        small and few. Pain can come back. In one trial, people used hormones after
        surgery. Three years later, their pain scores were about 40% better than before
        the operation. This was true for both birth control pills and longer-acting
        hormones.
      </P>

      <P>
        <strong>Deep endometriosis</strong> can involve the bowel, bladder or tubes from
        the kidneys. Ask to be seen at a center that does this surgery often.
      </P>

      <P>
        <strong>Hysterectomy</strong> removes the uterus. It does not remove
        endometriosis in other places, so pain may continue. It also ends the chance of
        getting pregnant.
      </P>

      <P>
        <strong>Exercise and pelvic floor therapy.</strong> In a 2025 trial, adding
        these to pain care made current pain a little better, but not the worst pain. A
        pelvic floor therapist may still be able to help with tight, sore muscles and
        pain with sex.
      </P>

      <H2 id="fertility">What if I want to get pregnant?</H2>
      <P>
        Say so early. It changes which treatments make sense.
      </P>

      <P>
        Hormone treatment for pain can stop you from getting pregnant while you use it,
        and it does not improve fertility later. But{" "}
        <strong>do not count on every hormone treatment as birth control</strong>. Some
        are not approved for that. Ask whether you need another method.
      </P>

      <P>
        Keyhole surgery can raise the chance of pregnancy for some people. Surgery on an
        ovarian cyst can also lower the number of eggs you have left. A fertility
        specialist can help you weigh this.
      </P>

      <H2 id="urgent">When is pelvic pain an emergency?</H2>
      <P>
        <strong>Go to an emergency department</strong> for:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>sudden, severe pelvic pain</li>
        <li>fainting</li>
        <li>very heavy bleeding</li>
        <li>a hard belly, or a belly that swells quickly</li>
        <li>pelvic pain when you are or could be pregnant</li>
      </ul>

      <P>
        <strong>Get care the same day</strong> for pelvic pain with a fever, or if you
        keep vomiting.
      </P>

      <P>
        These may not be a flare. They can be signs of a pregnancy outside the uterus, a
        twisted ovary, a burst cyst, appendicitis or an infection.
      </P>

      <H2 id="whats-coming">What are researchers studying?</H2>
      <P>
        Researchers are looking for a blood test or a better scan, so that fewer people
        need surgery to find out. A large UK trial called ESPriT2 is testing whether
        removing small surface patches eases pain. As of January 2027, we found no
        published results. Read more about{" "}
        <Link href="/future-of-pain-medicine/precision-pain-medicine" className={link}>precision pain medicine</Link>.
      </P>

      <H2 id="specialist">When should I see a specialist?</H2>
      <P>
        See a clinician if pelvic or period pain gets in the way of school, work, sex or
        sleep. Ask for a gynecologist who often treats endometriosis if:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>the first treatments have not helped</li>
        <li>a scan shows deep endometriosis or an ovarian cyst that may be endometriosis</li>
        <li>you are thinking about surgery</li>
        <li>you are having trouble getting pregnant</li>
      </ul>

      <P>
        You may need more than one kind of help, such as a pelvic floor therapist, a
        fertility specialist or a pain doctor. That does not mean your pain is a
        mystery.
      </P>
    </div>
  );
}
