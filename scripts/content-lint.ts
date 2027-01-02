/**
 * content-lint — the mechanical half of the YMYL editorial gate.
 *
 * Enforces the hard rules in CONTENT-TEMPLATE.md against the typed content
 * modules (hubs.ts, articles via articles.ts). Run as part of `npm run lint`;
 * exits non-zero on any ERROR so non-compliant content cannot ship.
 *
 * Modes:
 *   default          — full compliance lint (errors fail, warnings report)
 *   --cadence-only   — print ONLY overdue re-review lines (for the monthly
 *                      cadence-keeper cron; silent + exit 0 when clean)
 *
 * This script is a safety net, not the whole gate: prose that lives in
 * src/components/science/*.tsx is scanned too, matched by article slug.
 */

import { researchTopics } from "../src/lib/researchTopics";
import * as fs from "node:fs";
import * as path from "node:path";
import { HUBS } from "../src/lib/hubs";
import { ALL_ARTICLES } from "../src/lib/articles";
import { GENERAL_URGENT_SIGNS, URGENT_SIGNS } from "../src/lib/urgentSigns";
import { findRegisteredStudy } from "../src/lib/researchTopics";
import { answerProblems, unverifiedFields } from "../src/lib/evidence";
import type { PageMeta } from "../src/lib/schema";
import { defaultReviewDue, getReviewer, isEditorialDate } from "../src/lib/reviewers";
import { ALIASES as SEARCH_ALIASES } from "../src/lib/search";
import { readGlossary } from "./glossary";
import { GRADE_WARN, proseSentences, readingGrade } from "./readingLevel";

const REPO = path.resolve(__dirname, "..");
const COMPONENT_DIRS = ["science", "future", "specialty", "conditions", "treatments"].map(
  (d) => path.join(REPO, "src", "components", d)
);

type Finding = { level: "ERROR" | "WARN"; page: string; msg: string };
const findings: Finding[] = [];
const err = (page: string, msg: string) =>
  findings.push({ level: "ERROR", page, msg });
const warn = (page: string, msg: string) =>
  findings.push({ level: "WARN", page, msg });

/* ---------------------------------------------------------------- helpers */

/** Collect every string value nested anywhere in an object. */
function allStrings(obj: unknown): string[] {
  if (typeof obj === "string") return [obj];
  if (Array.isArray(obj)) return obj.flatMap(allStrings);
  if (obj && typeof obj === "object")
    return Object.values(obj).flatMap(allStrings);
  return [];
}

