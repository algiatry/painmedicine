import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Callout, Figure, H2, KeyTakeaways, P } from "@/components/science/Figure";
import { FIG } from "@/lib/fig";

/**
 * /treatments/opioid-stewardship – the mind-and-brain side of pain
 * medication safety. Opioid-receptor content → SAMHSA helpline inline
 * (house rule), CDC-2022-aligned, never "how to obtain."
 */
export default function OpioidStewardship() {
  return (
    <div>
      <KeyTakeaways
        items={[
          <>
            Opioids relieve pain, but they also <strong>slow breathing</strong>.
            That is how an overdose kills.
          </>,
          <>
            <strong>Physical dependence</strong> can happen to anyone who takes
            opioids regularly. It is not the same as addiction.
          </>,
          <>
            The danger rises when opioids are mixed with{" "}
            <strong>alcohol, benzodiazepines or sleep medicines</strong>. Keep
            naloxone at home.
          </>,
          <>
            Do not stop long-term opioids suddenly. Plan a{" "}
            <strong>gradual taper</strong> with your prescriber.
          </>,
        ]}
      />

      <Callout tone="caution" title="If someone may be overdosing, call 911">
        Signs include very slow or stopped breathing, blue or purple lips or
        fingernails, and a person who cannot be woken.{" "}
        <strong>Call 911, then give naloxone</strong> if you have it. Lay the
        person on their side and stay until help arrives. Naloxone can wear
        off before the opioid does, so they still need medical care even if
        they wake up.
      </Callout>

      <DependenceVsAddictionFigure />

      <H2 id="how-they-work">How opioids work</H2>
      <P>
        Your body makes its own pain-relieving chemicals, called endorphins.
        Opioids act on the same receptors. Those receptors do more than dull
        pain. They also help control <strong>breathing</strong> and make some
        experiences feel <strong>rewarding</strong>. That is why one medicine can
        ease pain, slow breathing and lead to cravings.
      </P>
      <P>
        Opioids still have an important place. They can help with severe
        short-term pain, such as after surgery or a major injury. They are also
        used in cancer care and at the end of life.
      </P>
      <P>
        For most long-term pain, the CDC&rsquo;s 2022 guideline says to try
        other treatments first. In the year-long SPACE trial, people with chronic
        back, hip or knee pain took either opioids or other pain medicines. Opioids
        did no better at helping them function, and they caused more side effects.
      </P>

      <H2 id="dependence">Dependence is not the same as addiction</H2>
      <P>
        With regular use, your body can adapt to opioids. This is{" "}
        <strong>physical dependence</strong>. If you stop suddenly or cut the
        dose too fast, you can have withdrawal symptoms such as sweating, muscle
        aches and anxiety. Talk with your prescriber before you change anything.
      </P>
      <P>
        <strong>Opioid use disorder</strong>, or addiction, is a medical
        condition. Signs include craving, losing control over use, and continuing
        despite harm. Most people prescribed opioids for pain do not develop it.
      </P>
      <P>
        Opioid use disorder can be treated. Options include buprenorphine,
        methadone, naltrexone and counseling. The SAMHSA National Helpline,{" "}
        <strong>1-800-662-HELP (4357)</strong>, is free, confidential and open
        24/7. Family members can call too.
      </P>

      <H2 id="tolerance">How tolerance raises the risk</H2>
      <P>
        Over time, the same dose may relieve less pain. This is called{" "}
        <strong>tolerance</strong>. It can lead to higher doses. But your body may
        not adapt to the breathing effects as quickly, so each increase can carry
        more risk.
      </P>
      <P>
        Tolerance also <strong>drops after a break</strong>. After a taper, detox
        or time in jail, a dose you once handled can stop your breathing. Never go
        back to an old dose on your own. The CDC advises offering naloxone to
        people in this situation.
      </P>
      <P>
        Sometimes long-term opioids make pain worse. This is called{" "}
        <strong>opioid-induced hyperalgesia</strong>. Pain may spread, or a light
        touch may hurt. If your pain keeps rising as your dose goes up, tell your
        prescriber. Ask whether a slow taper and other treatments could help.
      </P>

      <OverdoseCombinationsFigure />

      <H2 id="overdose">Which combinations are most dangerous?</H2>
      <P>
        Most opioid overdose deaths involve more than one substance. The FDA puts
        its strongest warning on taking opioids with{" "}
        <strong>benzodiazepines</strong>, such as alprazolam, lorazepam and
        diazepam. Both can slow breathing. Alcohol, sleep medicines, gabapentin
        and pregabalin can add to the effect.
      </P>
      <P>
        Tell your prescriber and pharmacist about everything you take that can
        make you sleepy. Include alcohol and anything you take without a
        prescription.
      </P>
      <P>
        <strong>Naloxone</strong> (Narcan and generics) blocks opioids and can
        restore breathing within minutes. You can buy it without a prescription
        in all 50 states. Friends and family can use it, and it will not harm
        someone who has not taken opioids. It does not replace a{" "}
        <strong>911 call</strong>, because the opioid can outlast it.
      </P>
      <P>
        If there are opioids in your home, keep naloxone there too, and show
        others where it is. The CDC says clinicians should offer it with opioid
        prescriptions, especially to people who take sedatives or higher doses, or
        who have sleep apnea or a past overdose.
      </P>
      <P>
        U.S. overdose deaths fell by nearly a quarter in the year to September
        2024, the CDC reported in February 2025. Wider access to naloxone, better
        access to{" "}
        <Link
          href="/treatments/buprenorphine-for-pain"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          buprenorphine
        </Link>{" "}
        and other treatment, and changes in the illegal drug supply may all have
        helped. Overdose was still the leading cause of death for Americans ages 18
        to 44.
      </P>

      <H2 id="storage">How to store and dispose of opioids</H2>
      <P>
        Many misused prescription opioids come from friends and relatives, not
        strangers. Lock yours up, away from children, teens and visitors. Keep
        them in the original container and count what is left.
      </P>
      <P>
        Do not save leftovers &ldquo;just in case.&rdquo; Take them to a drop box
        at a pharmacy or police station, or to a DEA Take Back day. If you cannot
        get to one, check the FDA&rsquo;s flush list. It names the medicines that
        are dangerous enough to flush.
      </P>

      <H2 id="tapering">If you have taken opioids for a long time</H2>
      <P>
        Many people can lower their dose with time and support. Do not rush it,
        and do not do it alone. Guidelines warn against fast or forced tapers.
        They can cause severe withdrawal, uncontrolled pain and depression. They
        also raise the risk of overdose if you go back to an old dose.
      </P>
      <P>
        A good taper gives your body time to adjust. Movement, other pain
        medicines and emotional support can help along the way. Our guide to{" "}
        <Link
          href="/treatments/tapering-opioids"
          className="text-brand underline decoration-faint underline-offset-2 hover:decoration-brand"
        >
          tapering opioids safely
        </Link>{" "}
        explains what to expect.
      </P>
      <P>
        If stopping feels impossible, that is not a failure. Tell your clinician,
        or call SAMHSA at <strong>1-800-662-HELP (4357)</strong> at any hour.
      </P>
    </div>
  );
}

