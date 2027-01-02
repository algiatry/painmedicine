import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * /treatments/opioids-for-acute-pain – what the largest overview of the
 * evidence (Sydney, Drugs 2026) found about opioids for short-term
 * pain, condition by condition. Literacy, not policy. Opioid content →
 * SAMHSA helpline inline (house rule), CDC-2022-aligned, never "how to
 * obtain," never an argument against opioids where they belong.
 */
export default function OpioidsForAcutePain() {
  return (
    <div>
      <P>
        It depends on the cause of the pain. Opioids can help after some painful
        procedures and with severe belly pain. They help only a little with sprains and
        strains. In a large trial, they did not help new back or neck pain.
      </P>

      <KeyTakeaways
        items={[
          <>For a hurt arm or leg, <strong>ibuprofen with acetaminophen worked as well</strong> as an opioid combination in one trial.</>,
          <>For new back or neck pain, an opioid did <strong>no better than a placebo</strong> after six weeks.</>,
          <>Opioids can still be <strong>the right choice for severe pain</strong>, such as after major surgery or a serious injury.</>,
          <>Never mix opioids with <strong>alcohol or sedatives</strong>. Together they can stop your breathing.</>,
        ]}
      />

      <H2 id="the-question">How much do opioids help?</H2>
      <P>
        In 2026, researchers at the University of Sydney pulled together 59 reviews of
        studies. The studies compared opioids with a placebo or no treatment for
        short-term pain. The chart shows the main results, plus one trial of back and
        neck pain.
      </P>

      <BenefitByConditionFigure />

      <H2 id="what-it-found">Which kinds of pain do they help?</H2>
      <P>
        The researchers scored pain from 0 to 100. In the first three hours, compared
        with a placebo, opioids lowered pain by:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>about 20 points</strong> after dental surgery</li>
        <li><strong>about 18 points</strong> for sudden, severe belly pain</li>
        <li><strong>about 15 points</strong> in children after ear surgery</li>
      </ul>

      <P>
        For <strong>sprains, strains and other muscle or joint injuries</strong>, opioid
        pills lowered pain by about 9 points between 6 and 48 hours. The researchers
        called this &ldquo;very small&rdquo;. About 1 in 10 more people had side
        effects.
      </P>

      <P>
        These are averages, so some people get more relief and some get less. The belly
        pain and ear surgery studies did not report side effects.
      </P>

      <H2 id="back-and-neck">Do opioids help new back or neck pain?</H2>
      <P>
        Probably not. The OPAL trial tested this in 347 adults who had been in pain for
        12 weeks or less. All of them got standard care. Half also took an opioid, and
        half took a placebo, for up to six weeks.
      </P>

      <P>
        At six weeks, average pain was 2.8 out of 10 with the opioid and 2.3 with the
        placebo. That was not a clear difference. More people who took the opioid had
        constipation. The researchers said that opioids should not be used for this kind
        of pain.
      </P>

      <P>
        See what can help with{" "}
        <Link href="/conditions/low-back-pain" className={link}>low back pain</Link> and{" "}
        <Link href="/conditions/neck-pain" className={link}>neck pain</Link>.
      </P>

      <H2 id="ibuprofen">Why was I only given ibuprofen?</H2>
      <P>
        It may be just as good for your kind of pain. A 2017 trial tested this in 416
        adults who came to an emergency department with a painful arm or leg. They got
        one dose of ibuprofen with acetaminophen, or one of three opioid combinations.
      </P>

      <P>
        Two hours later, pain had dropped by about 4 points out of 10 in every group.
        There was no important difference between them. The trial looked only at the
        first two hours, and it did not measure side effects.
      </P>

      <P>
        Injuries cause swelling, and ibuprofen acts on the chemicals behind it.
        Acetaminophen works in a different way, so the two are often used together. See{" "}
        <Link href="/treatments/medications-for-pain" className={link}>how pain medicines work</Link>.
      </P>

      <P>
        Ibuprofen is not safe for everyone. Ask first if you are pregnant, take a blood
        thinner, or have had a stomach ulcer, kidney disease or heart disease. If your
        pain is not under control, say so.
      </P>

      <H2 id="where-opioids-belong">When are opioids the right choice?</H2>
      <P>
        They may be needed when pain is severe and other medicines are not enough or not
        safe for you. Examples are major surgery, a serious injury or a bad burn.
      </P>

      <P>
        The Centers for Disease Control and Prevention (CDC) says that other treatments
        work at least as well for many common types of short-term pain. If an opioid is
        needed, it should be used only for as long as the pain is expected to be severe.
        This CDC advice does not cover cancer care, sickle cell disease or end-of-life
        care. People with those conditions may need a different plan.
      </P>

      <P>
        <strong>After you go home from surgery,</strong> you may not need one. A 2022
        review of 47 trials looked at small and medium operations, including many dental
        ones. Opioids did not ease pain more than other medicines did, and they caused
        more vomiting. None of the trials covered major surgery.
      </P>

      <P>
        Ask about your pain plan before an operation. You can also read about{" "}
        <Link href="/conditions/persistent-postsurgical-pain" className={link}>pain that lasts after surgery</Link>,
        and{" "}
        <Link href="/research-observatory/pain-after-surgery" className={link}>compare trials of pain medicines after surgery</Link>.
        Researchers are also testing a new opioid called{" "}
        <Link href="/future-of-pain-medicine/cebranopadol" className={link}>cebranopadol</Link>.
      </P>

      <H2 id="harms">What are the risks?</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li><strong>Common:</strong> constipation, nausea, sleepiness, dizziness and itching. Do not drive until you know how the medicine affects you.</li>
        <li><strong>Dangerous:</strong> slow breathing. The risk is higher if you are older, or have sleep apnea or lung disease. It is much higher if you also take alcohol, sleep medicines, benzodiazepines such as Xanax, or gabapentin or pregabalin.</li>
        <li><strong>Long-term use:</strong> in a US study of about 36,000 adults who were given opioids around surgery, about 6 in 100 were still filling opioid prescriptions three to six months later. It was less than 1 in 100 among similar people who had no surgery.</li>
      </ul>

      <P>
        Ask for <strong>naloxone</strong>, a medicine that can reverse an opioid
        overdose. Lock up your opioids. Take leftovers to a drug take-back site, such as
        a pharmacy. Read more about{" "}
        <Link href="/treatments/opioid-stewardship" className={link}>using opioids safely</Link>.
      </P>

      <P>
        If you have taken an opioid every day, do not stop suddenly. Ask for a{" "}
        <Link href="/treatments/tapering-opioids#how" className={link}>plan to lower it slowly</Link>.
        If your use, or someone else&rsquo;s, feels hard to control, call the SAMHSA
        National Helpline at <strong>1-800-662-HELP (4357)</strong>. It is free and
        confidential.
      </P>

      <H2 id="urgent">When should I get help right away?</H2>
      <P>
        <strong>Call 911 and give naloxone if you have it</strong> if someone who took
        an opioid cannot be woken, is breathing slowly or gasping, or has blue lips.
      </P>

      <P>
        <strong>Go to an emergency department</strong> for:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>an injured arm or leg that is numb, cold or pale, or that you cannot move</li>
        <li>new leg weakness, or new loss of bladder or bowel control</li>
        <li>pain that keeps getting worse even with medicine</li>
      </ul>

      <P>
        <strong>Get care the same day</strong> for a fever with pain that is getting
        worse, or a wound that is red, spreading or leaking fluid.
      </P>

      <H2 id="takeaway">What should I ask my clinician?</H2>
      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>What kind of pain is this, and what works best for it?</li>
        <li>Can I take ibuprofen and acetaminophen safely?</li>
        <li>If I need an opioid, how many days should I need it?</li>
        <li>What should I do if the pain is not under control?</li>
      </ul>
    </div>
  );
}

