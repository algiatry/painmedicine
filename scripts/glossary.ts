/**
 * glossary — turns glossary/*.md, the open glossary, into the data the site reads.
 *
 *   npm run glossary
 *
 * Each Markdown file is the source of truth for one term. This script writes
 * src/lib/glossaryTerms.json (imported by client components, which cannot read
 * files) and the index in glossary/README.md. Both are committed;
 * tests/glossaryFiles.test.ts fails when either is out of date.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "glossary");
const DATA = path.join(ROOT, "src", "lib", "glossaryTerms.json");
const README = path.join(DIR, "README.md");
const INDEX = /(<!-- index:start -->\n)[\s\S]*(<!-- index:end -->)/;

export type GlossaryFile = {
  slug: string;
  term: string;
  definition: string;
  guide?: string;
  sources: { title: string; url: string; label: string }[];
  history: { version: number; date: string; change: string }[];
};

export function parseGlossaryFile(slug: string, text: string): GlossaryFile {
  const fail = (why: string): never => {
    throw new Error(`glossary/${slug}.md: ${why}`);
  };
  const [, front, body] = text.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? fail("needs a --- header");
  const field = (name: string) => front.match(new RegExp(`^${name}: *(.+)$`, "m"))?.[1].trim();
  const term = field("term") ?? fail("header needs a term");

  const [intro, ...rest] = body.split(/^## /m);
  const section = (name: string) =>
    rest.find((part) => part.startsWith(`${name}\n`)) ?? fail(`needs a "## ${name}" section`);

  const [heading, definition, ...extra] = intro.trim().split(/\n{2,}/);
  if (heading !== `# ${term}`) fail(`heading must be "# ${term}"`);
  if (!definition) fail("needs a definition under the heading");
  // The site shows the definition alone, so anything else must be a > note.
  if (extra.some((part) => !part.startsWith(">"))) fail("keep the definition to one paragraph; put notes in a > quote");

  const sources = section("Sources")
    .split("\n")
    .filter((line) => /^\d+\. /.test(line))
    .map((line) => {
      const [, title, url, tail] = line.match(/^\d+\. \[(.+)\]\((https:\/\/\S+)\)\.? *(.*)$/) ?? fail(`cannot read source: ${line}`);
      return { title, url, label: `${title}. ${tail}` };
    });
  if (!sources.length) fail("needs at least one source");

  const history = section("Version history")
    .split("\n")
    .filter((line) => /^\| *\d/.test(line))
    .map((line) => {
      const [, version, date, change] = line.match(/^\| *(\d+) *\| *(\S+) *\| *(.+?) *\|$/) ?? fail(`cannot read version: ${line}`);
      return { version: Number(version), date, change };
    });
  if (!history.length) fail("needs a version history");

  return { slug, term, definition: definition.replace(/\n/g, " "), guide: field("guide"), sources, history };
}

export function readGlossary(): GlossaryFile[] {
  return fs
    .readdirSync(DIR)
    .filter((name) => name.endsWith(".md") && name !== "README.md")
    .map((name) => parseGlossaryFile(name.slice(0, -3), fs.readFileSync(path.join(DIR, name), "utf8")))
    .sort((a, b) => a.term.localeCompare(b.term, "en"));
}

/** Everything this script writes, keyed by absolute path. */
export function outputs(files = readGlossary()): Map<string, string> {
  const data = files.map(({ term, definition, guide }) => ({ term, definition, href: guide }));
  const index = [
    "| Term | Version | Last changed |",
    "| --- | --- | --- |",
    ...files.map(({ slug, term, history: [latest] }) => `| [${term}](${slug}.md) | ${latest.version} | ${latest.date} |`),
  ].join("\n");
  return new Map([
    [DATA, `${JSON.stringify(data, null, 2)}\n`],
    [README, fs.readFileSync(README, "utf8").replace(INDEX, (_, start, end) => `${start}${index}\n${end}`)],
  ]);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const [file, text] of outputs()) {
    fs.writeFileSync(file, text);
    console.log(`wrote ${path.relative(ROOT, file)}`);
  }
}
