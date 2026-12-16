import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildIllustrations } from "../illustrations";
import { topics } from "./topics";

const checks = [
  [
    "low-back-pain",
    "What can hurt in the lower back",
    "Verify vertebral geometry, disc spaces, facet and sacroiliac joints, muscle and nerve root placement. Check all five leader lines.",
  ],
  [
    "migraine",
    "The trigeminal nerve in migraine",
    "Check pain locations separately from nerve branches. Verify the course of each branch and the CGRP explanation.",
  ],
  [
    "how-pain-works",
    "Peripheral-to-central pain signaling pathway",
    "Check the skin endings, direction of transmission, spinal filtering symbol, brain processing and sequence during playback.",
  ],
] as const;

const read = (name: string) => readFileSync(join(__dirname, name), "utf8");
const image = (name: string) =>
  "data:image/webp;base64," +
  readFileSync(join(__dirname, name + ".webp")).toString("base64");

export function buildPilot(figures = buildIllustrations()) {
  const source = checks.map(([slug, title]) => {
    const figure = figures.find((f) => f.slug === slug && f.title === title);
    if (!figure) throw new Error("Missing source diagram for " + slug);
    const { hub, guide, description, caption, legend, image } = figure;
    return { hub, guide, slug, title, description, caption, legend, image };
  });
  const payload = JSON.stringify({
    topics,
    source,
    images: ["spine", "head", "skin", "brain"].map(image),
  }).replaceAll("<", "\\u003c");
  const mark = readFileSync(
    join(__dirname, "../../public/brand/mark.svg"),
  ).toString("base64");
  const html = read("viewer.html")
    .replaceAll("MARKICON", "data:image/svg+xml;base64," + mark)
    .replace("<!-- styles -->", () => `<style>${read("viewer.css")}</style>`)
    .replace(
      "<!-- logic -->",
      () =>
        `<script type="application/json" id="pilot">${payload}</script><script>${read("viewer.js")}</script>`,
    );
  const revision = createHash("sha256").update(html).digest("hex");
  const worksheets = checks.map(([slug, title, check], i) => {
    const { hub } = source[i];
    const guide = hub + "/" + slug;
    const filename = hub + "--" + slug + "-visual.md";
    const body = `# Visual review — ${title}

Pending clinician validation. Review the artwork, text and controls in [the offline pilot](./pilot.html#${slug}). Use the top navigation if the viewer opens on another figure.

Viewer SHA-256 \`${revision}\`

Use alongside the regular review packet for [${guide}](https://painmedicine.com/${guide}#refs-heading). This worksheet cannot confer guide review status.

${check}

${topics[i].items.map(([name], j) => `- [ ] ${j + 1}. ${name} — check target, label and explanation`).join("\n")}
- [ ] Compare with the original figure, article and primary references.
- [ ] Check the text alternative, zoom and mobile presentation for misleading details or omissions.

## Clinician feedback

Recommendation (revise / reject / acceptable for editorial consideration) ___________________

Corrections, marker numbers and supporting sources _______________________________________

Name, credentials, date and conflicts ___________________________________________________
`;
    return { filename, body };
  });
  return { html, revision, worksheets };
}

if (require.main === module) {
  const { html, revision, worksheets } = buildPilot();
  const dir = join("reports", "review", "illustrations", revision);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "pilot.html"), html);
  for (const { filename, body } of worksheets) {
    // Preserve any annotations already returned for this revision.
    try {
      writeFileSync(join(dir, filename), body, { flag: "wx" });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
  }
  console.log(dir);
}