function DependenceVsAddictionFigure() {
  return (
    <Figure
      sources={figureSources.dependence}
      caption="Physical dependence can develop with regular opioid use. Withdrawal alone during medically supervised treatment does not establish opioid use disorder. Clinicians look for a pattern of use that causes distress or impairment."
    >
      <svg
        role="img"
        aria-labelledby="dep-title dep-desc"
        viewBox="0 0 740 190"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="dep-title">Dependence versus opioid use disorder</title>
        <desc id="dep-desc">
          Two cards side by side: dependence – a possible adaptation to regular use,
          withdrawal on sudden stop, managed by taper, and opioid use
          disorder, a treatable medical condition.
        </desc>
        <g>
          <rect x="20" y="20" width="340" height="150" rx="10" fill={FIG.nerveGround} stroke={FIG.nerve} strokeOpacity="0.5" />
          <text x="190" y="52" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
            Dependence
          </text>
          <text x="190" y="74" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
            = physiology
          </text>
          <text x="190" y="102" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            body can adapt to regular use
          </text>
          <text x="190" y="124" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            stopping suddenly can cause withdrawal
          </text>
          <text x="190" y="150" textAnchor="middle" fontSize="12" fontWeight="600" fill={FIG.nerveDark}>
            discuss changes with your clinician
          </text>
        </g>
        <g>
          <rect x="380" y="20" width="340" height="150" rx="10" fill={FIG.signalGround} stroke={FIG.signalDark} strokeOpacity="0.6" />
          <text x="550" y="52" textAnchor="middle" fontSize="15" fontWeight="700" fill={FIG.ink}>
            Opioid use disorder
          </text>
          <text x="550" y="74" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
            = a medical condition
          </text>
          <text x="550" y="102" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            loss of control · craving
          </text>
          <text x="550" y="124" textAnchor="middle" fontSize="12.5" fill={FIG.textMid}>
            use continues despite harm
          </text>
          <text x="550" y="150" textAnchor="middle" fontSize="12" fontWeight="600" fill={FIG.signalTextDark}>
            treatable – help: 1-800-662-4357
          </text>
        </g>
      </svg>
    </Figure>
  );
}

