/**
 * Signature emblems — one small figure per article, distilled from that
 * article's main diagram. Drawn in the site figure legend: teal = nervous
 * system / structure, amber = the pain signal, slate = neutral anatomy.
 *
 * Stored as raw inner-SVG markup (48×48 viewBox) so one definition serves
 * three surfaces: inline thumbnails (ArticleEmblem), index lists, and the
 * per-article share cards (data-URI via emblemSvg / emblemDataUri).
 */

export const EMBLEM_VIEWBOX = "0 0 48 48";

const T = "#0f766e"; // teal — structure
const A = "#f59e0b"; // amber — the signal
const S = "#94a3b8"; // slate — neutral

const g = (inner: string, strokeWidth = 2.6) =>
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${strokeWidth}">${inner}</g>`;

export const EMBLEMS: Record<string, string> = {
  // ——— Understanding pain ———

  // Signal → spinal gate → brain.
  "how-pain-works": g(
    `<path stroke="${A}" d="M4 41l6.5-8 4 5 6-10"/>` +
      `<path stroke="${T}" d="M25.5 17.5v6.5M25.5 30.5v6.5"/>` +
      `<path stroke="${S}" d="M28 25c4-2.5 6.5-5 8.5-8" stroke-dasharray="1 4.5" stroke-width="2.2"/>` +
      `<circle stroke="${T}" cx="38" cy="11.5" r="7"/>` +
      `<circle cx="38" cy="11.5" r="2.2" fill="${A}" stroke-width="0"/>`,
  ),

  "why-does-my-body-ache-all-over": g(
    `<circle stroke="${T}" cx="24" cy="8" r="5"/><path stroke="${T}" d="M8 27l9-10h14l9 10m-23-10 2 13-5 14m17-27-2 13 5 14"/><path stroke="${S}" d="M6 10l4 3m32-3-4 3M4 36l5-1m35 1-5-1"/>`,
  ),
  "burning-tingling-pins-and-needles": g(
    `<path stroke="${T}" d="M4 31h8l5-14 6 23 6-18 4 9h11"/><path stroke="${S}" d="M23 4v7M10 8l4 5m22-5-4 5"/>`,
  ),
  "nerve-pain-vs-muscle-pain-vs-joint-pain": g(
    `<path stroke="${S}" d="M10 40V15L4 8m6 7 6-7M10 29l6-6"/><path stroke="${T}" d="M24 5v6q-8 12 0 26v6m0-32q8 12 0 26"/><path stroke="${A}" d="M37 5v10c-6 8 11 8 5 0V5m-5 38V33c-6-8 11-8 5 0v10"/>`,
  ),
  // Three signatures: sharp spike, jagged burst, rolling wave.
  "types-of-pain": g(
    `<path stroke="${A}" d="M6 11h11l3.5-6 3.5 6h18"/>` +
      `<path stroke="${T}" d="M6 25h8l2.5-5 2.5 9 2.5-8 2.5 7 2.5-5H42"/>` +
      `<path stroke="${S}" d="M6 39c4-5 8-5 12 0s8 5 12 0 8-5 12 0"/>`,
  ),

  "why-does-pain-come-and-go": g(
    `<path stroke="${T}" d="M3 35h42"/><path stroke="${S}" d="M3 28h6l4-17 5 17h10l5-12 4 12h8"/>`,
  ),

  "pain-despite-normal-tests": g(
    `<path stroke="${T}" d="M28 41H7V5h27v13M13 13h15M13 20h9M13 27h5"/><circle stroke="${S}" cx="32" cy="30" r="9"/><path stroke="${S}" d="M39 37l6 6"/>`,
  ),

  // One sharp spike that resolves vs. a wave that keeps going past the mark.
  "acute-vs-chronic-pain": g(
    `<path stroke="${A}" d="M5 32h5l4-19 4 19"/>` +
      `<path stroke="${S}" d="M25 10v28" stroke-dasharray="1.5 5" stroke-width="2"/>` +
      `<path stroke="${T}" d="M18 32c3-4 5-4 8 0s5 4 8 0 5-4 9 0"/>`,
  ),

  "why-does-pain-move-around-my-body": g(
    `<circle stroke="${T}" cx="10" cy="12" r="5"/><circle stroke="${S}" cx="38" cy="36" r="5"/><path stroke="${T}" d="M15 12h18a6 6 0 0 1 0 12H15a6 6 0 0 0 0 12h12m-5-5 5 5-5 5"/>`,
  ),

  // A 0–10 gauge with the marker sitting at seven.
  "measuring-pain": g(
    `<path stroke="${S}" d="M6 30h36" stroke-width="3.4"/>` +
      `<path stroke="${T}" d="M6 30h25" stroke-width="3.4"/>` +
      `<path stroke="${S}" d="M6 21.5v4M15 21.5v4M24 21.5v4M33 21.5v4M42 21.5v4" stroke-width="2"/>` +
      `<circle cx="31" cy="30" r="4.5" fill="#ffffff" stroke="${A}"/>`,
  ),

  "why-does-my-skin-hurt-to-touch": g(
    `<path stroke="${T}" d="M4 33h12q8 8 16 0h12M4 40h12q8 6 16 0h12"/><path stroke="${S}" d="M19 5v18a5 5 0 0 0 10 0V5M10 19l4 4m20 0 4-4"/>`,
  ),
  "pain-on-one-side-of-the-body": g(
    `<circle stroke="${T}" cx="24" cy="8" r="5"/><path stroke="${T}" d="M24 16h-6l-7 16m7-16 1 14-2 14"/><path stroke="${S}" d="M24 16h6l7 16m-7-16-1 14 2 14M24 21v20" />`,
  ),
  // The cycle running both ways around the night.
  "pain-and-sleep": g(
    `<path stroke="${T}" d="M29.5 13a11.5 11.5 0 1 0 5.5 18.5A13.5 13.5 0 0 1 29.5 13z"/>` +
      `<path stroke="${A}" d="M28.5 4.5A20 20 0 0 1 43.5 24"/>` +
      `<path stroke="${A}" d="M41.3 20.6l2.2 3.4 2.2-3.4" fill="none"/>` +
      `<path stroke="${S}" d="M19.5 43.5A20 20 0 0 1 4.5 24"/>` +
      `<path stroke="${S}" d="M6.7 27.4L4.5 24l-2.2 3.4" fill="none"/>`,
  ),

  "why-do-i-wake-up-in-pain": g(
    `<path stroke="${T}" d="M3 32h42M9 39h30"/><path stroke="${S}" d="M12 32a12 12 0 0 1 24 0M24 6v7M6 14l5 5m31-5-5 5M4 25l3 1m37-1-3 1"/>`,
  ),

  // Two circles; the lived experience is the overlap.
  "pain-and-emotion": g(
    `<circle stroke="${T}" cx="18.5" cy="24" r="10.5"/>` +
      `<circle stroke="${S}" cx="29.5" cy="24" r="10.5"/>` +
      `<circle cx="24" cy="24" r="2.6" fill="${A}" stroke-width="0"/>`,
  ),

  // An empty capsule that still radiates.
  "the-placebo-effect": g(
    `<rect stroke="${T}" x="19" y="10" width="10" height="28" rx="5" stroke-dasharray="4 3.5" transform="rotate(45 24 24)"/>` +
      `<path stroke="${A}" d="M24 4.5v4M38 8l-2.7 2.7M43.5 24h-4M10 8l2.7 2.7M4.5 24h4" stroke-width="2.2"/>`,
  ),

  // The same empty capsule; the rays point inward — expectation of harm.
  "the-nocebo-effect": g(
    `<rect stroke="${T}" x="19" y="10" width="10" height="28" rx="5" stroke-dasharray="4 3.5" transform="rotate(45 24 24)"/>` +
      `<path stroke="${A}" d="M24 8.5v-4M35.3 12.7L38 10M39.5 24h4M12.7 12.7L10 10M8.5 24h-4M35.3 35.3L38 38M12.7 35.3L10 38M24 39.5v4" stroke-width="2.2"/>`,
  ),

  // ——— Conditions (wave 3) ———

  // Cervical stack with the signal at the top.
  "neck-pain": g(
    `<path stroke="${S}" d="M18 12h12M18 20h12M18 28h12M18 36h12"/>` +
      `<path stroke="${T}" d="M24 6v36"/>` +
      `<circle cx="24" cy="12" r="3" fill="${A}" stroke-width="0"/>`,
  ),

  // A canal that narrows around the nerve.
  "spinal-stenosis": g(
    `<path stroke="${S}" d="M12 6c0 12 6 14 6 18s-6 6-6 18M36 6c0 12-6 14-6 18s6 6 6 18"/>` +
      `<path stroke="${T}" d="M24 6v36"/>` +
      `<circle cx="24" cy="24" r="3" fill="${A}" stroke-width="0"/>`,
  ),

  // A foot with the signal at the toes.
  "diabetic-neuropathy": g(
    `<path stroke="${S}" d="M18 6v20c0 6-6 8-8 12h26c0-6-6-8-6-14V6"/>` +
      `<path stroke="${A}" d="M10 42h28" stroke-width="3"/>` +
      `<circle cx="14" cy="36" r="2.4" fill="${A}" stroke-width="0"/>`,
  ),

  // Three nerve branches fanning from one point, a spark on the middle one.
  "trigeminal-neuralgia": g(
    `<path stroke="${T}" d="M38 26C28 18 18 12 8 10M38 26H8M38 26C28 32 18 38 10 40"/>` +
      `<circle stroke="${T}" cx="38" cy="26" r="3.2"/>` +
      `<circle cx="12" cy="26" r="3.4" fill="${A}" stroke-width="0"/>`,
  ),

  // A head circle with a band across it and a point at the eye.
  "tension-and-cluster-headache": g(
    `<circle stroke="${S}" cx="24" cy="24" r="16"/>` +
      `<path stroke="${T}" d="M9 19c10-5 20-5 30 0"/>` +
      `<circle cx="16" cy="28" r="3.4" fill="${A}" stroke-width="0"/>`,
  ),

  // A bent knee joint with the signal at the joint line.
  "knee-and-hip-osteoarthritis": g(
    `<path stroke="${S}" d="M16 4v16M30 4v16M14 28l-4 16M28 28l6 16"/>` +
      `<path stroke="${T}" d="M13 20h20M11 28h20"/>` +
      `<circle cx="22" cy="24" r="2.8" fill="${A}" stroke-width="0"/>`,
  ),

  // A torso with a one-sided band.
  "shingles-pain": g(
    `<path stroke="${S}" d="M12 8c8-4 16-4 24 0l-2 34H14z"/>` +
      `<path stroke="${T}" d="M24 8v34" stroke-dasharray="1 5"/>` +
      `<path stroke="${A}" d="M24 24h11" stroke-width="5"/>`,
  ),

  // Lesions scattered beyond the uterus outline.
  endometriosis: g(
    `<path stroke="${S}" d="M16 16c-6 4-6 14 0 18s10 6 8 10M32 16c6 4 6 14 0 18s-10 6-8 10"/>` +
      `<circle cx="10" cy="12" r="2.6" fill="${A}" stroke-width="0"/>` +
      `<circle cx="38" cy="12" r="2.6" fill="${A}" stroke-width="0"/>` +
      `<circle cx="24" cy="8" r="2.6" fill="${A}" stroke-width="0"/>` +
      `<circle cx="40" cy="30" r="2.6" fill="${A}" stroke-width="0"/>`,
  ),

  // A healed incision line with the signal still present beside it.
  "persistent-postsurgical-pain": g(
    `<path stroke="${S}" d="M12 36L36 12"/>` +
      `<path stroke="${S}" d="M16 26l4 4M22 20l4 4M28 14l4 4" stroke-width="2"/>` +
      `<circle cx="34" cy="34" r="3" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="34" cy="34" r="8" stroke-width="2"/>`,
  ),

  // A jaw hinge with the signal at the joint.
  "tmj-disorders": g(
    `<path stroke="${S}" d="M10 14c0-6 8-8 14-8s14 2 14 8"/>` +
      `<path stroke="${T}" d="M14 18c0 10 4 16 10 22c6-6 10-12 10-22"/>` +
      `<circle cx="36" cy="16" r="3" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="36" cy="16" r="8" stroke-width="2"/>`,
  ),

  // A pelvic bowl with overlapping rings inside it.
  "chronic-pelvic-pain": g(
    `<path stroke="${S}" d="M8 14c4 18 10 26 16 28c6-2 12-10 16-28"/>` +
      `<circle stroke="${T}" cx="19" cy="22" r="6"/>` +
      `<circle stroke="${T}" cx="29" cy="22" r="6"/>` +
      `<circle cx="24" cy="24" r="2.6" fill="${A}" stroke-width="0"/>`,
  ),

  // A brain relay with the break inside it and the signal below.
  "central-post-stroke-pain": g(
    `<path stroke="${T}" d="M12 20c0-8 6-12 12-12s12 4 12 12c0 6-4 8-4 12H16c0-4-4-6-4-12z"/>` +
      `<path stroke="${A}" d="M20 18l8 8M28 18l-8 8" stroke-width="2.2"/>` +
      `<path stroke="${A}" d="M24 34v8" stroke-width="2.2"/>`,
  ),

  // ——— The future ———

  "regenerative-medicine": g(
    `<circle stroke="${S}" cx="24" cy="24" r="19"/><circle stroke="${T}" cx="17" cy="19" r="5"/><circle stroke="${A}" cx="31" cy="27" r="7"/>`,
  ),
  psychedelics: g(
    `<path stroke="${S}" d="M5 24Q24 2 43 24Q24 46 5 24Z"/><circle stroke="${T}" cx="24" cy="24" r="7"/><path stroke="${A}" d="M24 4v4m0 32v4"/>`,
  ),
  longevity: g(
    `<circle stroke="${S}" cx="24" cy="24" r="19"/><path stroke="${T}" d="M24 12v12l9 6"/><circle fill="${A}" cx="24" cy="24" r="3"/>`,
  ),
  "glp-1": g(
    `<path stroke="${S}" d="M6 6v36h36"/><path stroke="${T}" d="M12 12l10 10 8 2 11 12"/><path stroke="${A}" d="M12 12l10 4 9 2 10 6"/>`,
  ),
  microbiome: g(
    `<circle stroke="${S}" cx="24" cy="24" r="20"/><path stroke="${T}" d="M14 21q-4-6 2-8t7 5-9 3Zm13 9q0-8 6-6t2 9-8-3Z"/><circle stroke="${A}" cx="18" cy="32" r="3"/><circle stroke="${A}" cx="31" cy="15" r="2"/>`,
  ),
  neuroinflammation: g(
    `<path stroke="${S}" d="M24 24 11 14 5 15m6-1-1-7m14 17 12-12 6 1m-6-1 1-7M24 24l1 13-6 6m6-6 7 4"/><circle fill="${T}" stroke="${S}" cx="24" cy="24" r="6"/><circle stroke="${A}" cx="39" cy="27" r="3"/>`,
  ),
  mitochondria: g(
    `<ellipse stroke="${S}" cx="24" cy="24" rx="21" ry="13"/><path stroke="${T}" d="M8 24q4-15 7-2t6 0 6 0 6 0 6 0"/><path stroke="${A}" d="M15 32h4m5 0h4m5-1h2"/>`,
  ),
  epigenetics: g(
    `<path stroke="${S}" d="M12 4c0 16 24 24 24 40M36 4c0 16-24 24-24 40"/><path stroke="${T}" d="M14 10h20M18 17h12M18 31h12M14 38h20"/><circle fill="${A}" cx="35" cy="10" r="4"/>`,
  ),
  peptides: g(
    `<path stroke="${S}" d="M10 29l9-9m10 8 9-9"/><circle stroke="${T}" cx="8" cy="32" r="5"/><circle stroke="${A}" cx="21" cy="17" r="5"/><path stroke="${S}" d="M24 21l4 6"/><circle stroke="${T}" cx="31" cy="31" r="5"/><circle stroke="${A}" cx="40" cy="15" r="5"/>`,
  ),
  // Stages narrowing toward the one that gets through.
  "growth-hormone": g(
    `<path stroke="${S}" d="M6 6v36h36"/><path stroke="${T}" d="M12 12l24 13"/><path stroke="${A}" d="M12 18l24 12"/>`,
  ),
  "reading-clinical-trials": g(
    `<path stroke="${S}" d="M7 6v36h36"/><path stroke="${T}" d="M14 14h25M14 22h18"/><path stroke="${A}" d="M14 30h11"/>`,
    3.5,
  ),
  "vx-993": g(
    `<path stroke="${T}" d="M5 14h12v20H5m38-20H31v20h12"/><path stroke="${A}" d="M24 6v15m-4-4 4 4 4-4M18 27h12"/>`,
  ),
  cebranopadol: g(
    `<path stroke="${T}" d="M4 26v5a8 8 0 0 0 16 0v-5m8 0v5a8 8 0 0 0 16 0v-5"/><path stroke="${A}" d="M12 28V16h24v12M24 16V7"/>`,
  ),
  pipeline: g(
    `<path stroke="${T}" d="M8 11l9 13-9 13"/>` +
      `<path stroke="${T}" d="M20 15l6.5 9-6.5 9" stroke-opacity="0.72"/>` +
      `<path stroke="${T}" d="M31 18.5l4 5.5-4 5.5" stroke-opacity="0.45"/>` +
      `<circle cx="41.5" cy="24" r="3.2" fill="${A}" stroke-width="0"/>`,
  ),

  // A device speaking to the nerve in pulses.
  neuromodulation: g(
    `<path stroke="${T}" d="M15 5c-3.5 13-3.5 25 0 38"/>` +
      `<rect stroke="${T}" x="31" y="17" width="9" height="14" rx="2.5"/>` +
      `<path stroke="${A}" d="M28 20.5a6 6 0 0 0 0 7" stroke-width="2.2"/>` +
      `<path stroke="${A}" d="M23.5 17a11 11 0 0 0 0 14" stroke-width="2.2"/>`,
  ),

  // An antibody reaching for its targets.
  "biologics-and-gene-therapy": g(
    `<path stroke="${T}" d="M24 43V26M24 26L14.5 13M24 26l9.5-13"/>` +
      `<path stroke="${T}" d="M11 15.5l7-5M37 15.5l-7-5" stroke-width="2.2"/>` +
      `<circle cx="11" cy="7.5" r="2.4" fill="${A}" stroke-width="0"/>` +
      `<circle cx="37" cy="7.5" r="2.4" fill="${A}" stroke-width="0"/>`,
  ),

  // Three settings, tuned to one person.
  "precision-pain-medicine": g(
    `<path stroke="${S}" d="M13 9v30M24 9v30M35 9v30" stroke-width="2.2"/>` +
      `<circle cx="13" cy="29" r="3.6" fill="#ffffff" stroke="${T}"/>` +
      `<circle cx="24" cy="15.5" r="3.6" fill="#ffffff" stroke="${A}"/>` +
      `<circle cx="35" cy="23" r="3.6" fill="#ffffff" stroke="${T}"/>`,
  ),

  // The network inside the person.
  "mind-and-brain": g(
    `<circle stroke="${T}" cx="24" cy="18" r="11"/>` +
      `<path stroke="${S}" d="M9 43a15.5 15.5 0 0 1 30 0"/>` +
      `<path stroke="${S}" d="M20 20.5l4.5-7 4 5.5" stroke-width="1.8"/>` +
      `<circle cx="20" cy="20.5" r="2" fill="${A}" stroke-width="0"/>` +
      `<circle cx="24.5" cy="13.5" r="2" fill="${A}" stroke-width="0"/>` +
      `<circle cx="28.5" cy="19" r="2" fill="${A}" stroke-width="0"/>`,
  ),

  // ——— The specialty ———

  "when-to-see-a-pain-specialist": g(
    `<path stroke="${T}" d="M5 35V10h31v8M5 18h31M13 5v9M28 5v9M5 35h12"/><circle stroke="${S}" cx="32" cy="32" r="11"/><path stroke="${S}" d="M32 26v6l5 3"/>`,
  ),

  "what-kind-of-doctor-should-i-see-for-pain": g(
    `<path stroke="${T}" d="M24 4v40M6 44h36"/><path stroke="${S}" d="M7 9h29l6 6-6 6H7ZM41 26H12l-6 6 6 6h29Z"/>`,
  ),

  "what-does-a-pain-management-doctor-do": g(
    `<path stroke="${T}" d="M8 6H5v12a10 10 0 0 0 20 0V6h-3M15 28v3a10 10 0 0 0 20 0v-7"/><circle stroke="${S}" cx="35" cy="19" r="5"/>`,
  ),

  // The board and the tassel.
  "how-pain-physicians-train": g(
    `<path stroke="${T}" d="M24 8L42 16 24 24 6 16z"/>` +
      `<path stroke="${T}" d="M14.5 20.5v7c0 3 19 3 19 0v-7"/>` +
      `<path stroke="${A}" d="M42 16v9" stroke-width="2.2"/>` +
      `<circle cx="42" cy="27.5" r="1.9" fill="${A}" stroke-width="0"/>`,
  ),

  // One patient's care, held by several hands.
  "the-pain-team": g(
    `<circle stroke="${T}" cx="24" cy="15" r="5.5"/>` +
      `<path stroke="${T}" d="M14.5 36a9.5 9.5 0 0 1 19 0"/>` +
      `<circle stroke="${S}" cx="8.5" cy="20" r="4"/>` +
      `<path stroke="${S}" d="M1.5 38a7 7 0 0 1 11.5-5.3"/>` +
      `<circle stroke="${S}" cx="39.5" cy="20" r="4"/>` +
      `<path stroke="${S}" d="M46.5 38a7 7 0 0 0-11.5-5.3"/>`,
  ),

  // The intake, with everything on the list covered.
  "your-first-visit": g(
    `<rect stroke="${T}" x="11" y="8" width="26" height="34" rx="3.5"/>` +
      `<path stroke="${T}" d="M19 8v-2.5h10V8"/>` +
      `<path stroke="${S}" d="M17 19h9M17 25h14" stroke-width="2.2"/>` +
      `<path stroke="${A}" d="M17 33l3.5 3.5 6.5-7.5"/>`,
  ),

  // Two roads; one is signposted and verified.
  "pain-clinics-vs-pain-medicine": g(
    `<path stroke="${T}" d="M8 41c6-4 8.5-9 10.5-15S24 14 32 11.5"/>` +
      `<path stroke="${T}" d="M27.5 10.5l6-1-1 6"/>` +
      `<path stroke="${S}" d="M18.5 26c5 2.5 11 4 19 4.5" stroke-dasharray="4 4" stroke-width="2.2"/>` +
      `<circle cx="24" cy="17.5" r="2.2" fill="${A}" stroke-width="0"/>`,
  ),

  // ——— Pain treatments today ———

  // The leaf, its midrib splitting to a receptor dot — plant meets pathway.
  kratom: g(
    `<path stroke="${T}" d="M24 5C13.5 9 10.5 19 24 27.5 37.5 19 34.5 9 24 5z"/>` +
      `<path stroke="${T}" d="M24 7v18.5" stroke-width="2"/>` +
      `<path stroke="${S}" d="M24 27.5v6c0 4 -4 5.5 -8 6.5M24 33.5c0 4 4 5.5 8 6.5" stroke-width="2.2"/>` +
      `<circle cx="13" cy="42" r="2.4" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="35" cy="41" r="3.6" stroke-width="2.2"/>`,
  ),

  // The evidence map in miniature — axes, the field of options, one match.
  "comparing-your-options": g(
    `<path stroke="${S}" d="M8 6v34h34" stroke-width="2.2"/>` +
      `<circle cx="20" cy="32" r="3" fill="${T}" stroke-width="0"/>` +
      `<circle cx="30" cy="22" r="3" fill="${T}" stroke-width="0"/>` +
      `<circle cx="38" cy="30" r="3" fill="${T}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="34" cy="12" r="5.5" stroke-width="2.2"/>`,
  ),

  // The pacing staircase rising past the flattening signal wave.
  "physical-and-behavioral-therapies": g(
    `<path stroke="${T}" d="M5 40h10v-8h10v-8h10v-8h8"/>` +
      `<path stroke="${A}" d="M5 13c3-5 6-5 9 0s6 5 9 0" stroke-width="2.2"/>` +
      `<circle cx="43" cy="10" r="2.4" fill="${A}" stroke-width="0"/>`,
  ),

  // The deep hip: a pear-shaped muscle lying over the amber nerve beneath it.
  "piriformis-syndrome": g(
    `<path stroke="${A}" d="M14 8c4 8 6 14 8 22s3 10 6 12" stroke-width="2.2"/>` +
      `<path stroke="${T}" fill="#ccfbf1" d="M6 24c6-6 14-9 24-8 6 1 12 4 13 8-3 4-10 6-17 6C16 30 9 29 6 24z"/>` +
      `<circle stroke="${A}" cx="24" cy="36" r="5" stroke-width="2.2"/>` +
      `<circle cx="24" cy="36" r="1.8" fill="${A}" stroke-width="0"/>`,
  ),

  // Crosshair on the target — precision delivered to an address.
  "interventional-procedures": g(
    `<circle stroke="${T}" cx="24" cy="24" r="14"/>` +
      `<path stroke="${T}" d="M24 4v8M24 36v8M4 24h8M36 24h8" stroke-width="2.2"/>` +
      `<circle cx="24" cy="24" r="2.4" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="24" cy="24" r="7" stroke-width="2.2"/>`,
  ),

  // Spinal column with a stimulation pulse running alongside it — leads at the cord.
  "spinal-cord-stimulation": g(
    `<path stroke="${T}" d="M17 7v34"/>` +
      `<path stroke="${T}" d="M12 13h10M12 20h10M12 27h10M12 34h10" stroke-width="2.2"/>` +
      `<path stroke="${A}" d="M28 33c3 0 3-6 6-6s3 6 6 6"/>` +
      `<circle cx="26" cy="20" r="2.2" fill="${A}" stroke-width="0"/>`,
  ),

  // Antibody Y capturing the amber CGRP peptide.
  "cgrp-and-headache-treatments": g(
    `<path stroke="${T}" d="M14 38 L24 18 L34 38" stroke-width="3"/>` +
      `<path stroke="${T}" d="M24 18 v-6" stroke-width="3"/>` +
      `<circle cx="36" cy="14" r="6" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="36" cy="14" r="10" stroke-width="2.2"/>`,
  ),

  // Descending brakes meeting an overexcited nerve.
  "antidepressants-and-anticonvulsants": g(
    `<path stroke="${T}" d="M24 6v16"/>` +
      `<path stroke="${T}" d="M16 18l8 8 8-8" stroke-width="2.2"/>` +
      `<path stroke="${S}" d="M8 36h32" stroke-width="2.2"/>` +
      `<circle cx="24" cy="36" r="4" fill="${A}" stroke-width="0"/>`,
  ),

  // A patch on the skin damping the signal underneath.
  "topicals-for-pain": g(
    `<rect stroke="${T}" x="10" y="14" width="28" height="20" rx="4"/>` +
      `<path stroke="${A}" d="M16 40c4-6 8-6 12 0s8 6 12 0" stroke-width="2.2"/>` +
      `<circle cx="24" cy="24" r="2.4" fill="${A}" stroke-width="0"/>`,
  ),

  // Needle to a facet joint, heat quieting the signal.
  "nerve-blocks-and-rfa": g(
    `<path stroke="${S}" d="M10 38 L24 10 L38 38" stroke-width="2.2"/>` +
      `<path stroke="${T}" d="M24 40 L24 18" stroke-width="2.6"/>` +
      `<circle cx="24" cy="14" r="3.2" fill="${A}" stroke-width="0"/>`,
  ),

  // Needle to the epidural sleeve around a nerve root.
  "epidural-steroid-injections": g(
    `<rect stroke="${T}" x="16" y="8" width="16" height="10" rx="2"/>` +
      `<rect stroke="${T}" x="16" y="22" width="16" height="10" rx="2"/>` +
      `<path stroke="${A}" d="M32 18 C 38 22, 40 28, 36 36" stroke-width="2.2"/>` +
      `<circle cx="36" cy="38" r="3" fill="${A}" stroke-width="0"/>`,
  ),

  // A muscle fiber with a sedating wave across it — the name vs the job.
  "muscle-relaxants-for-pain": g(
    `<path stroke="${T}" d="M6 24 C 14 10, 22 38, 30 24 S 46 10, 42 24" stroke-width="2.6"/>` +
      `<path stroke="${A}" d="M10 36 h28" stroke-width="2.2"/>` +
      `<circle cx="24" cy="24" r="2.4" fill="${A}" stroke-width="0"/>`,
  ),

  "joint-steroid-injections": g(
    `<ellipse stroke="${T}" cx="24" cy="22" rx="10" ry="14"/>` +
      `<path stroke="${A}" d="M24 8 v28" stroke-width="2.2"/>` +
      `<circle cx="24" cy="22" r="2.2" fill="${A}" stroke-width="0"/>`,
  ),

  suzetrigine: g(
    `<path stroke="${T}" d="M6 24 h36" stroke-width="3"/>` +
      `<rect stroke="${S}" x="18" y="16" width="12" height="16" rx="2"/>` +
      `<circle cx="24" cy="24" r="2" fill="${A}" stroke-width="0"/>`,
  ),

  "vertebroplasty-and-kyphoplasty": g(
    `<rect stroke="${T}" x="14" y="8" width="20" height="12" rx="2"/>` +
      `<rect stroke="${T}" x="16" y="22" width="16" height="10" rx="2"/>` +
      `<path stroke="${A}" d="M24 32 v10" stroke-width="2.6"/>`,
  ),

  "intrathecal-pumps": g(
    `<circle stroke="${T}" cx="18" cy="24" r="10"/>` +
      `<path stroke="${T}" d="M28 24 H40" stroke-width="2.6"/>` +
      `<rect stroke="${S}" x="38" y="16" width="6" height="16" rx="2"/>`,
  ),

  "acetaminophen-and-nsaids": g(
    `<rect stroke="${T}" x="6" y="14" width="16" height="20" rx="4"/>` +
      `<circle stroke="${S}" cx="34" cy="24" r="10"/>` +
      `<path stroke="${A}" d="M8 40 h32" stroke-width="2.2"/>`,
  ),

  "movement-as-medicine": g(
    `<path stroke="${T}" d="M8 36 L18 20 L28 36 L38 12" stroke-width="2.6"/>` +
      `<circle cx="38" cy="12" r="3" fill="${A}" stroke-width="0"/>`,
  ),

  "pacing-for-pain": g(
    `<path stroke="${T}" d="M6 36 H16 V28 H24 V20 H32 V12 H42" stroke-width="2.4"/>` +
      `<path stroke="${A}" d="M6 40 h36" stroke-width="2"/>`,
  ),

  "cbt-and-mindfulness-for-pain": g(
    `<circle stroke="${T}" cx="18" cy="24" r="10"/>` +
      `<circle stroke="${S}" cx="30" cy="24" r="10"/>` +
      `<circle cx="24" cy="24" r="2.4" fill="${A}" stroke-width="0"/>`,
  ),

  "complementary-pain-treatments": g(
    `<path stroke="${T}" d="M10 30 L24 10 L38 30" stroke-width="2.2"/>` +
      `<circle stroke="${A}" cx="24" cy="34" r="6"/>`,
  ),

  "pain-management-without-opioids": g(
    `<path stroke="${T}" d="M24 42V25M5 8l19 17L43 8M24 25V5"/><path stroke="${S}" d="M5 18V8h10M18 11l6-6 6 6M33 8h10v10"/>`,
  ),

  // Capsule and tablet over the signal wave they quiet — many tools, one map.
  "medications-for-pain": g(
    `<rect stroke="${T}" x="6" y="10" width="22" height="11" rx="5.5" transform="rotate(-24 17 15.5)"/>` +
      `<path stroke="${T}" d="M12.5 20.4 L21.5 16.4" stroke-width="2.2"/>` +
      `<circle stroke="${S}" cx="35" cy="15" r="7.5"/>` +
      `<path stroke="${S}" d="M29.5 15h11" stroke-width="2"/>` +
      `<path stroke="${A}" d="M5 38c3.5-6 7-6 10.5 0s7 6 10.5 0 7-6 10.5 0" stroke-width="2.4"/>`,
  ),

  "pain-medicines-and-kidney-disease": g(
    `<path stroke="${T}" d="M17 8C5 5 2 26 9 31c5 4 12-2 8-8-4-5 9-10 0-15Zm14 0c12-3 15 18 8 23-5 4-12-2-8-8 4-5-9-10 0-15Z"/>` +
      `<path stroke="${S}" d="M17 21q5 1 5 10v9m9-19q-5 1-5 10v9"/>` +
      `<circle fill="${A}" stroke="none" cx="24" cy="15" r="2.5"/>`,
  ),

  "pain-medicines-and-liver-disease": g(
    `<path stroke="${T}" d="M5 22Q6 9 21 10l20 4c5 1-1 10-9 12-11 2-13 13-24 11Q4 36 5 22Z"/>` +
      `<path stroke="${S}" d="M24 11q-3 10 5 15"/>` +
      `<path stroke="${A}" d="M12 21h7m-3.5-3.5v7"/>`,
  ),

  // A torso with the four organs each medication class touches.
  "medication-organ-safety": g(
    `<circle stroke="${S}" cx="24" cy="9" r="4.5"/>` +
      `<path stroke="${S}" d="M24 13.5v21" stroke-width="2.2"/>` +
      `<circle cx="24" cy="20" r="2.2" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${T}" cx="18" cy="26" r="3.4" stroke-width="2.2"/>` +
      `<circle stroke="${T}" cx="30" cy="26" r="3.4" stroke-width="2.2"/>` +
      `<path stroke="${S}" d="M14 34.5h20" stroke-width="2.2"/>`,
  ),

  // A shield with a cross — stewardship and naloxone.
  "opioid-stewardship": g(
    `<path stroke="${T}" d="M24 5l14 5v10c0 10-6.5 17-14 21-7.5-4-14-11-14-21V10z"/>` +
      `<path stroke="${A}" d="M24 17v12M18 23h12" stroke-width="2.6"/>`,
  ),

  // ——— Pain conditions ———

  // A lumbar stack — three vertebrae over the sacrum, the signal at the low
  // segment where most back pain lives.
  "low-back-pain": g(
    `<rect stroke="${T}" x="16" y="4" width="16" height="8" rx="3"/>` +
      `<rect stroke="${T}" x="16" y="17" width="16" height="8" rx="3"/>` +
      `<rect stroke="${T}" x="16" y="30" width="16" height="8" rx="3"/>` +
      `<path stroke="${S}" d="M17 43h14" stroke-width="2.2"/>` +
      `<circle cx="37.5" cy="34" r="2.6" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="37.5" cy="34" r="6.5" stroke-width="2.2"/>`,
  ),

  // A nerve fiber losing its insulation left to right — solid, then dashed,
  // sparking at the damaged end.
  "neuropathic-pain": g(
    `<path stroke="${T}" d="M4 26h16"/>` +
      `<path stroke="${T}" d="M23 26h17" stroke-dasharray="4.5 4"/>` +
      `<g stroke="${A}" stroke-width="2.2">` +
      `<path d="M31 18l3-6M37 17l1-5M42 20l4-4"/>` +
      `<path d="M31 34l3 6M37 35l1 5M42 32l4 4"/>` +
      `</g>`,
  ),

  // A joint in cross-section — two bone ends, a narrowed gap, the signal
  // at the joint line.
  "arthritis-pain": g(
    `<path stroke="${T}" d="M14 4h20l-3 12c-2 5 -12 5 -14 0z"/>` +
      `<path stroke="${T}" d="M14 44h20l-3 -12c-2 -5 -12 -5 -14 0z"/>` +
      `<path stroke="${S}" d="M12 24h11" stroke-width="2.2"/>` +
      `<circle cx="38" cy="24" r="2.2" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="38" cy="24" r="5.8" stroke-width="2.2"/>`,
  ),

  // The mirror trick: a solid hand, the line of the glass, its dashed twin.
  crps: g(
    `<path stroke="${S}" d="M24 6v36" stroke-width="2.2" stroke-dasharray="5 4"/>` +
      `<path stroke="${T}" d="M8 40V22c0-8 4-12 8-12M12 24v-8M16 22v-9"/>` +
      `<path stroke="${T}" d="M40 40V22c0-8 -4-12 -8-12M36 24v-8M32 22v-9" stroke-dasharray="3 3.5"/>` +
      `<circle cx="8" cy="14" r="2.2" fill="${A}" stroke-width="0"/>`,
  ),

  // Shelter over the signal — care carried alongside, not after.
  "cancer-pain": g(
    `<path stroke="${T}" d="M6 22C8 12 15 6 24 6s16 6 18 16"/>` +
      `<path stroke="${T}" d="M24 6v5" stroke-width="2.2"/>` +
      `<circle cx="24" cy="30" r="2.4" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="24" cy="30" r="6.5" stroke-width="2.2"/>` +
      `<path stroke="${S}" d="M10 42c4-4 8-4 14 0s10 4 14 0" stroke-width="2.2"/>`,
  ),

  // Widespread: pain rings scattered both sides, above and below the line.
  fibromyalgia: g(
    `<path stroke="${S}" d="M6 24h36" stroke-dasharray="1.5 5" stroke-width="2"/>` +
      `<circle stroke="${A}" cx="13" cy="11" r="5" stroke-width="2.2"/>` +
      `<circle stroke="${A}" cx="33" cy="14" r="5" stroke-width="2.2"/>` +
      `<circle stroke="${A}" cx="17" cy="37" r="5" stroke-width="2.2"/>` +
      `<circle stroke="${A}" cx="37" cy="34" r="5" stroke-width="2.2"/>` +
      `<circle cx="25" cy="24" r="2.4" fill="${T}" stroke-width="0"/>`,
  ),

  // The aura's zigzag crescent beside the temple's pain rings.
  migraine: g(
    `<circle cx="16" cy="24" r="2.4" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="16" cy="24" r="6.5" stroke-width="2.2"/>` +
      `<path stroke="${T}" d="M33 6l-6 8 7 5-7 8 7 5-6 8"/>` +
      `<path stroke="${S}" d="M16 8C9 12 5 18 5 24s4 12 11 16" stroke-width="2.2"/>`,
  ),

  // The nerve's line down the leg — pinched at the top, radiating below.
  sciatica: g(
    `<circle cx="17" cy="9" r="2.4" fill="${A}" stroke-width="0"/>` +
      `<circle stroke="${A}" cx="17" cy="9" r="6" stroke-width="2.2"/>` +
      `<path stroke="${T}" d="M17 15c0 7 6 9 6 15s-4 8-4 13"/>` +
      `<path stroke="${S}" d="M28 20l4-4M31 29h5M28 38l4 4" stroke-width="2.2"/>`,
  ),

  // Three benefit bars shrinking to nothing – the evidence strip, condition
  // by condition – under one neutral ruled line.
  "opioids-for-acute-pain": g(
    `<path stroke="${S}" d="M8 7v34" stroke-width="2.2"/>` +
      `<path stroke="${A}" d="M8 14h30" stroke-width="4"/>` +
      `<path stroke="${A}" d="M8 24h14" stroke-width="4"/>` +
      `<path stroke="${T}" d="M8 34h2.5" stroke-width="4"/>` +
      `<path stroke="${S}" d="M8 41h34" stroke-width="2.2"/>`,
  ),

  // A staircase stepping down, with one flat pause.
  "tapering-opioids": g(
    `<path stroke="${T}" d="M6 10h8v7h8v7h10v7h6v7h6"/>` +
      `<path stroke="${A}" d="M6 10v28" stroke-dasharray="1 5"/>`,
  ),

  // A leaf beside a balance: small benefit, real harms.
  "cannabis-and-cannabinoids": g(
    `<path stroke="${T}" d="M14 34V12M14 22c-5-1-8-4-9-8M14 22c5-1 8-4 9-8M14 28c-4 0-7-2-9-5M14 28c4 0 7-2 9-5"/>` +
      `<path stroke="${S}" d="M28 20h16M36 20v18M30 38h12"/>` +
      `<circle cx="29" cy="26" r="2.6" fill="${A}" stroke-width="0"/>` +
      `<circle cx="43" cy="24" r="2" fill="${T}" stroke-width="0"/>`,
  ),

  // A small signal enters an amplifier and leaves as a large one.
  "central-sensitization": g(
    `<path stroke="${T}" d="M6 30h10"/>` +
      `<path stroke="${S}" d="M18 16l12 8-12 8z"/>` +
      `<path stroke="${A}" d="M32 24h3l2.5-12 3 22 2.5-10h1" stroke-width="2.8"/>`,
  ),

  // A dial turned low; the signal below it shrinks to a short bar.
  "attention-and-distraction": g(
    `<circle stroke="${T}" cx="24" cy="19" r="12"/>` +
      `<path stroke="${T}" d="M24 19l-6.5-7.5"/>` +
      `<path stroke="${S}" d="M8 41h32" stroke-width="3.4"/>` +
      `<path stroke="${A}" d="M8 41h11" stroke-width="3.4"/>`,
  ),

  // Ball in a shallow socket under a bony roof, the cuff wrapping the ball,
  // the signal in the narrow space beneath the roof.
  "shoulder-pain": g(
    `<path stroke="${S}" d="M8 16c8-7 20-8 32-3"/>` +
      `<path stroke="${S}" d="M14 22c-4 5-4 12 0 18"/>` +
      `<circle stroke="${T}" cx="28" cy="31" r="10"/>` +
      `<path stroke="${T}" d="M19 25c3-5 10-7 16-4"/>` +
      `<circle cx="24" cy="17" r="2.4" fill="${A}" stroke-width="0"/>`,
  ),

  // A vial forking into two settings: a monitored trace on the left, a flat
  // dashed line (no monitor) on the right, with the signal pulse at the vial.
  ketamine: g(
    `<path stroke="${T}" d="M19 5h10v4h-10zM17 9h14v16a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2z"/>` +
      `<path stroke="${S}" d="M20 29l-10 8M28 29l10 8" stroke-width="2.2"/>` +
      `<path stroke="${T}" d="M3 43h4l2-5 2 9 2-7 1.5 3H18" stroke-width="2.2"/>` +
      `<path stroke="${S}" d="M30 43h15" stroke-dasharray="1.5 4" stroke-width="2.2"/>` +
      `<circle cx="24" cy="21" r="2.6" fill="${A}" stroke-width="0"/>`,
  ),

  // Two dose–effect curves: the full agonist keeps climbing, buprenorphine
  // bends and levels off under its ceiling.
  "buprenorphine-for-pain": g(
    `<path stroke="${S}" d="M6 42V8M6 42h36" stroke-width="2"/>` +
      `<path stroke="${A}" d="M8 40c9-2 17-10 24-20s7-11 10-13"/>` +
      `<path stroke="${T}" d="M8 40c8-1 13-7 17-13s9-7 17-7"/>` +
      `<path stroke="${T}" d="M22 20h20" stroke-dasharray="1.5 4" stroke-width="2"/>`,
  ),
};

/** Full standalone SVG document for a slug (share cards, tooling). */
export function emblemSvg(slug: string, size = 48): string | null {
  const inner = EMBLEMS[slug];
  if (!inner) return null;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${EMBLEM_VIEWBOX}">${inner}</svg>`;
}

export function emblemDataUri(slug: string, size = 48): string | null {
  const svg = emblemSvg(slug, size);
  return svg ? `data:image/svg+xml,${encodeURIComponent(svg)}` : null;
}
