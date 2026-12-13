import { test } from "node:test";
import assert from "node:assert/strict";
import { getHub } from "../src/lib/hubs";
import { paths, scienceGuide, excerpts } from "../src/lib/sciencePaths";

test("learning paths cover the live science library", () => {
  const live = getHub("understanding-pain")!.planned.flatMap((g) => g.href ?? []);
  const destinations = new Set<string>();
  for (const path of paths) {
    for (const slug of path.guides) {
      assert.ok(scienceGuide(slug).title);
      destinations.add(`/understanding-pain/${slug}`);
    }
  }
  assert.deepEqual(destinations, new Set(live));
});

test("science excerpts point to their original answers", () => {
  for (const { href, question, answer } of excerpts) {
    const [path, number] = href.split("#guide-question-");
    const guide = scienceGuide(path.split("/").pop()!);
    assert.deepEqual(guide.faqs[Number(number) - 1], { question, answer });
  }
});

test("acute and chronic comparison retains the guide's sentence boundaries", () => {
  const [acute, chronic] = scienceGuide("acute-vs-chronic-pain").answer.split(/(?<=\.) /);
  assert.match(acute, /^Acute pain /);
  assert.match(chronic, /^Chronic pain /);
});