function OverdoseCombinationsFigure() {
  return (
    <Figure sources={figureSources.sedation} caption="Combining opioids with alcohol, benzodiazepines or other sedating medicines can slow breathing dangerously. Naloxone reverses the opioid effect. Other sedatives can still affect breathing.">
      <svg
        role="img"
        aria-labelledby="od-title od-desc"
        viewBox="0 0 740 240"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="od-title">Sedative combinations and breathing</title>
        <desc id="od-desc">
          Arrows from opioid, benzodiazepine, alcohol, and sleep medication
          converge on a breathing-control node, with naloxone shown blocking
          the opioid arrow.
        </desc>
        <defs>
          <marker id="od-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0 0 L 9 4.5 L 0 9 z" fill={FIG.faint} />
          </marker>
          <marker id="od-block" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0 1 L 0 9" stroke={FIG.caution} strokeWidth="3" />
          </marker>
        </defs>

        {/* central node */}
        <rect x="500" y="86" width="220" height="68" rx="12" fill={FIG.cautionGround} stroke={FIG.cautionEdge} />
        <text x="610" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
          Brainstem breathing control
        </text>
        <text x="610" y="136" textAnchor="middle" fontSize="12" fill={FIG.cautionText}>
          each can slow breathing
        </text>

        {/* source cards + arrows */}
        {[
          { y: 18, label: "opioid", sub: "the prescription", block: true },
          { y: 74, label: "benzodiazepine", sub: "alprazolam · lorazepam", block: false },
          { y: 130, label: "alcohol", sub: "any amount adds up", block: false },
          { y: 186, label: "sleep / sedative meds", sub: "incl. gabapentinoids", block: false },
        ].map((s) => (
          <g key={s.label}>
            <rect x="20" y={s.y} width="200" height="44" rx="9" fill={FIG.paper} stroke={FIG.line} />
            <text x="120" y={s.y + 19} textAnchor="middle" fontSize="13" fontWeight="700" fill={FIG.ink}>
              {s.label}
            </text>
            <text x="120" y={s.y + 36} textAnchor="middle" fontSize="11" fill={FIG.muted}>
              {s.sub}
            </text>
            <path
              d={`M 226 ${s.y + 22} C 340 ${s.y + 22}, 420 ${120}, 494 116`}
              fill="none"
              stroke={s.block ? FIG.caution : FIG.faint}
              strokeWidth="2"
              strokeDasharray={s.block ? "5 4" : undefined}
              markerEnd={s.block ? "url(#od-block)" : "url(#od-arrow)"}
            />
          </g>
        ))}

        {/* naloxone note */}
        <g>
          <rect x="238" y="12" width="190" height="30" rx="15" fill={FIG.nerveGround} stroke={FIG.nerve} strokeOpacity="0.6" />
          <text x="333" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={FIG.nerveDark}>
            naloxone blocks this path
          </text>
        </g>
      </svg>
    </Figure>
  );
}
