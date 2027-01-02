import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

const STEPS = [
  {
    x: 40,
    top: 230,
    cx: 135,
    fill: FIG.ground,
    stroke: FIG.line,
    title: "Small molecules",
    sub: "bind nerve targets",
    ex: "gabapentinoids",
  },
  {
    x: 250,
    top: 160,
    cx: 345,
    fill: FIG.indigoTint,
    stroke: FIG.indigo,
    title: "Antibodies",
    sub: "bind a target",
    ex: "CGRP or receptor",
  },
  {
    x: 460,
    top: 90,
    cx: 555,
    fill: FIG.violetTint,
    stroke: FIG.violet,
    title: "Gene therapy",
    sub: "gene silencing in mice",
    ex: "NaV1.7 / SCN9A",
  },
];

function PrecisionFigure() {
  const baseline = 310;
  return (
    <Figure
      sources={figureSources.precisionTargets}
      caption="The steps show different drug targets. The gene study tested a way to reduce NaV1.7 production in mice. The height of a step says nothing about how much relief a person might get."
    >
      <svg
        role="img"
        aria-labelledby="bio-title bio-desc"
        viewBox="0 0 740 340"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="bio-title">The precision ladder of pain treatments</title>
        <desc id="bio-desc">
          Three targets illustrated by gabapentinoids, CGRP antibodies and experimental gene silencing in mice.
        </desc>

        {/* precision arrow along the tops */}
        <line x1="120" y1="235" x2="660" y2="80" stroke={FIG.nerve} strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#bio-arrow)" />
        <defs>
          <marker id="bio-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0 0 L 9 4.5 L 0 9 z" fill={FIG.nerve} />
          </marker>
        </defs>
        <text x="664" y="70" textAnchor="end" fontSize="12.5" fontWeight="600" fill={FIG.nerveDark}>
          different targets →
        </text>

        {STEPS.map((s) => (
          <g key={s.title}>
            <rect x={s.x} y={s.top} width="190" height={baseline - s.top} rx="10" fill={s.fill} stroke={s.stroke} strokeOpacity="0.5" />
            <text x={s.cx} y={s.top + 28} textAnchor="middle" fontSize="16" fontWeight="700" fill={FIG.ink}>
              {s.title}
            </text>
            <text x={s.cx} y={s.top + 48} textAnchor="middle" fontSize="13" fill={FIG.textMid}>
              {s.sub}
            </text>
            <text x={s.cx} y={s.top + 68} textAnchor="middle" fontSize="12" fill={FIG.muted}>
              {s.ex}
            </text>
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export default function BiologicsGeneTherapy() {
  return (
    <div>
      <PrecisionFigure />

      <P>
        Some newer pain treatments aim at one target in the body. A few already help
        people with migraine. Others are still being tested, and some have failed. This
        page explains which is which.
      </P>

      <KeyTakeaways
        items={[
          <><strong>Migraine:</strong> antibody shots that block a protein called CGRP are approved and can prevent attacks.</>,
          <><strong>Arthritis:</strong> none of these targeted antibodies is approved for arthritis pain. One eased pain but harmed some people&rsquo;s joints.</>,
          <><strong>Gene therapy:</strong> none is approved for pain. One large trial missed its main goal, and another is on hold.</>,
          <><strong>Stem cell shots:</strong> none is approved by the FDA for pain or joint problems.</>,
        ]}
      />

      <H2 id="migraine">What works now for migraine?</H2>
      <P>
        A <strong>biologic</strong> is a medicine made from living cells. Many biologics
        are antibodies, which are proteins that stick to one target.
      </P>

      <P>
        A protein called <strong>CGRP</strong> helps to set off migraine attacks. In
        2018, the FDA approved erenumab (Aimovig), the first antibody that blocks it.
        Others followed.
      </P>

      <P>
        In a trial of 955 people, the average was about 8 migraine days a month at the
        start. After four to six months, that fell by:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>3 to 4 days</strong> with erenumab</li>
        <li><strong>about 2 days</strong> with a placebo</li>
      </ul>

      <P>
        These medicines help to prevent attacks. They do not rid you of migraine, and
        they do not help everyone. See{" "}
        <Link href="/treatments/cgrp-and-headache-treatments" className={link}>how CGRP medicines are used, and their risks</Link>.
      </P>

      <H2 id="ngf">What about arthritis pain?</H2>
      <P>
        <strong>Tanezumab</strong> blocks nerve growth factor, a protein that makes pain
        nerves more sensitive. It eased arthritis pain, but it also harmed some
        people&rsquo;s joints. In a trial of about 3,000 people, joint problems were
        more common with it than with common anti-inflammatory pills. The higher the
        dose, the more there were. An FDA panel voted against it, and the makers stopped
        work on it in 2021.
      </P>

      <P>
        <strong>LEVI-04</strong> acts on a related protein. In a 2026 trial of 518
        people with knee arthritis, it lowered pain by about half a point to just under
        one point more than a placebo, out of 10. Joint problems were no more common
        than with the placebo. Larger and longer trials are needed to be sure. It is not
        approved.
      </P>

      <H2 id="gene">Is there a gene therapy for pain?</H2>
      <P>
        <strong>Not yet.</strong> Gene therapy changes how the body makes or uses a
        protein. Two examples have reached trials in people with nerve pain:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>VM202 (Engensis)</strong> carries a gene for a growth factor into the leg muscles. In a trial of 500 people with painful diabetic nerve damage, it missed its main goal for pain. A smaller follow-up with 101 people looked better, but that does not prove it works.</li>
        <li><strong>ST-503</strong> aims to turn down SCN9A, a gene that pain nerves use to send signals. People born without a working copy may feel no pain. The first trial in people is on hold while the company looks for someone to take it over. No results have been posted.</li>
      </ul>

      <P>
        In another study, turning down SCN9A eased pain in mice. But treatments that work in
        mice often do not work in people.
      </P>

      <H2 id="hype">Do stem cell or PRP shots work?</H2>
      <P>
        Clinics sell these for joint pain, often at a high price. The proof is weak or
        mixed.
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Stem cells:</strong> a 2025 Cochrane review found that they may slightly ease knee arthritis pain for up to six months. The studies were small, and the reviewers were not confident in the result. The FDA says that no stem cell product is approved for any joint, bone or muscle problem, or for chronic pain.</li>
        <li><strong>Platelet-rich plasma (PRP):</strong> this is made from your own blood. In a trial of 288 people with knee arthritis, it was no better than salt water after a year. A 2026 review of trials did find a benefit, so experts do not all agree.</li>
      </ul>

      <P>
        Before you pay, ask what the product is, whether the FDA has approved it for
        your problem, and what happens if it goes wrong. Compare{" "}
        <Link href="/future-of-pain-medicine/regenerative-medicine" className={link}>the studies of PRP and stem cells</Link>.
      </P>

      <H2 id="ladder">What does this mean for me?</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>If you have migraine, ask whether a CGRP medicine could suit you.</li>
        <li>If a clinic offers gene therapy or stem cells for pain, be careful. Ask for proof that it is approved, or that it is part of a registered trial.</li>
        <li>If you want to join a trial, talk it over with your clinician first. Be wary of any trial that charges you to take part.</li>
      </ul>

      <P>
        You can follow these treatments in our{" "}
        <Link href="/future-of-pain-medicine/pipeline" className={link}>pain treatment pipeline</Link>.
      </P>
    </div>
  );
}