/** Prose component source for an article slug, if one exists. */
function proseFor(slug: string): string {
  const key = slug.replace(/-/g, "");
  // A page can render across more than one component (e.g. the pipeline uses
  // both PipelineMatrix and PipelineTracker). Read every matching file, not
  // just the first, so inline content like the SAMHSA note is never missed.
  const parts: string[] = [];
  for (const dir of COMPONENT_DIRS) {
    if (!fs.existsSync(dir)) continue;
    const hits = fs
      .readdirSync(dir)
      .filter((f) =>
        f.toLowerCase().replace(/[^a-z0-9]/g, "").includes(key)
      );
    // Comments are not reader-facing; drop them so they are not scanned.
    for (const hit of hits)
      parts.push(
        fs
          .readFileSync(path.join(dir, hit), "utf8")
          .replace(/\/\*[\s\S]*?\*\//g, "")
          .replace(/^\s*\/\/.*$/gm, "")
      );
  }
  return parts.join("\n");
}

const wordCount = (s: string) => s.trim().split(/\s+/).length;

/* ------------------------------------------------------- banned language */

// Regulatory terms of art are allowed (they are quotes of FDA designations).
const ALLOWED_BREAKTHROUGH =
  /breakthrough (therapy|device)s? designation|fda breakthrough/i;

const BANNED: { re: RegExp; label: string }[] = [
  { re: /\bcures?\b|\bcurative\b/i, label: `"cure" claim` },
  { re: /\bbest treatment\b|\bbest (drug|medication|therapy|option)\b/i, label: `"best treatment" superlative` },
  { re: /\bguaranteed?\b.{0,20}\b(relief|results?|cure)\b/i, label: `"guaranteed relief" claim` },
  { re: /\bmiracle\b/i, label: `"miracle" claim` },
];

// Dosing guidance: instructions to the reader are banned; established
// regulator/label safety LIMITS (FDA maximums, label warnings, guideline
// thresholds) printed as harm-reduction LITERACY are allowed — see
// CONTENT-INTAKE.md §2 "Safety-threshold literacy". The lint therefore
// flags instructional phrasing ("take 400 mg", "three times a day",
// how-to-obtain) rather than the mere presence of a number+unit.
const DOSING: { re: RegExp; label: string }[] = [
  { re: /\btake\s+\d+(\.\d+)?\s?(mg|mcg|µg|milligrams?|micrograms?|tablets?|capsules?|pills?)\b/i, label: `"take N mg" instruction` },
  { re: /\byou (should|can|may)?\s?(take|use)\s+(up to\s+)?\d+(\.\d+)?\s?(mg|mcg|µg)\b/i, label: "directive dose instruction" },
  { re: /\b\btake\b.{0,25}\b\d+\s?(times?|x)\s?(a|per)\s?(day|daily|week)\b/i, label: "dosing schedule instruction" },
  { re: /\bhow to (get|obtain|buy|acquire)\b.{0,40}\b(opioid|oxycodone|fentanyl|hydrocodone|morphine|controlled)\b/i, label: "how-to-obtain framing for controlled substances" },
];

function scanText(page: string, text: string, origin: string) {
  for (const { re, label } of BANNED) {
    const m = text.match(re);
    if (!m) continue;
    // Affirmative-use check: negated forms ("there is no cure", "a cure is
    // not always possible") are honest language and allowed — only flag
    // affirmative claims.
    const idx = text.toLowerCase().indexOf(m[0].toLowerCase());
    const before = text.slice(Math.max(0, idx - 30), idx).toLowerCase();
    const after = text.slice(idx + m[0].length, idx + m[0].length + 45).toLowerCase();
    if (/\b(no|not|isn't|is not|without|cannot|can't|never|nor)\s+(a\s+|known\s+|the\s+)?$/.test(before)) continue;
    if (/^\s*(is|are|was|were|remains?)?\s*(not|n't|no longer possible|rarely possible)\b/.test(after) || /\bnot (always )?(possible|available|realistic)\b/.test(after)) continue;
    err(page, `banned phrasing (${label}) in ${origin}: “…${text.slice(Math.max(0, idx - 25), idx + m[0].length + 25).replace(/\s+/g, " ")}…”`);
  }
  if (!ALLOWED_BREAKTHROUGH.test(text) && /\bbreakthrough\b/i.test(text)) {
    const idx = text.toLowerCase().indexOf("breakthrough");
    const quoted = /["“”']/.test(text.slice(Math.max(0, idx - 2), idx + 14));
    if (!quoted)
      err(page, `banned phrasing ("breakthrough" outside quote/FDA designation) in ${origin}`);
  }
  for (const { re, label } of DOSING) {
    const m = text.match(re);
    if (m)
      err(page, `dosing/obtainment guidance (${label}) in ${origin}: “${m[0]}”`);
  }
}

/* ------------------------------------------------------ house-style tics */

const TIC_CAPS = { dashesPer1000: 8, honest: 5, actually: 1 } as const;

/* ------------------------------------------------------- review status */

function checkReviewModel(page: string, meta: PageMeta) {
  if (meta.status === "reviewed") {
    const r = meta.review;
    if (!r || !r.reviewer || !r.reviewedAt)
      err(page, `status "reviewed" without a review record (reviewer slug + reviewedAt) — the gate forbids this`);
    else {
      const profile = getReviewer(r.reviewer);
      if (!profile)
        err(page, `review.reviewer "${r.reviewer}" is not in REVIEWERS (src/lib/reviewers.ts) — a byline may only name a verified, registered reviewer`);
      else {
        for (const k of ["name", "credentials", "headline", "disclosures", "joinedAt"] as const)
          if (!profile[k]?.trim()) err(page, `reviewer profile "${r.reviewer}" is missing ${k}`);
        if (!profile.bio?.length) err(page, `reviewer profile "${r.reviewer}" has no bio`);
        if (!profile.boards?.length) err(page, `reviewer profile "${r.reviewer}" lists no board certification`);
        if (!profile.sameAs?.length) warn(page, `reviewer profile "${r.reviewer}" has no sameAs identity links — add NPI/ABMS/institutional URLs`);
      }
      if (!isEditorialDate(r.reviewedAt))
        err(page, `review.reviewedAt is not an ISO date: "${r.reviewedAt}"`);
      else if (new Date(r.reviewedAt) > new Date())
        err(page, `reviewedAt is in the future: ${r.reviewedAt}`);
      if (r.reviewDue !== undefined && !isEditorialDate(r.reviewDue))
        err(page, `review.reviewDue is not an ISO date: "${r.reviewDue}"`);
      const due = r.reviewDue;
      if (due && due < r.reviewedAt) err(page, `review.reviewDue (${due}) precedes reviewedAt (${r.reviewedAt})`);
      if (r.reviewedAt > meta.lastUpdated)
        warn(page, `reviewedAt (${r.reviewedAt}) is after lastUpdated (${meta.lastUpdated}) — bump lastUpdated on sign-off`);
    }
  } else if (meta.review) {
    err(page, `review record present but status is "${meta.status}" — a byline may only appear on reviewed pages`);
  }
  if (!isEditorialDate(meta.lastUpdated))
    err(page, `lastUpdated is not an ISO date: "${meta.lastUpdated}"`);
  else {
    const updated = new Date(meta.lastUpdated);
    const now = new Date();
    if (updated > now)
      err(page, `lastUpdated is in the future: ${meta.lastUpdated}`);
    else if ((now.getTime() - updated.getTime()) / (1000 * 60 * 60 * 24) > 365)
      warn(page, `lastUpdated (${meta.lastUpdated}) is over 12 months old — review for currency`);
  }
  // publishedAt is optional (set by the editor when a page goes live). When
  // present it must be a real past date and cannot fall after lastUpdated —
  // a page cannot be modified before it was published. No "missing" warning:
  // the field is intentionally absent until an editorial publish date exists.
  if (meta.publishedAt !== undefined) {
    if (!isEditorialDate(meta.publishedAt))
      err(page, `publishedAt is not an ISO date: "${meta.publishedAt}"`);
    else {
      if (new Date(meta.publishedAt) > new Date())
        err(page, `publishedAt is in the future: ${meta.publishedAt}`);
      if (isEditorialDate(meta.lastUpdated) && meta.publishedAt > meta.lastUpdated)
        err(page, `publishedAt (${meta.publishedAt}) is after lastUpdated (${meta.lastUpdated}) — a page cannot be updated before it was published`);
    }
  }
}

/* -------------------------------------------------------------- cadence */

const DAY = 24 * 60 * 60 * 1000;
function cadenceCheck(): string[] {
  const overdue: string[] = [];
  const now = Date.now();
  for (const a of ALL_ARTICLES) {
    const anchor = a.review?.reviewedAt ?? a.lastUpdated;
    const ageDays = Math.floor((now - new Date(anchor).getTime()) / DAY);
    const limit = a.hub === "future-of-pain-medicine" ? 92 : 366; // quarterly vs annual
    if (a.review && isEditorialDate(anchor)) {
      // Reviewed pages: the explicit (or policy-default) reviewDue date governs.
      const due = a.review.reviewDue ?? defaultReviewDue(a.hub, a.review.reviewedAt);
      if (new Date(due).getTime() < now)
        overdue.push(`OVERDUE re-review: /${a.hub}/${a.slug} — due ${due}, reviewed ${anchor} (${ageDays}d ago)`);
    } else if (ageDays > limit)
      overdue.push(
        `OVERDUE re-review: /${a.hub}/${a.slug} — last ${anchor} (${ageDays}d ago; policy: ${limit <= 92 ? "quarterly" : "annual"})`
      );
  }
  for (const h of HUBS) {
    if (h.review && isEditorialDate(h.review.reviewedAt)) {
      const due = h.review.reviewDue ?? defaultReviewDue(h.slug, h.review.reviewedAt);
      if (new Date(due).getTime() < now)
        overdue.push(`OVERDUE re-review: /${h.slug} (hub) — due ${due}, reviewed ${h.review.reviewedAt}`);
      continue;
    }
    const ageDays = Math.floor((now - new Date(h.lastUpdated).getTime()) / DAY);
    if (ageDays > 366)
      overdue.push(`OVERDUE re-review: /${h.slug} (hub) — last ${h.lastUpdated} (${ageDays}d ago; policy: annual)`);
  }
  return overdue;
}

/* ----------------------------------------------------------------- main */

const cadenceOnly = process.argv.includes("--cadence-only");

if (cadenceOnly) {
  const overdue = cadenceCheck();
  if (overdue.length) {
    console.log("painmedicine.com — published re-review cadence is being missed:\n");
    overdue.forEach((l) => console.log("  " + l));
    console.log("\nEditorial policy publishes these cadences; update the pages (and lastUpdated) to keep the promise true.");
  }
  process.exit(0); // reporting job, never a build failure
}

// -- hubs
const hubSlugs = new Set<string>();
for (const h of HUBS) {
  const page = `/${h.slug}`;
  if (hubSlugs.has(h.slug)) err(page, "duplicate hub slug");
  hubSlugs.add(h.slug);
  checkReviewModel(page, h);
  scanText(page, allStrings(h).join("\n"), "hubs.ts");
}

// -- articles
const seen = new Set<string>();
for (const a of ALL_ARTICLES) {
  const page = `/${a.hub}/${a.slug}`;
  if (seen.has(page)) err(page, "duplicate article (hub+slug)");
  seen.add(page);
  if (!hubSlugs.has(a.hub)) err(page, `article hub "${a.hub}" has no matching hub in hubs.ts`);
  checkReviewModel(page, a);

  // Required sections (CONTENT-TEMPLATE.md)
  if (!a.answer?.trim()) err(page, "missing plain-English answer (AEO first 60 words rule)");
  else if (wordCount(a.answer) > 110)
    warn(page, `answer is ${wordCount(a.answer)} words — template targets ~50–60; trim if possible`);
  if (a.description && /\s–\s/.test(a.description))
    err(page, "description contains a spaced en dash ( – ) — use a comma, colon, or full stop");
  if (a.description && /^Neither\s+.+\s+nor\s+.+:/i.test(a.description))
    err(page, "description uses 'Neither X nor Y:' colon-hook formula");
  if (!a.faqs || a.faqs.length < 3 || a.faqs.length > 6)
    err(page, `FAQ block must have 3–6 questions (has ${a.faqs?.length ?? 0})`);
  if (!a.references || a.references.length < 3)
    err(page, `needs ≥3 primary/authoritative references (has ${a.references?.length ?? 0})`);
  for (const r of a.references ?? [])
    if (!/^https:\/\//.test(r.url)) err(page, `reference URL not https: ${r.url}`);

  // Optional structured blocks (see src/lib/evidence.ts)
  for (const block of a.answerFirst ?? []) {
    const { length, missing } = answerProblems(block);
    if (length) err(page, 'Answer #' + block.id + ' must be 40–60 words, found ' + length);
    if (!block.requiredQualifiers?.some(text => text.trim())) err(page, 'Missing caveat for #' + block.id);
    if (missing.length) err(page, `answerFirst #${block.id} dropped a required qualifier: ${missing.join("; ")}`);
  }
  for (const row of a.studyTable?.rows ?? []) {
    if (!/^https:\/\/(?:clinicaltrials\.gov\/study\/NCT\d{8}|pubmed\.ncbi\.nlm\.nih\.gov\/[1-9]\d*\/)$/.test(row.source)
        || !a.references.some(ref => ref.url === row.source)) {
      err(page, row.topic + " must link to an exact registry or PubMed citation in the guide");
    }
  }
  for (const row of a.evidenceTable?.rows ?? []) {
    const fields = unverifiedFields(row);
    if (fields.length) warn(page, `TODO: verify evidence table, ${row.option}: ${fields.join(", ")}`);
    const source = row.tradeoffsSource;
    if (source && (!row.tradeoffs?.trim() || !source.label.trim() || !a.references.some(ref => ref.url === source.url)))
      err(page, row.option + " needs a tradeoff, source label and matching guide reference");
    const statusSource = row.status?.source.url;
    if (row.status && !a.references.some(ref => ref.url === statusSource))
      err(page, row.option + " status source is missing from the guide references");
    for (const id of row.status?.trials ?? []) {
      const record = findRegisteredStudy(id);
      if (!record || record.study.id !== id || row.option.split(" (")[0] !== record.study.name)
        err(page, row.option + " has an unknown or mismatched trial: " + id);
    }
  }

  const typedText = allStrings(a).join("\n");
  const prose = proseFor(a.slug);
  scanText(page, typedText, "typed record");
  if (prose) scanText(page, prose, "prose component");

  // Opioid rule: substantive opioid content must carry SAMHSA inline.
  // Counted over reader-facing content only — bibliography titles (e.g. a
  // citation of the CDC opioid guideline) are not content the rule targets.
  const combined = typedText + "\n" + prose;
  const contentText =
    allStrings({ ...a, references: [] }).join("\n") + "\n" + prose;
  const opioidMentions = (contentText.match(/\bopioids?\b/gi) ?? []).length;
  const hasSamhsa = /SAMHSA|1-800-662/i.test(combined);
  if (opioidMentions >= 3 && !hasSamhsa)
    err(page, `substantive opioid content (${opioidMentions} mentions) without inline SAMHSA helpline`);
  else if (opioidMentions > 0 && opioidMentions < 3 && !hasSamhsa)
    warn(page, `mentions opioids (${opioidMentions}×) without inline SAMHSA — verify context (site-wide footer helpline still renders)`);

  // Overdose rule: a page that discusses opioid overdose in substance must
  // tell the reader to call 911 in the guide itself, not only in the footer.
  // Related-link blurbs describe other pages, and naloxone alone can be a lab
  // tool (placebo research), so neither triggers the rule by itself.
  const ownText = allStrings({ ...a, references: [], related: [] }).join("\n") + "\n" + prose;
  const overdoseMentions = (ownText.match(/\b(overdoses?|naloxone)\b/gi) ?? []).length;
  if (opioidMentions >= 3 && overdoseMentions >= 3 && /\boverdoses?\b/i.test(ownText) && !/\b911\b/.test(ownText))
    err(page, `discusses opioid overdose (${overdoseMentions} mentions) without telling the reader to call 911`);

  // Reading level. The target is about 8th grade. Medical terms push the score
  // up, so this warns only on pages well past it, and never fails.
  const grade = readingGrade([a.answer, ...a.faqs.map((f) => f.answer), ...proseSentences(prose)]);
  if (grade > GRADE_WARN)
    warn(page, `reads at about grade ${grade.toFixed(1)} (warn above ${GRADE_WARN}): shorten sentences and use plainer words`);

  // House-style tics. Each is fine once; repeated on every page they read as
  // a formula. Counted over reader-facing content (bibliography excluded).
  // Caps sit just above the current worst page, so they hold the line
  // rather than demand a rewrite; lower them as pages are edited.
  const words = wordCount(contentText);
  const count = (re: RegExp) => (contentText.match(re) ?? []).length;
  const dashes = count(/\s–\s/g);
  const dashRate = (dashes * 1000) / words;
  if (dashRate > TIC_CAPS.dashesPer1000)
    err(page, `${dashes} spaced en dashes (${dashRate.toFixed(1)} per 1,000 words; cap ${TIC_CAPS.dashesPer1000}) — use a comma, colon, or full stop`);
  // "honestly-labeled" / "full honesty" are the open-label placebo literature's own terms.
  const honest = count(/\bhonest(ly)?\b(?!-)/gi);
  if (honest > TIC_CAPS.honest)
    err(page, `"honest/honestly" used ${honest}× (cap ${TIC_CAPS.honest}) — say the thing instead of vouching for it`);
  const actually = count(/\bactually\b/gi);
  if (actually > TIC_CAPS.actually)
    err(page, `"actually" used ${actually}× (cap ${TIC_CAPS.actually}) — it can almost always be deleted`);
}

// -- cross-links: the condition → treatment → science → future triangle
// (CONTENT-INTAKE.md §7). A condition guide must hand the reader on to at
// least one page in each of the other three hubs; a treatment page must link
// back to a condition it serves.
const TRIANGLE = ["treatments", "understanding-pain", "future-of-pain-medicine"];
// Substance profiles rather than treatments for a named condition.
const NO_CONDITION_LINK = new Set(["kratom", "buprenorphine-for-pain"]);
for (const a of ALL_ARTICLES) {
  const page = `/${a.hub}/${a.slug}`;
  const linksTo = (hub: string) => a.related.some((r) => r.href.startsWith(`/${hub}/`));
  if (a.related.some((r) => r.href === page)) err(page, "related links include the page itself");
  if (a.hub === "conditions")
    for (const hub of TRIANGLE)
      if (!linksTo(hub)) err(page, `related links have no page under /${hub} — every condition guide links into all three`);
  if (a.hub === "treatments" && !NO_CONDITION_LINK.has(a.slug) && !linksTo("conditions"))
    err(page, "related links have no page under /conditions — a treatment page links back to a condition it serves");
}

// -- urgent-care box: every condition guide has its own signs, backed by its
// own urgent-care section or a listed source.
scanText("src/lib/urgentSigns.ts", allStrings([GENERAL_URGENT_SIGNS, URGENT_SIGNS]).join("\n"), "urgent signs");
const conditionSlugs = new Set(ALL_ARTICLES.filter((a) => a.hub === "conditions").map((a) => a.slug));
for (const slug of conditionSlugs) {
  const page = `/conditions/${slug}`;
  const signs = URGENT_SIGNS[slug];
  if (!signs || !(signs.now || signs.soon)) err(page, "no urgent-care signs in src/lib/urgentSigns.ts");
  else if (!signs.section && !signs.sources?.length) err(page, "urgent-care signs need a section or a source");
  else if (signs.section && !proseFor(slug).includes(`id="${signs.section}"`))
    err(page, `urgent-care box links to #${signs.section}, which is not a heading in the guide`);
}
for (const slug of Object.keys(URGENT_SIGNS))
  if (!conditionSlugs.has(slug)) err("src/lib/urgentSigns.ts", `signs for ${slug}, which is not a condition guide`);

// -- internal links: every site-relative href in content and components must
// resolve to a page that exists, so a renamed slug cannot leave a dead link.
const STATIC_ROUTES = ["/", "/about", "/collaborate", "/briefing", "/resources", "/research-dossiers/neuromodulation", "/trial-registry", "/trial-registry/evidence-graph", "/trial-registry/change-ledger", "/trial-registry/publication-watch", "/research-briefings/neuromodulation-updates", "/research-briefings/neuromodulation-provenance", "/illustrations", "/pain-toolkit", "/pain-relief-by-situation", "/research-observatory", "/visit-checklist", "/headache-diary", "/pain-diary", "/find-help", "/glossary", "/medical-disclaimer", "/privacy", "/reviewers", "/search", "/terms", "/llms.txt"];
const routes = new Set<string>([
  ...STATIC_ROUTES,
  ...researchTopics.map(topic => topic.path),
  ...HUBS.map((h) => `/${h.slug}`),
  ...ALL_ARTICLES.map((a) => `/${a.hub}/${a.slug}`),
]);
function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(e.name) ? [full] : [];
  });
}
for (const { slug, definition, guide } of readGlossary()) {
  const page = `glossary/${slug}.md`;
  scanText(page, definition, "definition");
  if (guide && !routes.has(guide)) err(page, `guide ${guide} is not a page on the site`);
}
for (const key of Object.keys(SEARCH_ALIASES))
  if (!routes.has(key)) err("src/lib/search.ts", `search alias for ${key}, which is not a page on the site`);
for (const file of sourceFiles(path.join(REPO, "src"))) {
  const src = fs.readFileSync(file, "utf8");
  for (const m of src.matchAll(/\bhref(?:=|:\s*)["'](\/[^"'#?]*)/g)) {
    const target = m[1].length > 1 ? m[1].replace(/\/$/, "") : m[1];
    if (target.startsWith("/reviewers/") || target.startsWith("/brand/")) continue;
    // Downloads are served from public/, so a link to one is good if the file is there.
    if (!routes.has(target) && !fs.existsSync(path.join(REPO, "public", target)))
      err(path.relative(REPO, file), `internal link to ${target}, which is not a page on the site`);
  }
}

// -- cadence (as warnings in full mode)
for (const line of cadenceCheck()) warn("cadence", line);

/* --------------------------------------------------------------- report */

const errors = findings.filter((f) => f.level === "ERROR");
const warns = findings.filter((f) => f.level === "WARN");

for (const f of findings)
  console.log(`${f.level === "ERROR" ? "✖" : "⚠"} [${f.level}] ${f.page}: ${f.msg}`);

console.log(
  `\ncontent-lint: ${HUBS.length} hubs, ${ALL_ARTICLES.length} articles checked — ${errors.length} error(s), ${warns.length} warning(s).`
);
if (errors.length) {
  console.log("Fix errors before shipping — see CONTENT-TEMPLATE.md.");
  process.exit(1);
}
