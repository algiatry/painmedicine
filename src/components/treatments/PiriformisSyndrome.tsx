import { figureSources } from "@/lib/figureSources";
import Link from "next/link";
import { Figure, H2, KeyTakeaways, P } from "../science/Figure";
import { FIG } from "@/lib/fig";
import {
  PelvisPosterior,
  PELVIS_H,
  PELVIS_W,
} from "../anatomy/PelvisPosterior";

const link =
  "text-brand underline decoration-faint underline-offset-2 hover:decoration-brand";

/**
 * Figure 1 – the deep hip from behind: piriformis crossing the greater
 * sciatic notch with the sciatic nerve emerging beneath it. Bone and muscle
 * are projected from BodyParts3D meshes; the nerve is schematic.
 */
function DeepHipFigure() {
  const scale = 0.62;
  return (
    <Figure
      sources={figureSources.deepHip}
      caption="Viewed from behind, the piriformis runs from the sacrum to the upper thigh bone. The amber line shows a common path of the sciatic nerve beneath the muscle. Anatomy varies. Bone and muscle outlines adapted from BodyParts3D, © The Database Center for Life Science, CC BY 4.0."
    >
      <svg
        role="img"
        aria-labelledby="deephip-title deephip-desc"
        viewBox={`0 0 ${PELVIS_W * scale + 60} ${PELVIS_H * scale + 40}`}
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="deephip-title">
          Piriformis and the sciatic nerve, posterior view
        </title>
        <desc id="deephip-desc">
          A posterior view of the pelvis and upper thigh bones. The
          piriformis muscle crosses from the sacrum to the greater
          trochanter on each side; the gluteus medius is ghosted above it.
          On the right side, an amber line marks the schematic course of the
          sciatic nerve, emerging beneath the piriformis and descending the
          back of the thigh. An amber ring marks the tender point at the
          greater sciatic notch.
        </desc>
        <g transform={`translate(30 20) scale(${scale})`}>
          <PelvisPosterior
            piriformis="both"
            nerve="right"
            marks={[{ at: "sciaticNotchR", size: "md" }]}
          />
        </g>
        {/* labels, in figure space */}
        <g fontSize="13" fontWeight="700">
          <text x="440" y="212" fill={FIG.nerveDark}>
            piriformis
          </text>
          <text x="66" y="212" fill={FIG.nerveDark}>
            piriformis
          </text>
          <text x="560" y="486" fill={FIG.signalDark}>
            sciatic nerve
          </text>
          <text x="330" y="105" textAnchor="middle" fill={FIG.textMid} fontWeight="400">
            sacrum
          </text>
          <text x="112" y="318" textAnchor="middle" fill={FIG.textMid} fontWeight="400" fontSize="12">
            gluteus medius
          </text>
          <text x="112" y="334" textAnchor="middle" fill={FIG.textMid} fontWeight="400" fontSize="11">
            (dashed, overlying)
          </text>
        </g>
        <path d="M478 218 Q470 250 466 266" fill="none" stroke={FIG.nerveDark} strokeWidth="1.5" />
        <path d="M556 480 Q540 474 528 458" fill="none" stroke={FIG.signalDark} strokeWidth="1.5" />
      </svg>
    </Figure>
  );
}

/**
 * Figure 2 – the quartet: the four clinical features that the systematic
 * reviews keep finding, laid out as what the clinician is looking for.
 */
function QuartetFigure() {
  const cards: { title: string; body: [string, string]; x: number; y: number }[] = [
    { title: "Buttock pain", body: ["deep, in the cheek –", "not centered on the spine"], x: 24, y: 40 },
    { title: "Worse with sitting", body: ["the chair, the car,", "the long flight"], x: 352, y: 40 },
    { title: "Tender at the notch", body: ["pressing over the greater", "sciatic notch reproduces it"], x: 24, y: 160 },
    { title: "Provoked by tensioning", body: ["positions that stretch or", "contract piriformis fire it"], x: 352, y: 160 },
  ];
  return (
    <Figure
      sources={figureSources.piriformisSigns}
      caption="Two reviews found these features in reports of piriformis syndrome. They can guide an examination, but the studies did not establish how accurately the four findings distinguish this condition from other causes of buttock pain."
    >
      <svg
        role="img"
        aria-labelledby="quartet-title quartet-desc"
        viewBox="0 0 680 290"
        className="mx-auto block h-auto w-full max-w-2xl"
      >
        <title id="quartet-title">The four features of piriformis syndrome</title>
        <desc id="quartet-desc">
          Four cards arranged in a two-by-two grid: buttock pain, worse with
          sitting, tenderness at the greater sciatic notch, and pain provoked
          by tensioning the piriformis. These features can also occur in other conditions.
        </desc>
        {cards.map((c) => (
          <g key={c.title}>
            <rect x={c.x} y={c.y} width="304" height="96" rx="14" fill={FIG.nerveGround} stroke={FIG.nerveDark} strokeWidth="2" />
            <circle cx={c.x + 30} cy={c.y + 48} r="11" fill="none" stroke={FIG.signal} strokeWidth="2" strokeOpacity="0.8" />
            <circle cx={c.x + 30} cy={c.y + 48} r="3.2" fill={FIG.signal} />
            <text x={c.x + 56} y={c.y + 38} fontSize="14.5" fontWeight="700" fill={FIG.ink}>
              {c.title}
            </text>
            <text x={c.x + 56} y={c.y + 58} fontSize="11.5" fill={FIG.textMid}>
              {c.body[0]}
            </text>
            <text x={c.x + 56} y={c.y + 74} fontSize="11.5" fill={FIG.textMid}>
              {c.body[1]}
            </text>
          </g>
        ))}
        <text x="340" y="278" textAnchor="middle" fontSize="12" fill={FIG.textMid}>
          These findings can guide an examination but cannot confirm the diagnosis.
        </text>
      </svg>
    </Figure>
  );
}