/**
 * Figure – benefit versus placebo by acute condition (0–100 pain scale,
 * from the Sydney overview and the OPAL trial), with an honest harms column.
 */
function BenefitByConditionFigure() {
  const rows: {
    label: string;
    sub: string;
    value: number;
    note: string;
    certainty: string;
    harm: string;
    harmTone: "none" | "data" | "more";
  }[] = [
    {
      label: "Acute abdominal pain",
      sub: "first 3 h",
      value: 18.4,
      note: "about 18 points lower",
      certainty: "high certainty",
      harm: "no harms data",
      harmTone: "none",
    },
    {
      label: "Dental surgery",
      sub: "first 3 h",
      value: 19.5,
      note: "about 20 points lower",
      certainty: "moderate certainty",
      harm: "no extra side effects found",
      harmTone: "data",
    },
    {
      label: "Ear-tube surgery (children)",
      sub: "first 3 h",
      value: 15,
      note: "about 15 points lower",
      certainty: "moderate certainty",
      harm: "no harms data",
      harmTone: "none",
    },
    {
      label: "Acute musculoskeletal pain",
      sub: "oral opioids, 6–48 h",
      value: 8.9,
      note: "about 9 points – “very small”",
      certainty: "moderate certainty",
      harm: "≈1 in 10 more side effects",
      harmTone: "more",
    },
    {
      label: "Acute back / neck pain",
      sub: "OPAL trial, 6 weeks",
      value: 0,
      note: "no significant benefit",
      certainty: "randomized trial",
      harm: "more constipation",
      harmTone: "more",
    },
  ];
  const rowH = 46;
  const top = 58;
  const barX = 236;
  const barMax = 180; // px for 20 points
  const scale = barMax / 20;

  return (
    <Figure sources={figureSources.acuteOpioids} caption="Average differences in pain scores versus placebo on a 0–100 scale. The overview measured abdominal and surgical pain immediately and musculoskeletal pain at a later time. The back and neck result comes from the separate OPAL trial. Missing harms data leave safety uncertain.">
      <svg
        role="img"
        aria-labelledby="ofa-title ofa-desc"
        viewBox="0 0 680 320"
        className="mx-auto block h-auto w-full max-w-3xl"
      >
        <title id="ofa-title">Opioid benefit versus placebo by acute condition</title>
        <desc id="ofa-desc">
          Horizontal bars: acute abdominal pain about 18 points lower, dental
          surgery about 20, ear-tube surgery about 15, acute musculoskeletal
          pain about 9 and labelled very small, and acute back or neck pain
          with no significant benefit. A harms column shows no data for
          abdominal and ear-tube surgery, no extra side effects for dental
          surgery, and more side effects for musculoskeletal and back or neck
          pain.
        </desc>

        {/* column headers */}
        <text x="20" y="30" fontSize="12" fontWeight="700" fill={FIG.muted}>
          CONDITION
        </text>
        <text x={barX} y="30" fontSize="12" fontWeight="700" fill={FIG.muted}>
          PAIN LOWER THAN PLACEBO (0–100)
        </text>
        <text x="520" y="30" fontSize="12" fontWeight="700" fill={FIG.muted}>
          HARMS
        </text>
        <line x1="20" y1="40" x2="660" y2="40" stroke={FIG.line} />

        {/* axis ticks */}
        {[0, 10, 20].map((t) => (
          <g key={t}>
            <line
              x1={barX + t * scale}
              y1={top - 8}
              x2={barX + t * scale}
              y2={top + rows.length * rowH - 10}
              stroke={FIG.soft}
              strokeDasharray="2 4"
            />
            <text
              x={barX + t * scale}
              y={top + rows.length * rowH + 6}
              textAnchor="middle"
              fontSize="10.5"
              fill={FIG.faint}
            >
              {t}
            </text>
          </g>
        ))}

        {rows.map((r, i) => {
          const y = top + i * rowH;
          const w = Math.max(r.value * scale, 0);
          const harmFill =
            r.harmTone === "more"
              ? FIG.cautionGround
              : r.harmTone === "data"
                ? FIG.nerveGround
                : FIG.ground;
          const harmStroke =
            r.harmTone === "more"
              ? FIG.cautionEdge
              : r.harmTone === "data"
                ? FIG.nerve
                : FIG.line;
          const harmText =
            r.harmTone === "more"
              ? FIG.cautionText
              : r.harmTone === "data"
                ? FIG.nerveDark
                : FIG.muted;
          return (
            <g key={r.label}>
              <text x="20" y={y + 6} fontSize="13" fontWeight="700" fill={FIG.ink}>
                {r.label}
              </text>
              <text x="20" y={y + 22} fontSize="11" fill={FIG.muted}>
                {r.sub}
              </text>

              {/* bar */}
              <rect
                x={barX}
                y={y - 6}
                width={barMax}
                height="16"
                rx="4"
                fill={FIG.paper}
                stroke={FIG.soft}
              />
              {w > 0 ? (
                <rect
                  x={barX}
                  y={y - 6}
                  width={w}
                  height="16"
                  rx="4"
                  fill={r.value < 10 ? FIG.signalBright : FIG.signal}
                  fillOpacity={r.value < 10 ? 0.75 : 1}
                />
              ) : (
                <line
                  x1={barX}
                  y1={y - 8}
                  x2={barX}
                  y2={y + 12}
                  stroke={FIG.signalDark}
                  strokeWidth="3"
                />
              )}
              <text x={barX} y={y + 24} fontSize="11" fill={FIG.signalText}>
                {r.note} · {r.certainty}
              </text>

              {/* harms pill */}
              <rect
                x="516"
                y={y - 9}
                width="150"
                height="24"
                rx="12"
                fill={harmFill}
                stroke={harmStroke}
              />
              <text
                x="591"
                y={y + 7}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={harmText}
              >
                {r.harm}
              </text>
            </g>
          );
        })}

        <text x="20" y="306" fontSize="10.5" fill={FIG.faint}>
          Sources: Mathieson &amp; Zadro et al., Drugs 2026 (overview); Jones et al., Lancet 2023 (OPAL). Differences in means versus placebo.
        </text>
      </svg>
    </Figure>
  );
}
