import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ARTICLE_BODIES } from "../src/components/bodies";
import { ALL_ARTICLES } from "../src/lib/articles";
import { categories, collections, figureDownload, figureImage, type Illustration } from "../src/lib/illustrations";

// Self-contained SVG images isolate local SVG ids and keep the light figure
// palette even in dark mode. No requests identify a figure being viewed.
const styles = `
svg { color:#115e59; --surface:#fdfcfa }
.diagram-label { fill:#1c1e21 }
.diagram-detail { fill:#4b525a }
.diagram-rule { stroke:#b7c1bf }
.medical-mark,.medical-rule,.medical-medallion {
  stroke:currentColor; fill:none; stroke-width:1.75; stroke-linecap:round;
  stroke-linejoin:round; vector-effect:non-scaling-stroke
}
.medical-medallion { fill:var(--surface) }
.medical-label { fill:#1c1e21 }
.medical-detail { fill:#2d3136 }
[data-graphic-tone=nociceptive] { color:#744422 }
[data-graphic-tone=neuropathic] { color:#344d75 }
[data-graphic-tone=nociplastic] { color:#574168 }
[data-graphic-tone=study] { color:#414e60 }
[data-graphic-tone=interventional],[data-graphic-tone=review] { color:#155450 }
${readFileSync("src/app/figure-type.css", "utf8")}
`;

// Only parse our own Figure and JournalFigure markup. Keep React's escaped
// text as plain strings and never inject HTML into the library.
function text(markup: string) {
  return markup.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    .replaceAll("&#x27;", "'").replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
}

export function buildIllustrations(menus: Record<string, string[]> = {}): Illustration[] {
  const figures: Illustration[] = [];
  for (const article of ALL_ARTICLES) {
    const { slug, hub } = article;
    if (!(hub in categories)) throw new Error("Unknown figure category " + hub);
    const body = renderToStaticMarkup(createElement(ARTICLE_BODIES[slug], { article }));
    for (const [figure] of body.matchAll(/<figure\b[^>]*>[\s\S]*?<\/figure>/g)) {
      const svg = figure.match(/<svg\b[^>]*>[\s\S]*?<\/svg>/)?.[0];
      const caption = figure.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/)?.[1];
      const title = svg?.match(/<title\b[^>]*>([\s\S]*?)<\/title>/)?.[1];
      const description = svg?.match(/<desc\b[^>]*>([\s\S]*?)<\/desc>/)?.[1];
      // The in-guide menu also includes titled HTML figures outside the SVG library.
      const menuTitle = figure.match(/^<figure\b[^>]*data-figure-title="([^"]+)"/)?.[1]
        ?? figure.match(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<title\b[^>]*>([\s\S]*?)<\/title>/)?.[1];
      if (menuTitle) (menus[slug] ??= []).push(text(menuTitle));
      // Skip quotations, interactive widgets and figures made of HTML lists.
      if (!svg?.includes("<desc") || !svg.includes('role="img"')) continue;
      if (!caption || !title || !description) {
        throw new Error(`Check the illustration and text alternative in ${slug}`);
      }
      const links = /<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
      const path = `/${hub}/${slug}`;
      const plate = svg.includes("data-clinical-plate=") ? svg : svg.replace("<svg ", '<svg data-clinical-plate="" ');
      const image = plate.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
        .replace(">", `><style>${styles}</style>`);
      figures.push({
        title: text(title), description: text(description),
        caption: text(caption.replace(links, "")),
        legend: text(figure.match(/<dl\b[\s\S]*?<\/dl>/)?.[0] ?? ""),
        image: "data:image/svg+xml;base64," + Buffer.from(image).toString("base64"),
        guide: article.title, slug, hub: hub as Illustration["hub"],
        // Guide attestation does not sign off a separate illustration.
        review: "Not yet medically reviewed",
        sources: Array.from(caption.matchAll(links), ([, href, label]) => ({
          label: text(label), href: href.startsWith("#") ? path + href : href,
        })),
      });
    }
  }
  const titles = new Set(figures.map((item) => item.title));
  if (titles.size !== figures.length) throw new Error("Duplicate illustration title");
  for (const { titles: steps } of collections) {
    for (const title of steps) if (!titles.has(title)) throw new Error("Missing illustration " + title);
  }
  return figures;
}

async function generate() {
  const menus: Record<string, string[]> = {};
  const items = buildIllustrations(menus);
  const guides = [...new Set(items.map((item) => item.slug))];
  mkdirSync("src/generated", { recursive: true });
  writeFileSync("src/generated/figureMenus.json", JSON.stringify(menus));
  writeFileSync("src/generated/illustrations.json", JSON.stringify(items));
  writeFileSync("src/generated/illustratedGuides.json", JSON.stringify(guides));
  // Provide a public, crawlable image for each page and social card.
  // Process sequentially to keep peak memory bounded during prebuild.
  mkdirSync("public/illustrations", { recursive: true });
  for (const item of items) {
    const svg = Buffer.from(item.image.split(",")[1], "base64");
    await sharp(svg, { density: 288 }).resize(1440)
      .flatten({ background: "#f0f5fa" }).png().toFile("public" + figureImage(item));
    // Render from the vector artwork on white, independently of the preview.
    await sharp(svg, { density: 576 }).resize(2400)
      .flatten({ background: "#fff" }).withMetadata({ density: 300 }).png()
      .toFile("public" + figureDownload(item));
  }
  console.log(`Indexed ${items.length} figures from ${guides.length} guides`);
}

if (require.main === module) void generate();