export default function PiriformisSyndrome() {
  return (
    <div>
      <P>
        The piriformis is a small muscle deep in the buttock. The sciatic nerve, the
        main nerve of the leg, usually runs just below it. In piriformis syndrome, the
        muscle presses on or irritates the nerve. This causes pain in the buttock and
        sometimes down the leg. Most{" "}
        <Link href="/conditions/sciatica" className={link}>sciatica</Link> starts in the
        lower back instead.
      </P>

      <KeyTakeaways
        items={[
          <>The usual signs are <strong>buttock pain that gets worse when you sit</strong>, a tender spot, and pain when the muscle is stretched or tightened.</>,
          <><strong>No single test can prove it.</strong> Your clinician should check your back, hip and pelvis too.</>,
          <><strong>Physical therapy</strong> is usually tried first. We do not know which exercises work best.</>,
          <><strong>New loss of bladder or bowel control</strong> is an emergency. It is not caused by the piriformis.</>,
        ]}
      />

      <H2 id="where-it-lives">Where is the piriformis?</H2>
      <DeepHipFigure />
      <P>
        It runs from the base of your spine to the top of your thigh bone. It helps turn
        your leg outward. The sciatic nerve leaves the pelvis through the same opening.
        If the muscle is tight, swollen or injured, it may press on the nerve. A fall or
        long hours of sitting may set it off.
      </P>

      <P>
        In about 1 in 6 people, the nerve takes a different path, such as through the
        muscle. This is probably not the cause. A review of more than 6,000 bodies found
        it just as often as in people who had surgery for piriformis syndrome.
      </P>

      <H2 id="recognizing">How is it diagnosed?</H2>
      <QuartetFigure />
      <P>
        Your clinician looks for a pattern. Two reviews of reported cases found these
        signs most often:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>pain in the buttock</li>
        <li>pain that gets worse when you sit</li>
        <li>a sore spot when the clinician presses deep in the buttock</li>
        <li>pain when the muscle is stretched or tightened</li>
      </ul>

      <P>
        One common test bends your hip, then brings your knee across your body and turns
        your leg inward.
      </P>

      <P>
        None of these signs proves that you have it. Studies have not shown how accurate
        they are. Doctors also do not agree on how common it is.
      </P>

      <P>
        Other problems can feel the same. Your clinician should check your lower back,
        hip joint, the joint at the base of your spine, and the tendon at the top of
        your hamstring. A scan may help rule these out. You may also hear the term{" "}
        <strong>deep gluteal syndrome</strong>. It covers any cause of a trapped sciatic
        nerve in the buttock.
      </P>

      <H2 id="what-pt-does">What can physical therapy do?</H2>
      <P>
        <Link href="/treatments/physical-and-behavioral-therapies" className={link}>Physical therapy</Link>{" "}
        is usually the first step. A plan may include:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>stretches for the piriformis and the muscles around it</li>
        <li>exercises to make your hips and buttocks stronger</li>
        <li>gentle movements for the sciatic nerve</li>
        <li>changes to how you sit, such as more breaks or taking your wallet out of your back pocket</li>
      </ul>

      <P>
        These steps make sense, but they have not been well tested for this condition. A
        2023 review found 13 studies with 508 people. Most tested injections or surgery,
        not exercise. The review could not say that one treatment was better than
        another. It advised starting with physical therapy, as for other back pain and
        sciatica.
      </P>

      <P>
        The largest study followed people over 10 years. They got an injection along
        with physical therapy. About 8 in 10 of those with a positive nerve test
        improved by at least half. But everyone was treated, so we cannot tell how many
        would have improved anyway. We also cannot tell how much the exercise helped on
        its own.
      </P>

      <P>
        Start at a level that does not cause a flare, then build up slowly. Learn about{" "}
        <Link href="/treatments/physical-and-behavioral-therapies#pacing" className={link}>pacing</Link>.
      </P>

      <H2 id="beyond-pt">What if physical therapy is not enough?</H2>
      <P>
        Your clinician may suggest an{" "}
        <Link href="/treatments/interventional-procedures" className={link}>injection</Link>{" "}
        into the muscle. It may contain a numbing medicine, a steroid or botulinum
        toxin. Ultrasound is often used to guide the needle. Botulinum toxin is not
        FDA-approved for this use. In the 2023 review, only three trials of any
        treatment showed a drop in pain big enough to matter to patients.
      </P>

      <P>
        Surgery to release the muscle or nerve is rare. In the largest study, about 1 in
        15 people had it. Many people in these studies improved, but there was no fair
        comparison with other care. It may be an option if pain has lasted a long time
        and nothing else has helped.
      </P>

      <P>
        Some people try medicines for{" "}
        <Link href="/conditions/neuropathic-pain" className={link}>nerve pain</Link>.
        They have not been well studied for piriformis syndrome.
      </P>

      <H2 id="specialist">When should I see a doctor?</H2>
      <P>
        <strong>Go to an emergency department</strong> for:
      </P>

      <ul className="my-5 list-disc space-y-3 pl-6 text-body">
        <li>new loss of bladder or bowel control, or trouble passing urine</li>
        <li>new numbness in your groin or inner thighs</li>
        <li>leg weakness that is getting worse</li>
      </ul>

      <P>
        These can mean pressure on nerves in the spine.
      </P>

      <P>
        Make an appointment if the pain has lasted more than six to eight weeks, if you
        cannot sit through the day, or if you have any numbness or weakness in your leg.
        A pain doctor or a rehabilitation doctor can look for the cause and plan what to
        do next.
      </P>
    </div>
  );
}
