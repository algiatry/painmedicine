import assert from "node:assert/strict";
import sharp from "sharp";
import { test } from "node:test";
import { buildIllustrations } from "../scripts/illustrations";
import { regions } from "../src/lib/conditionRegions";
import { figureDownload, learningPath, figurePath, figureImage, figureSlugs, galleryTopics, filterFigures, guideAnchor, guideFromHash, fromRegion, collections, guidePath, matchesFigure } from "../src/lib/illustrations";
import { ALL_ARTICLES } from "../src/lib/articles";

const menus: Record<string, string[]> = {};
const figures = buildIllustrations(menus);

test("guide menus include titled HTML figures alongside SVGs in reading order", () => {
  assert.equal(menus["the-placebo-effect"][0], "Symptom relief in three groups at three weeks");
  assert.deepEqual(menus.migraine, figures.filter(item => item.slug === "migraine").map(item => item.title));
  for (const titles of Object.values(menus)) {
    assert.ok(titles.every(title => title.trim() && !title.includes("<")));
  }
});

test("illustrations retain source guide, caption, description and isolated SVG artwork", () => {
  assert.equal(figures.length, 101);
  assert.ok(figures.some(item => item.slug === "why-does-my-skin-hurt-to-touch" && item.title === "Allodynia and hyperalgesia"));
  assert.equal(new Set(figures.map(guidePath)).size, 70);
  for (const item of figures) {
    assert.ok(ALL_ARTICLES.some((a) => a.slug === item.slug && a.hub === item.hub && a.references.length));
    assert.equal(item.review, "Not yet medically reviewed", item.title);
    assert.ok(item.caption && item.description && item.review, item.title);
    const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
    assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    assert.doesNotMatch(svg, /<(script|foreignObject|image)\b/i);
    for (const source of item.sources) {
      assert.ok(source.href.startsWith(guidePath(item) + "#") || source.href.startsWith("https://"));
    }
  }
  assert.ok(figures.some((item) => item.slug === "migraine" && item.legend.includes("CGRP")));
});

test("priority illustrations cite specific sources from their own guide", () => {
  const expected: Record<string, string | null> = {
    "peripheral-to-central-pain-signaling-pathway": "5320816",
    "the-three-mechanism-based-types-of-pain": "26835783",
    "allodynia-and-hyperalgesia": "10805332",
    "shared-brain-circuitry-of-pain-and-emotion": "9252330",
    "the-fear-avoidance-loop": "18242858",
    "the-four-stages-of-a-first-pain-evaluation": "15042521",
    "five-signals-of-a-credentialed-pain-practice": null,
    "organ-by-organ-safety-map-for-common-pain-medications": "23726390",
    "three-dangerous-combination-patterns": "23299844",
  };
  for (const [slug, pmid] of Object.entries(expected)) {
    const item = figures.find(f => figurePath(f) === "/illustrations/" + slug);
    assert.ok(item, slug);
    const guide = ALL_ARTICLES.find(a => a.slug === item.slug && a.hub === item.hub);
    assert.ok(guide, slug);
    const urls = item.sources.map(s => s.href);
    assert.ok(urls.length >= 2, slug);
    assert.equal(new Set(urls).size, urls.length, slug);
    for (const { href, label } of item.sources) {
      assert.ok(guide.references.some(ref => ref.url === href), href);
      assert.match(href, /^https:\/\//);
      assert.ok(label.trim() && !item.caption.includes(label), label);
    }
    const records = item.sources.filter(s => s.href.startsWith("https://pubmed.ncbi.nlm.nih.gov/"));
    assert.deepEqual(records.map(s => s.href), pmid ? ["https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/"] : []);
    if (pmid) assert.ok(records[0].label.endsWith("PMID " + pmid), slug);
    else assert.deepEqual(urls, [
      "https://abms.org/board-certification/",
      "https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/",
    ]);
  }
});

function checkIllustrationSources(expected: Record<string, string[]>) {
  for (const [slug, identifiers] of Object.entries(expected)) {
    const item = figures.find(f => figurePath(f) === "/illustrations/" + slug);
    assert.ok(item, slug);
    const guide = ALL_ARTICLES.find(a => a.slug === item.slug && a.hub === item.hub);
    assert.ok(guide, slug);
    const urls = identifiers.map(id => /^\d+$/.test(id) ? "https://pubmed.ncbi.nlm.nih.gov/" + id + "/" : id);
    const sources = item.sources.filter(s => s.href !== guidePath(item) + "#refs-heading");
    assert.deepEqual(sources.map(s => s.href), urls, slug);
    for (const { href, label } of sources) {
      assert.ok(guide.references.some(ref => ref.url === href), href);
      assert.ok(label.trim() && !item.caption.includes(label), slug);
      const pmid = href.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/$/);
      if (pmid) assert.ok(label.endsWith("PMID " + pmid[1]), slug);
    }
  }
}

