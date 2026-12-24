import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { getArticle } from "../src/lib/articles";
import { LAUNCH_SET, launchArticles } from "../src/lib/launchSet";
import { SITE } from "../src/lib/site";

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("every launch set guide exists once", () => {
  assert.equal(new Set(LAUNCH_SET).size, LAUNCH_SET.length);
  for (const path of LAUNCH_SET) {
    const [hub, slug] = path.split("/");
    assert.ok(getArticle(hub, slug), `${path} is not a published guide`);
  }
  assert.deepEqual(launchArticles().map((a) => `${a.hub}/${a.slug}`), [...LAUNCH_SET]);
});

test("the candidate documents describe the same launch set", () => {
  const brief = read("REVIEWER-BRIEF.md");
  const section = brief.split("### Launch set")[1].split("\n## ")[0];
  const listed = [...section.matchAll(/^\d+\. \[[^\]]+\]\(([^)]+)\)/gm)].map((m) => m[1]);
  assert.deepEqual(listed, LAUNCH_SET.map((path) => `${SITE.url}/${path}`));
  assert.ok(section.includes(`These ${LAUNCH_SET.length} pages`));
  for (const [, count] of read("REVIEWER-EMAIL.md").matchAll(/(\d+)\s+pages/g))
    assert.equal(Number(count), LAUNCH_SET.length);
});
