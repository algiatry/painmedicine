import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – one neighborhood, many tenants. The pelvis packs bladder,
 * bowel, reproductive organs, a muscular floor, and a dense nerve supply
 * into a small space, all reporting to overlapping spinal segments. That
 * convergence is why pelvic pain so often has more than one source.
 */
const TENANTS = [
  { label: "Bladder", sub: "IC / bladder pain syndrome", x: 154, y: 70 },
  { label: "Bowel", sub: "irritable bowel", x: 526, y: 70 },
  { label: "Reproductive organs", sub: "endometriosis, prostate", x: 154, y: 254 },
  { label: "Pelvic floor muscles", sub: "muscle tenderness", x: 526, y: 254 },
];

export function NeighborhoodFigure() {
  return (
    <Figure
      sources={figureSources.pelvicOverlap}
      caption="Signals from pelvic organs can converge along shared nerve pathways. This may help explain why symptoms overlap. The boxes show possible contributors, including pelvic floor muscles. They do not show the actual position of each organ."
    >
      <svg
        role="img"
        aria-labelledby="pelvis-title pelvis-desc"
        viewBox="0 0 680 324"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="pelvis-title">Why pelvic pain rarely has a single source</title>
        <desc id="pelvis-desc">
          Four boxes for the bladder, bowel, reproductive organs and pelvic
          floor muscles connect to shared sensory pathways.
        </desc>
        {TENANTS.map(({ label, sub, x, y }) => (
          <g key={label}>
            <line x1={x} y1={y} x2="340" y2="162" stroke={FIG.nerve} strokeWidth="2" />
            <rect x={x - 138} y={y - 48} width="276" height="96" rx="14" fill={FIG.nerveTint} stroke={FIG.nerve} />
            <text x={x} y={y - 6} textAnchor="middle" fontSize="19" fontWeight="700" fill={FIG.ink}>
              {label}
            </text>
            <text x={x} y={y + 22} textAnchor="middle" fontSize="16" fill={FIG.textMid}>
              {sub}
            </text>
          </g>
        ))}
        <rect x="202" y="133" width="276" height="58" rx="29" fill={FIG.nerveDark} />
        <text x="340" y="168" textAnchor="middle" fontSize="18" fontWeight="700" fill={FIG.white}>
          Shared sensory pathways
        </text>
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – the six domains clinicians phenotype (UPOINT), generalized:
 * pain is sorted by which systems are contributing, not by one organ.
 */
const DOMAINS = [
  ["Urinary", "frequency, urgency, bladder pain"],
  ["Psychosocial", "mood, stress, catastrophizing"],
  ["Organ-specific", "prostate tenderness"],
  ["Infection", "evidence of infection"],
  ["Neurologic / systemic", "IBS, fibromyalgia, sensitized system"],
  ["Tenderness", "pelvic floor muscle trigger points"],
];

function DomainsFigure() {
  return (
    <Figure
      sources={figureSources.pelvicDomains}
      caption="Researchers developed UPOINT to describe symptoms and examination findings in men with chronic prostatitis and chronic pelvic pain syndrome. Their study linked more active domains to greater symptom severity. It did not test whether treating every domain improves outcomes."
    >
      <svg
        role="img"
        aria-labelledby="upoint-title upoint-desc"
        viewBox="0 0 680 250"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="upoint-title">Six domains of chronic pelvic pain</title>
        <desc id="upoint-desc">
          Six labeled cards in a two-by-three grid: urinary, psychosocial,
          organ-specific, infection, neurologic or systemic, and tenderness,
          each with a short example.
        </desc>
        {DOMAINS.map(([label, sub], i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 24 + col * 214;
          const y = 24 + row * 108;
          return (
            <g key={label}>
              <rect x={x} y={y} width="200" height="90" rx="12" fill={FIG.ground} stroke={FIG.soft} />
              <circle cx={x + 22} cy={y + 26} r="8" fill={i === 5 ? FIG.signal : FIG.nerve} />
              <text x={x + 38} y={y + 31} fontSize="13.5" fontWeight="700" fill={FIG.ink}>
                {label}
              </text>
              <text x={x + 16} y={y + 58} fontSize="11.5" fill={FIG.textMid}>
                {sub.length > 30 ? sub.slice(0, sub.lastIndexOf(" ", 30)) : sub}
              </text>
              {sub.length > 30 && (
                <text x={x + 16} y={y + 74} fontSize="11.5" fill={FIG.textMid}>
                  {sub.slice(sub.lastIndexOf(" ", 30) + 1)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

export default function ChronicPelvicPain() {
  return (
    <div>
      <P>
        <strong>Chronic pelvic pain</strong> is pain below your belly button that has lasted six
        months or more. It can affect anyone. Studies have found it in about 6% to 27% of women,
        depending on the country and how it was measured. Men get it too. It often has more than one cause.
      </P>

      <KeyTakeaways
        items={[
          <>Normal tests do <strong>not</strong> mean that nothing is wrong. Scans do not show muscle pain.</>,
          <>Tight or tender <strong>pelvic floor muscles</strong> are often part of the problem.</>,
          <><strong>Pelvic floor physical therapy</strong> has some of the best evidence, especially for women.</>,
          <>In a large trial, <strong>gabapentin</strong> did not help more than placebo, and it caused more side effects.</>,
        ]}
      />

      <H2 id="neighborhood">Why can pelvic pain have more than one cause?</H2>
      <NeighborhoodFigure />
      <P>
        Your bladder, bowel, reproductive organs and pelvic floor muscles sit close together. They
        also share nerve pathways. Pain in one can feel as if it comes from another. Over time,
        nerves can become more sensitive, and nearby areas may start to hurt too.
      </P>

      <P>
        A 2021 review looked at chronic pelvic pain in women. In about 80%, the cause was not in the
        reproductive organs. Muscle and joint problems were found in 50% to 90%.
      </P>

      <H2 id="sources">What can cause chronic pelvic pain?</H2>
      <P>
        You may have more than one of these:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Pelvic floor muscle pain.</strong> These muscles can become tight and sore. A trained clinician can check by pressing on them gently. A scan cannot show this.</li>
        <li><strong>Endometriosis.</strong> Tissue like the lining of the uterus grows outside it. Read our{" "}<Link href="/conditions/endometriosis" className={link}>endometriosis guide</Link>.</li>
        <li><strong>Bladder pain syndrome,</strong> also called interstitial cystitis. Pain builds as the bladder fills and eases after you urinate. Tests do not find an infection.</li>
        <li><strong>Irritable bowel syndrome.</strong> Cramps come with changes in your bowel habits.</li>
        <li><strong>Chronic prostatitis, or chronic pelvic pain syndrome, in men.</strong> Most men with long-lasting symptoms do not have a bacterial infection. If tests find no infection, ask why you need more antibiotics.</li>
        <li><strong>Nerve injury.</strong> A nerve can be hurt or squeezed, sometimes after surgery or childbirth. This can cause burning pain that is worse when you sit. See{" "}<Link href="/conditions/persistent-postsurgical-pain" className={link}>pain after surgery</Link>.</li>
      </ul>

      <H2 id="phenotyping">How do clinicians find the causes?</H2>
      <DomainsFigure />
      <P>
        A good exam looks at more than one organ. It covers your bladder, bowel, reproductive organs,
        muscles, nerves, mood and sleep. You can ask the clinician to explain each step. You can also
        ask for someone to be with you, and you can say stop at any time.
      </P>

      <P>
        The chart above shows UPOINT, a checklist made for men with pelvic pain. Men with problems in
        more areas had worse symptoms.
      </P>

      <H2 id="treatment">What treatments can help?</H2>
      <P>
        Treatment depends on the causes. You may need more than one.
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Pelvic floor physical therapy.</strong> A 2025 review of trials in women found that physical therapy using several methods lowered pain. In a trial of 81 women with bladder pain and tender pelvic muscles, 59% felt at least moderately better. With general massage, it was 26%. If your muscles are already tight, strengthening exercises such as Kegels may not be right for you. Ask the therapist.</li>
        <li><strong>Treatment for a specific organ.</strong> This may mean hormones or surgery for endometriosis, or changes in diet for irritable bowel.</li>
        <li><strong>Medicines for nerve pain.</strong> In a trial of 306 women with no clear cause on a laparoscopy, gabapentin did not lower pain more than placebo. Serious side effects were more common with it. Other medicines have been studied less. Read about{" "}<Link href="/treatments/medications-for-pain" className={link}>medicines for pain</Link>.</li>
        <li><strong>Injections or nerve stimulation.</strong> These may be an option for some people. See{" "}<Link href="/treatments/interventional-procedures" className={link}>pain procedures</Link>.</li>
        <li><strong>Counseling.</strong> In the 2025 review, it did not lower pain by itself, but it slightly improved sexual function. It may also help you cope. Being offered counseling does not mean that the pain is in your head.</li>
      </ul>

      <P>
        Opioids are not usually advised for long-term pelvic pain. If you or someone you love is
        struggling with opioid or other substance use, call the SAMHSA National Helpline at{" "}
        <strong>1-800-662-HELP (4357)</strong>. It is free, private and open 24/7.
      </P>

      <H2 id="whats-coming">What are researchers studying?</H2>
      <P>
        Researchers are testing ways to match treatment to the causes each person has. Read about{" "}
        <Link href="/future-of-pain-medicine/precision-pain-medicine" className={link}>precision pain medicine</Link>.
      </P>

      <H2 id="specialist">When should I get help?</H2>
      <P>
        <strong>Get emergency care</strong> for pelvic pain that is severe or getting worse, or that
        comes with fainting, heavy vaginal bleeding or trouble breathing.
      </P>

      <P>
        <strong>Get urgent care</strong> for pelvic pain with fever, vomiting, blood in your urine or
        stool, or trouble passing urine or stool, or if you could be pregnant. See a clinician soon
        for bleeding you cannot explain, a new lump or weight loss.
      </P>

      <P>
        If pain has lasted for months and your tests are normal, ask for someone who checks the pelvic
        floor muscles. This may be a gynecologist, a urologist or a{" "}
        <Link href="/find-help" className={link}>pain specialist</Link>{" "}who works with a pelvic floor physical therapist. If
        someone tells you nothing is wrong because your tests are normal, it is reasonable to get a
        second opinion.
      </P>
    </div>
  );
}