test("treatment illustrations retain their own study or guidance links in caption order", () => {
  const expected: Record<string, string[]> = {
    "honest-placebo-vs-usual-care-in-chronic-low-back-pain": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC5113234/"],
    "the-same-opioid-dose-under-three-expectations": ["21325618"],
    "symptom-intensity-on-no-tablet-placebo-and-statin": ["34531021"],
    "cyp2d6-and-codeine-the-metabolizer-spectrum": ["https://www.ncbi.nlm.nih.gov/books/NBK100662/", "https://files.cpicpgx.org/data/guideline/publication/opioids/2020/33387367.pdf"],
    "sedative-combinations-and-breathing": ["https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm"],
    "opioid-benefit-versus-placebo-by-acute-condition": ["41739420", "37392748"],
    "monitored-ketamine-infusion-versus-at-home-ketamine": ["29870458", "https://www.asahq.org/about-asa/newsroom/news-releases/2026/06/boom-in-ketamine-clinics-and-at-home-delivery-sparks-safety-concerns"],
    "full-agonist-opioid-versus-buprenorphine-effect-on-breathing-as-the-amount-rises": ["15833777", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=794aa355-66de-41b8-aedf-f2c40f6bc664"],
    "benefits-and-side-effects-of-non-inhaled-cannabinoids-for-chronic-pain": ["34497047"],
    "a-gradual-taper-compared-with-an-abrupt-stop": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC9639433/", "34342618"],
    "mint-versus-nice": ["28672319", "https://www.nice.org.uk/guidance/ng59"],
    "how-long-the-benefit-lasts": ["26302454", "24988555"],
    "vertebroplasty-versus-sham": ["19657122", "19657121"],
    "early-palliative-care-in-the-temel-trial": ["20818875"],
    "relief-over-time-injection-versus-exercise": ["41534300"],
  };
  checkIllustrationSources(expected);
});

test("condition and anatomy captions match their guide bibliographies", () => {
  checkIllustrationSources({
    "what-can-hurt-in-the-lower-back": ["https://www.who.int/news-room/fact-sheets/detail/low-back-pain", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4464797/"],
    "where-sciatica-starts-and-where-it-hurts": ["https://www.nhs.uk/conditions/sciatica/", "25806916"],
    "the-widespread-pain-pattern-of-fibromyalgia": ["27916278", "https://www.niams.nih.gov/health-topics/fibromyalgia"],
    "healthy-nerve-vs-damaged-nerve": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC5371025/", "https://www.iasp-pain.org/resources/terminology/"],
    "the-glove-and-stocking-pattern": ["https://www.ninds.nih.gov/health-information/disorders/peripheral-neuropathy", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5371025/"],
    "the-four-phases-of-a-migraine-attack": ["33211930", "https://medlineplus.gov/migraine.html"],
    "the-trigeminal-nerve-in-migraine": ["29229375"],
    "healthy-joint-osteoarthritis-and-inflammatory-arthritis": ["https://www.niams.nih.gov/health-topics/osteoarthritis", "27156434"],
    "mechanical-vs-inflammatory-pain-through-the-day": ["https://www.niams.nih.gov/health-topics/osteoarthritis", "27156434"],
    "the-stocking-glove-pattern-of-diabetic-neuropathy": ["https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/nerve-damage-diabetic-neuropathies/peripheral-neuropathy", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7096070/"],
    "posture-pattern-in-lumbar-spinal-stenosis": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC3260477/", "https://medlineplus.gov/spinalstenosis.html"],
    "three-clinical-patterns-of-neck-pain": ["28807894"],
    "the-four-sign-categories-of-crps": ["20493633", "https://www.ncbi.nlm.nih.gov/books/NBK430719/"],
    "from-shingles-to-postherpetic-neuralgia": ["https://www.cdc.gov/shingles/hcp/clinical-signs/index.html", "https://www.cdc.gov/shingles/hcp/clinical-overview/index.html", "https://www.nia.nih.gov/health/shingles/shingles"],
    "the-three-branches-of-the-trigeminal-nerve": ["https://www.ninds.nih.gov/health-information/disorders/trigeminal-neuralgia", "32813951"],
  });
});

test("pain science and mechanism illustrations cite the relevant studies in caption order", () => {
  checkIllustrationSources({
    "acute-versus-chronic-pain-over-time": ["https://europeanpainfederation.eu/icd-11-and-chronic-pain/", "33863861"],
    "the-0-to-10-pain-rating-scale": ["https://www.ncbi.nlm.nih.gov/books/NBK556098/"],
    "the-dol-scale-1947-a-retired-unit-of-pain": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC439460/", "https://wellcomecollection.org/stories/getting-the-measure-of-pain"],
    "same-pain-number-different-lives": ["https://www.ncbi.nlm.nih.gov/books/NBK556098/", "https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/"],
    "the-pain-and-sleep-cycle": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC4046588/"],
    "the-pain-system-rested-vs-sleep-deprived": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC6433768/", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6892491/"],
    "how-expectation-becomes-pain-relief": ["80579", "19833962", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6013051/"],
    "how-expecting-harm-becomes-more-pain": ["9211474", "17108175", "32023375"],
    "attention-as-a-dial-on-the-descending-pain-control-pathway": ["11923440", "11844731"],
    "the-same-input-felt-by-a-typical-and-a-sensitized-pain-system": ["https://www.iasp-pain.org/resources/terminology/", "20961685"],
    "where-neuromodulation-acts": ["34196698", "33818600", "37640452", "28030470", "30954936"],
    "retraining-the-brain-that-builds-pain": ["34586357", "https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN210014.pdf", "https://www.frontiersin.org/journals/pain-research/articles/10.3389/fpain.2025.1527783/full"],
    "two-levers-on-the-same-pain-system": ["28436583", "32794606"],
    "cbt-and-mindfulness": ["27002445"],
    "how-mirror-therapy-works": ["https://www.ncbi.nlm.nih.gov/books/NBK430719/", "35579382", "31570533"],
  });
});

test("mechanism captions retain uncertainty about outcomes and individual responses", () => {
  const checks = [
    ["CBT and mindfulness", /does not establish equivalence/],
    ["How mirror therapy works", /still studying/],
    ["Retraining the brain that builds pain", /no control group/],
    ["Where neuromodulation acts", /does not rank/],
  ] as const;
  for (const [title, limit] of checks) {
    const item = figures.find(f => f.title === title);
    assert.ok(item, title);
    assert.match(item.caption, limit);
    assert.equal(item.review, "Not yet medically reviewed");
  }
});

test("procedure and rehabilitation illustrations match their guide bibliographies", () => {
  checkIllustrationSources({
    "where-interventional-procedures-aim": ["https://www.ncbi.nlm.nih.gov/books/NBK470189/", "https://www.ncbi.nlm.nih.gov/books/NBK482387/", "https://www.ncbi.nlm.nih.gov/books/NBK555994/"],
    "how-long-relief-might-last": ["26302454", "https://my.clevelandclinic.org/health/treatments/17411-radiofrequency-ablation", "37640452"],
    "the-trial-first-pathway": ["37001888"],
    "where-the-evidence-is-strongest": ["33818600", "10965008", "28030470", "31870766", "42742508", "36255427", "36878313"],
    "the-boom-bust-cycle-versus-pacing": ["https://www.merseycare.nhs.uk/chronic-pain/pacing", "31120836"],
    "three-topical-pain-treatments": ["27103611", "25058164", "28085183", "21852280"],
    "where-topical-drugs-can-reach": ["31908149", "27103611"],
    "test-then-treat": ["https://www.nice.org.uk/guidance/ng59", "https://www.ncbi.nlm.nih.gov/books/NBK482387/"],
    "where-an-epidural-steroid-injection-is-aimed": ["https://www.ncbi.nlm.nih.gov/books/NBK470189/", "https://www.nice.org.uk/guidance/ng59", "26302454"],
    "two-jobs-sharing-one-name": ["34233900"],
    "three-evidence-snapshots": ["28192789", "34233900", "26501533"],
    "joint-injection-versus-epidural": ["26490760", "https://www.ncbi.nlm.nih.gov/books/NBK470189/"],
    "intrathecal-pump": ["https://www.hopkinsmedicine.org/health/expert-qa/intrathecal-pain-pump", "28042904"],
    "progressive-loading": ["34580864", "https://www.merseycare.nhs.uk/chronic-pain/pacing"],
    "boom-bust-versus-pacing": ["https://www.merseycare.nhs.uk/chronic-pain/pacing", "31120836"],
  });
});

test("procedure illustrations preserve shared decisions and uncertain outcomes", () => {
  for (const [title, text, label] of [
    ["The trial-first pathway", /cannot guarantee lasting relief/, "Discuss risks and goals"],
    ["Test, then treat", /cannot prove/, "suggest a joint source"],
  ] as const) {
    const item = figures.find(f => f.title === title);
    assert.ok(item, title);
    assert.match(item.caption, text);
    const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
    assert.ok(svg.includes(label), title);
    assert.equal(item.review, "Not yet medically reviewed");
  }
});

test("shingles timeline distinguishes rash healing from persistent pain", () => {
  const item = figures.find(f => f.title === "From shingles to postherpetic neuralgia");
  assert.ok(item);
  assert.match(item.caption, /two to four weeks/);
  assert.match(item.description, /more than 90 days after rash onset/);
  const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
  assert.match(svg, />2–4 weeks</);
});

test("collection steps resolve to distinct figures and search uses guide and figure text", () => {
  for (const { titles } of collections) {
    assert.equal(figures.filter((item) => titles.includes(item.title)).length, titles.length);
  }
  const leg = figures.find((item) => item.title === collections[0].titles[0])!;
  assert.ok(matchesFigure(leg, " LEG   sciatica "));
  assert.ok(!matchesFigure(leg, "migraine"));
});

test("each Atlas area includes the illustrated condition guides and their featured guide", () => {
  for (const region of regions) {
    const matches = figures.filter((item) => fromRegion(item, region));
    assert.deepEqual(new Set(matches.map(guidePath)), new Set(region.slugs.map((slug) => "/conditions/" + slug)));
    assert.ok(matches.some((item) => item.slug === region.featured));
  }
});

test("illustration shortcuts resolve only exact guide fragments", () => {
  for (const item of figures) {
    const match = guideFromHash(figures, "#" + guideAnchor(item.slug));
    assert.ok(match);
    assert.equal(guidePath(match), guidePath(item));
  }
  for (const unknown of ["", "#guide-", "#guide-pain", "#migraine", "#guide-migraine-extra"]) {
    assert.equal(guideFromHash(figures, unknown), undefined);
  }
});

test("library filters intersect and sorting leaves the original sequence intact", () => {
  const region = regions.find(area => area.slugs.includes("migraine"))!;
  const title = collections[1].titles[0];
  const filters = { region, query: "migraine", topic: "conditions", saved: [title], alphabetical: false };
  assert.deepEqual(filterFigures(figures, filters).map(f => f.title), [title]);
  assert.deepEqual(filterFigures(figures, { ...filters, topic: "treatments" }), []);
  assert.deepEqual(filterFigures(figures, { ...filters, saved: [] }), []);
  const original = [...figures];
  const sorted = filterFigures(figures, { query: "", topic: "", alphabetical: true });
  assert.deepEqual(sorted, [...original].sort((a,b) => a.title.localeCompare(b.title, "en")));
  assert.deepEqual(figures, original);
});

test("the migraine plate carries its labels and signaling inset into the standalone SVG", () => {
  const item = figures.find((entry) => entry.title === "The trigeminal nerve in migraine");
  assert.ok(item);
  const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
  for (const label of ["Temple", "Behind", "the eye", "Trigeminal", "nerve", "Pain site", "Branch", "CGRP binds to a receptor"]) {
    assert.ok(svg.includes(">" + label + "</text>"), label);
  }
  assert.match(item.description, /amber rings/i);
  assert.match(item.legend, /forehead, cheek and lower jaw/);
  assert.match(item.legend, /Calcitonin gene-related peptide/);
});

test("nerve plates retain their keys and text equivalents outside the guide", () => {
  for (const [title, label, explanation] of [
    ["The glove-and-stocking pattern", "Feet first", "lower legs"],
    ["The stocking-glove pattern of diabetic neuropathy", "Numbness", "blister"],
    ["Where sciatica starts and where it hurts", "Nerve root", "Amber dashes"],
    ["Posture pattern in lumbar spinal stenosis", "Leaning forward", "lumbar nerves"],
    ["Healthy nerve vs. damaged nerve", "Healthy nerve fiber", "Myelin"],
  ]) {
    const item = figures.find(entry => entry.title === title);
    assert.ok(item, title);
    const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
    assert.ok(svg.includes(">" + label + "</text>"), title);
    assert.ok(item.legend.includes(explanation), title);
    assert.ok(item.sources.some(source => source.href === guidePath(item) + "#refs-heading"), title);
  }
});

test("disc regression and complete disappearance remain distinct in the gallery", () => {
  const item = figures.find(entry => entry.title === "Spontaneous regression of herniated discs, by type");
  assert.ok(item);
  const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
  assert.deepEqual(Array.from(svg.matchAll(/>(\d+)%<\/text>/g), m => Number(m[1])),
    [0, 50, 100, 13, 41, 70, 15, 96, 43]);
  assert.equal(svg.match(/Not in abstract/g)?.length, 2);
  assert.match(item.description, /15% of extrusions and 43% of free fragments/);
  assert.ok(item.sources.some(source => source.href === "https://pubmed.ncbi.nlm.nih.gov/25009200/"));
});

test("standalone SVG labels fit the illustration frame", async () => {
  const overflow: string[] = [];
  let checked = 0;
  for (const item of figures) {
    const svg = Buffer.from(item.image.split(",")[1], "base64").toString();
    if (!/<text\b/.test(svg)) continue;
    const box = svg.match(/viewBox="([^"]+)"/);
    assert.ok(box, item.title);
    const [x, y, width, height] = box[1].trim().split(/[\s,]+/).map(Number);
    const margin = 80;
    const w = Math.ceil(width) + margin * 2;
    const h = Math.ceil(height) + margin * 2;
    // Keep transforms and font styles, but isolate text from intentional bleeds.
    const labels = svg.replace(/<svg\b[^>]*>/, (root) => root
      .replace(/\s(?:width|height|viewBox)="[^"]*"/g, "")
      .replace(/>$/, ` width="${w}" height="${h}" viewBox="${x-margin} ${y-margin} ${w} ${h}">`))
      .replace("</svg>", "<style>path,rect,circle,ellipse,polygon,polyline,line,use {display:none!important}</style></svg>");
    const alpha = await sharp(Buffer.from(labels)).ensureAlpha().extractChannel("alpha").raw().toBuffer();
    assert.ok(alpha.some(a => a > 64), item.title + " has no visible labels");
    checked++;
    if (alpha.some((a, i) => a > 64 && (i % w < margin || i % w >= margin + width ||
        Math.floor(i / w) < margin || Math.floor(i / w) >= margin + height))) {
      overflow.push(item.title);
    }
  }
  console.log(`SVG label bounds: ${checked} text-bearing figures of ${figures.length} checked`);
  assert.deepEqual(overflow, []);
});

test("anatomical overlays survive standalone rendering at card and viewer sizes", async () => {
  for (const title of [
    "The trigeminal nerve in migraine",
    "Where sciatica starts and where it hurts",
    "The stocking-glove pattern of diabetic neuropathy",
    "The glove-and-stocking pattern",
    "Tension-type headache and cluster headache compared",
    "Posture pattern in lumbar spinal stenosis",
    "Healthy nerve vs. damaged nerve",
  ]) {
    const figure = figures.find(item => item.title === title);
    assert.ok(figure, title);
    // Ignore annotation text so a colored label alone cannot satisfy the test.
    const svg = Buffer.from(figure.image.split(",")[1], "base64").toString()
      .replace(/<text\b[^>]*>[\s\S]*?<\/text>/g, "");
    for (const width of [320, 760]) {
      const pixels = await sharp(Buffer.from(svg), { density: 216 }).resize(width)
        .flatten({ background: "#ffffff" }).toColourspace("srgb").raw().toBuffer();
      let amber = 0, teal = 0, contours = 0;
      for (let i = 0; i < pixels.length; i += 3) {
        const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
        if (r > g + 35 && g > b + 30) amber++;
        if (g > r + 50 && b > r + 40) teal++;
        if (r < 170 && b > r + 15 && b < r + 50) contours++;
      }
      const context = title + " at " + width;
      if (title !== "Healthy nerve vs. damaged nerve") {
        assert.ok(contours > 50, "Missing contours in " + context);
      }
      assert.ok(amber > 10, "Missing symptom overlay in " + context);
      if (["migraine", "sciatica", "spinal-stenosis"].includes(figure.slug) || title === "Healthy nerve vs. damaged nerve") {
        assert.ok(teal > 20, "Missing nerve trace in " + context);
      }
    }
  }
});

test("the disc chart retains distinct outcome patterns in grayscale", async () => {
  const item = figures.find(entry => entry.title === "Spontaneous regression of herniated discs, by type");
  assert.ok(item);
  const svg = Buffer.from(item.image.split(",")[1], "base64");
  for (const width of [320, 760]) {
    const scale = width / 380;
    // Sample inside the two free-fragment bars, away from edges and text.
    const contrast = async (y: number) => {
      const pixels = await sharp(svg, { density: 216 }).resize(width)
        .extract({ left: Math.round(132 * scale), top: Math.round(y * scale),
          width: Math.round(70 * scale), height: Math.round(5 * scale) })
        .flatten({ background: "#fff" }).greyscale().raw().toBuffer();
      return Math.max(...pixels) - Math.min(...pixels);
    };
    assert.ok(await contrast(221) < 10, "Solid shrinkage bar at " + width);
    assert.ok(await contrast(240) > 35, "Hatched disappearance bar at " + width);
  }
});

test("gallery topic counts reflect the current subset and preserve sort order", () => {
  const pool = filterFigures(figures, { topic: "", query: "pain", alphabetical: true });
  assert.ok(pool.length && pool.length < figures.length);
  const { topics, results } = galleryTopics(pool, "conditions");
  assert.deepEqual(results, pool.filter(item => item.hub === "conditions"));
  assert.equal(topics[0].count, pool.length);
  assert.equal(topics.slice(1).reduce((sum, topic) => sum + topic.count, 0), pool.length);
  for (const { key, count } of topics) {
    const next = galleryTopics(pool, key);
    assert.equal(next.results.length, count);
    assert.deepEqual(next.topics, topics);
  }
  assert.ok(galleryTopics([], "").topics.every(topic => topic.count === 0));
});

test("every published illustration has one stable page and public image", () => {
  assert.deepEqual(Object.keys(figureSlugs).sort(), figures.map(item => item.title).sort());
  assert.equal(new Set(figures.map(figurePath)).size, figures.length);
  const files = figures.flatMap(item => [figureImage(item), figureDownload(item)]);
  assert.equal(new Set(files).size, figures.length * 2);
  assert.equal(figurePath({ title: "The trigeminal nerve in migraine" }),
    "/illustrations/the-trigeminal-nerve-in-migraine");
  for (const item of figures) {
    assert.match(figurePath(item), /^\/illustrations\/[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.equal(figureImage(item), figurePath(item) + ".png");
    assert.equal(figureDownload(item), figurePath(item) + "-print.png");
  }
  assert.throws(() => figurePath({ title: "Unknown figure" }));
});

test("each figure belongs to one ordered path with distinct links and no duplicate guide suggestions", () => {
  const titles = collections.flatMap(series => series.titles);
  assert.deepEqual(titles.sort(), figures.map(item => item.title).sort());
  assert.equal(new Set(collections.map(series => series.question)).size, collections.length);
  for (const item of figures) {
    const { steps, index, related } = learningPath(figures, item);
    assert.ok(steps.length >= 3 && steps.length <= 5);
    assert.equal(steps[index], item);
    assert.deepEqual(related, figures.filter(entry => entry.slug === item.slug && !steps.includes(entry)));
    for (const step of steps) {
      assert.deepEqual(learningPath(figures, step).steps, steps);
    }
  }
});

test("medication and decision figures match the evidence in each guide", () => {
  checkIllustrationSources({
    "the-precision-ladder-of-pain-treatments": ["27118808", "33008504", "33692134"],
    "the-multidisciplinary-pain-team": ["https://www.iasp-pain.org/resources/guidelines/pain-treatment-services/", "https://my.clevelandclinic.org/health/treatments/21514-pain-management"],
    "kratom-leaf-products-versus-concentrated-7-oh-products": ["https://www.fda.gov/news-events/public-health-focus/fda-and-kratom", "https://www.fda.gov/news-events/public-health-focus/hiding-plain-sight-7-oh-products"],
    "dependence-versus-opioid-use-disorder": ["https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm"],
    "pain-treatments-by-evidence-certainty-and-typical-benefit": ["28436583", "32794606", "29509867"],
    "serial-single-fixes-versus-stacked-modest-wins": ["25694111", "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm"],
    "how-cgrp-drugs-interrupt-a-migraine-attack": ["33008504", "29171821", "https://labeling.pfizer.com/ShowLabeling.aspx?id=19036"],
    "acute-preventive-and-dual-headache-drugs": ["40238974", "38466028", "20487038", "https://labeling.pfizer.com/ShowLabeling.aspx?id=19036"],
    "two-mechanisms-of-nerve-pain-medication": ["27118808", "29160850"],
    "where-these-drugs-help-and-where-they-do-not": ["28597471", "24385423", "28328324", "https://www.nice.org.uk/guidance/ng193"],
    "where-suzetrigine-acts": ["https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f0976da4-1d20-4517-945c-b60ed2f41c12", "37530822"],
    "acetaminophen-versus-nsaids": ["21054454", "https://www.ncbi.nlm.nih.gov/books/NBK547742/", "32797734"],
    "acupuncture-tens-manipulation": ["22965186", "30941745", "21328304"],
    "tension-type-headache-and-cluster-headache-compared": ["33767185", "29493566"],
    "the-treatment-ladder-for-knee-and-hip-osteoarthritis": ["31908163", "26490760", "26488691"],
  });
});

test("remaining illustration captions link to the specific sources in their guides", () => {
  checkIllustrationSources({
    "the-training-pathway-to-pain-medicine": ["https://www.acgme.org/globalassets/pfassets/programrequirements/2026-prs/530_painmedicine_2026.pdf", "https://abms.org/wp-content/uploads/2026/10/ABMS-Member-Board-Requirements-for-Initial-Certification-Subspecialty_20261028.pdf", "https://www.theaba.org/subspecialty-exam-type/pain-medicine-exam/"],
    "where-pain-medications-act": ["https://www.ncbi.nlm.nih.gov/books/NBK547742/", "https://www.fda.gov/news-events/press-announcements/fda-approves-novel-non-opioid-treatment-moderate-severe-acute-pain", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4493167/", "27118808", "29160850", "https://www.cdc.gov/mmwr/volumes/71/rr/rr7103a1.htm", "21054454"],
    "piriformis-and-the-sciatic-nerve-posterior-view": ["19998490", "27011826", "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html"],
    "the-four-features-of-piriformis-syndrome": ["20596735", "28836092"],
    "the-measurable-evidence-in-fibromyalgia": ["12115241", "7526868", "29454976"],
    "the-three-sources-of-cancer-pain": ["https://www.cancer.gov/about-cancer/treatment/side-effects/pain", "27458286"],
    "the-transition-from-acute-to-persistent-postsurgical-pain": ["30586070", "30983589"],
    "four-layers-of-endometriosis-associated-pain": ["https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/", "33326662"],
    "where-temporomandibular-pain-comes-from": ["https://www.nidcr.nih.gov/health-info/tmd", "24482784"],
    "the-click-and-the-pain-are-different-things": ["https://www.nidcr.nih.gov/health-info/tmd", "24482784", "27422858"],
    "why-pelvic-pain-rarely-has-a-single-source": ["34128995", "17920206"],
    "six-domains-of-chronic-pelvic-pain": ["19118880"],
    "where-the-injury-sits-in-central-post-stroke-pain": ["19679277", "22719000"],
    "when-central-post-stroke-pain-begins": ["32451951"],
    "where-shoulder-pain-can-come-from": ["42606850", "32206519"],
  });
});

test("every published illustration has distinct external citations in its own bibliography", () => {
  for (const item of figures) {
    const guide = ALL_ARTICLES.find(a => a.slug === item.slug && a.hub === item.hub);
    assert.ok(guide, item.title);
    const external = item.sources.filter(s => s.href.startsWith("https://"));
    assert.ok(external.length, item.title);
    assert.equal(new Set(external.map(s => s.href)).size, external.length, item.title);
    for (const { href, label } of external) {
      assert.ok(guide.references.some(ref => ref.url === href), item.title + " " + href);
      const pmid = href.match(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)\/$/);
      if (pmid) assert.ok(label.endsWith("PMID " + pmid[1]), item.title);
    }
  }
});
