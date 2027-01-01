import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Callout, Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – the three sources of cancer pain: the disease, the treatment,
 * and the years after.
 */
export function SourcesFigure() {
  return (
    <Figure
      sources={figureSources.cancerSources}
      caption="Cancer can cause pain by affecting bones, nerves or organs. Treatment can also cause pain, and some symptoms persist after treatment ends. These categories overlap. New pain can have other causes and deserves assessment."
    >
      <svg
        role="img"
        aria-labelledby="src-title src-desc"
        viewBox="0 0 680 300"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="src-title">The three sources of cancer pain</title>
        <desc id="src-desc">
          Three panels. The disease: pain from bone involvement, pressed
          nerves, and stretched organs. The treatment: pain after surgery,
          nerve damage from chemotherapy, and radiation effects. The years
          after: survivor pain – neuropathy, surgical sites, and joint pain
          from hormone therapy.
        </desc>

        {[14, 238, 462].map((x) => (
          <rect key={x} x={x} y="24" width="204" height="252" rx="14" fill={FIG.paper} stroke={FIG.soft} strokeWidth="1.5" />
        ))}

        {/* the disease */}
        <text x="116" y="58" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
          The disease
        </text>
        <g transform="translate(96 76)">
          <path d="M12 8 C4 8 4 20 12 18 L12 34 C4 32 4 44 12 44 M28 8 C36 8 36 20 28 18 L28 34 C36 32 36 44 28 44 M12 12 h16 M12 40 h16" fill="none" stroke={FIG.faint} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="26" r="9" fill={FIG.signalTint} opacity="0.9" />
          <circle cx="20" cy="26" r="4" fill={FIG.signal} />
        </g>
        <g fontSize="11.5" fill={FIG.textMid} textAnchor="middle">
          <text x="116" y="158">bone involvement</text>
          <text x="116" y="176">nerves pressed or invaded</text>
          <text x="116" y="194">organs stretched or blocked</text>
        </g>
        <text x="116" y="240" textAnchor="middle" fontSize="11" fill={FIG.muted}>
          often mixed: tissue + nerve at once
        </text>

        {/* the treatment */}
        <text x="340" y="58" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
          The treatment
        </text>
        <g transform="translate(320 76)" fill="none" stroke={FIG.faint} strokeWidth="2.5" strokeLinecap="round">
          <path d="M20 4 C12 16 8 24 8 32 a12 12 0 0 0 24 0 C32 24 28 16 20 4 z" />
          <path d="M14 44 l4 -4 4 4 4 -4" stroke={FIG.signalDark} strokeWidth="2.2" />
        </g>
        <g fontSize="11.5" fill={FIG.textMid} textAnchor="middle">
          <text x="340" y="158">pain around surgical sites</text>
          <text x="340" y="176">chemotherapy nerve damage</text>
          <text x="340" y="194">radiation&rsquo;s local effects</text>
        </g>
        <text x="340" y="240" textAnchor="middle" fontSize="11" fill={FIG.muted}>
          symptoms can vary by treatment
        </text>

        {/* the years after */}
        <text x="564" y="58" textAnchor="middle" fontSize="14" fontWeight="700" fill={FIG.ink}>
          The years after
        </text>
        <g transform="translate(540 84)" fill="none" stroke={FIG.faint} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20 H40" />
          <path d="M30 10 L42 20 L30 30" />
          <circle cx="4" cy="20" r="3" fill={FIG.nerve} stroke="none" />
        </g>
        <g fontSize="11.5" fill={FIG.textMid} textAnchor="middle">
          <text x="564" y="158">lasting neuropathy in hands and feet</text>
          <text x="564" y="176">post-surgical pain</text>
          <text x="564" y="194">joint pain from hormone therapy</text>
        </g>
        <text x="564" y="240" textAnchor="middle" fontSize="11" fill={FIG.muted}>
          pain can persist after treatment
        </text>
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – palliative care is not giving up: the Temel 2010 randomized
 * trial, drawn soberly.
 */
function PalliativeFigure() {
  return (
    <Figure sources={figureSources.palliative} caption="In the Temel trial, patients with metastatic non-small-cell lung cancer who received early palliative care alongside oncology care reported better quality of life. Median survival was 11.6 months with early palliative care and 8.9 months with standard care. These group results cannot predict an individual’s survival.">
      <svg
        role="img"
        aria-labelledby="pal-title pal-desc"
        viewBox="0 0 680 240"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="pal-title">Early palliative care in the Temel trial</title>
        <desc id="pal-desc">
          Two horizontal bars comparing median survival: standard cancer care
          alone, 8.9 months; cancer care plus palliative care from diagnosis,
          11.6 months – alongside better quality of life and less depression.
        </desc>

        <text x="40" y="52" fontSize="13.5" fontWeight="700" fill={FIG.ink}>
          Cancer care + palliative care from diagnosis
        </text>
        <rect x="40" y="62" width="445" height="30" rx="6" fill={FIG.nerve} />
        <text x="497" y="82" fontSize="13.5" fontWeight="700" fill={FIG.nerveDark}>
          11.6 months
        </text>

        <text x="40" y="132" fontSize="13.5" fontWeight="700" fill={FIG.ink}>
          Standard cancer care alone
        </text>
        <rect x="40" y="142" width="341" height="30" rx="6" fill={FIG.faint} />
        <text x="393" y="162" fontSize="13.5" fontWeight="700" fill={FIG.muted}>
          8.9 months
        </text>

        <text x="40" y="212" fontSize="12" fill={FIG.textMid}>
          median survival – alongside better quality of life and less depression
        </text>
      </svg>
    </Figure>
  );
}

export default function CancerPain() {
  return (
    <div>
      <P>
        Cancer pain is common. Studies find it in about{" "}
        <strong>55% of people during cancer treatment</strong> and{" "}
        <strong>66% of those with advanced disease</strong>. It can also be
        treated, and treating it is part of treating cancer. You do not have to
        put up with pain before you ask for help.
      </P>

      <KeyTakeaways
        items={[
          <>Pain affects about <strong>55% of people during cancer treatment</strong> and <strong>66% of those with advanced disease</strong>.</>,
          <><strong>Tell your team early.</strong> Pain that no one knows about often goes untreated.</>,
          <>Opioids are a standard treatment for stronger cancer pain. Your team can plan for side effects and <strong>watch for addiction</strong>.</>,
          <>Palliative care eases symptoms <strong>alongside cancer treatment, at any stage</strong>.</>,
          <><strong>New pain after cancer</strong> should be checked. Do not assume it is left over from treatment.</>,
        ]}
      />

      <H2 id="sources">Where cancer pain comes from</H2>
      <SourcesFigure />
      <P>
        The <strong>cancer</strong> itself can cause pain. Cancer that spreads
        to bone can ache deeply and hurt more when you move. A tumor can also
        press on nerves or stretch an organ.
      </P>
      <P>
        <strong>Treatment</strong> can hurt too. Surgery can leave a sore area,
        and radiation can irritate nearby tissue. Some chemotherapy damages
        nerves in the hands and feet. This is a type of{" "}
        <Link href="/conditions/neuropathic-pain" className={link}>
          nerve pain
        </Link>
        .
      </P>
      <P>
        Some people still have pain <strong>years after treatment</strong>. Many
        have more than one kind of pain at once, so a plan often combines
        several treatments.
      </P>

      <H2 id="the-plan">Making a pain plan</H2>
      <P>
        It is easier to keep pain under control than to catch up once it gets
        bad. If you have pain most of the time, your team may suggest medicine{" "}
        <strong>on a regular schedule</strong>. They will match the plan to your
        pain and change it as your needs change.
      </P>
      <P>
        You may also have <strong>“breakthrough” pain</strong>. This is a
        sudden flare that comes through even when your usual medicine is
        working. Ask what to do when it happens, and who to call if the plan
        stops working.
      </P>
      <P>
        At each visit, say where it hurts, what it feels like and what it stops
        you from doing. Our guide on{" "}
        <Link href="/understanding-pain/measuring-pain" className={link}>
          how to describe pain
        </Link>{" "}
        can help.
      </P>

      <H2 id="opioids">What to know about opioids</H2>
      <P>
        Opioids are a standard treatment for moderate to severe cancer pain.
        Many people worry about taking them. That worry is one reason cancer
        pain goes untreated, so talk about it openly with your team.
      </P>
      <P>
        Over time, you may need a higher dose for the same relief. This is{" "}
        <strong>tolerance</strong>. Your body may also get used to the medicine,
        so stopping suddenly causes withdrawal. This is{" "}
        <strong>physical dependence</strong>. Neither one means you are
        addicted.
      </P>
      <P>
        <strong>Addiction</strong> means you cannot control your use, even when
        it causes harm. Most people with cancer use opioids safely. But it can
        happen to anyone. One study estimated that up to 8% of people with
        cancer may be addicted to opioids. That is why your team will check in
        with you.
      </P>
      <P>
        Take opioids only as prescribed, and do not stop them suddenly. Ask how
        to prevent constipation from the start. Ask about keeping naloxone at
        home, too. If you cannot wake someone who takes opioids, or they are
        breathing slowly, call 911 and give naloxone if you have it.
      </P>
      <P>
        If you are worried about your own use, or someone else&rsquo;s, tell the
        team early. You can also call the SAMHSA helpline at 1-800-662-4357. It
        is free, confidential and always open.
      </P>

      <H2 id="toolbox">Other ways to treat cancer pain</H2>
      <P>
        Opioids are only one option. Depending on the cause, your team may
        suggest:
      </P>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>
          <Link href="/treatments/medications-for-pain" className={link}>
            Nerve pain medicines
          </Link>
          , such as duloxetine for nerve damage from chemotherapy.
        </li>
        <li>Steroids, or medicines that protect bone.</li>
        <li>
          <strong>Radiation</strong> for painful cancer in bone. In a review of
          11 trials, about 6 in 10 people had less pain. One session worked about
          as well as several, but more people needed treatment again later.
        </li>
        <li>
          A <strong>nerve block</strong>, such as a celiac plexus block for
          pancreatic cancer pain.
        </li>
        <li>
          An{" "}
          <Link href="/treatments/intrathecal-pumps" className={link}>
            implanted pump
          </Link>{" "}
          that sends medicine into the fluid around the spine, when other
          treatment is not enough.
        </li>
        <li>Physical therapy, counseling and help with sleep.</li>
      </ul>

      <H2 id="palliative">Palliative care is not giving up</H2>
      <PalliativeFigure />
      <P>
        Palliative care treats symptoms and supports your quality of life. You
        can have it <strong>alongside cancer treatment, at any stage</strong>.
        Being offered it does not mean your team has given up.
      </P>
      <P>
        One trial followed 151 people newly diagnosed with advanced lung cancer.
        Those who got palliative care early had better quality of life and were
        less likely to have symptoms of depression. They also lived longer on
        average. One trial in one kind of cancer cannot tell you what will happen
        for you.
      </P>
      <P>
        If pain or other symptoms trouble you most days, ask for a palliative
        care referral.
      </P>

      <H2 id="after">Pain after cancer treatment</H2>
      <P>
        About 39% of people have pain after treatment meant to get rid of
        their cancer. Common causes are nerve damage from chemotherapy, pain near a
        surgery site, and joint pain from hormone therapy.
      </P>
      <Callout tone="caution" title="Tell your team about any new pain">
        New pain can be a late effect of treatment. It can also be a sign that
        cancer has come back, or of a new cancer. It needs to be checked, even if
        your treatment ended years ago.
      </Callout>
      <P>
        Long-lasting pain after cancer can be treated. Options include exercise,
        physical therapy, counseling and medicines. Asking for help does not mean
        you are ungrateful for your recovery.
      </P>

      <H2 id="team">Who treats cancer pain</H2>
      <P>
        Start with your cancer team. They can treat most pain and refer you when
        you need more help. <strong>Palliative care</strong> specialists focus on
        symptoms at any stage.{" "}
        <Link href="/what-is-pain-medicine" className={link}>
          Pain medicine
        </Link>{" "}
        specialists can offer nerve blocks and pumps, and can help with pain that
        lasts after treatment.{" "}
        <Link href="/find-help" className={link}>
          Finding pain care near you
        </Link>{" "}
        explains how to reach them.
      </P>
    </div>
  );
}
