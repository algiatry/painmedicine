import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { buildPilot } from "../scripts/illustration-pilot/build";
import { buildIllustrations } from "../scripts/illustrations";
import { topics } from "../scripts/illustration-pilot/topics";

const figures = buildIllustrations();
const pilot = buildPilot(figures);

test("pilot links each draft to the intended original diagram and review sheet", () => {
  const slugs = ["low-back-pain", "migraine", "how-pain-works"];
  assert.equal(pilot.worksheets.length, slugs.length);
  assert.equal(
    pilot.revision,
    createHash("sha256").update(pilot.html).digest("hex"),
  );
  assert.deepEqual(
    topics.map((t) => t.items.length),
    [5, 3, 4],
  );
  for (const [i, sheet] of pilot.worksheets.entries()) {
    const slug = slugs[i];
    const original = figures.find(
      (f) => f.slug === slug && pilot.html.includes(f.image),
    );
    assert.ok(original);
    assert.ok(sheet.body.includes(original.title));
    assert.ok(sheet.body.includes("pilot.html#" + slug));
    assert.ok(sheet.body.includes(pilot.revision));
    for (const [label, , [x, y, tx, ty]] of topics[i].items) {
      assert.ok(sheet.body.includes(label));
      assert.ok([x, tx].every((n) => n >= 0 && n <= 800));
      assert.ok([y, ty].every((n) => n >= 0 && n <= 520));
    }
  }
  assert.throws(
    () => buildPilot(figures.filter((f) => f.slug !== "migraine")),
    /Missing source diagram/,
  );
});

test("pilot includes offline artwork and no tracking or review application", () => {
  assert.equal(pilot.html.match(/data:image\/webp;base64,/g)?.length, 4);
  assert.match(pilot.html, /Clinician validation only/);
  assert.doesNotMatch(
    pilot.html,
    /(?:src="https?:|fetch\(|localStorage|sendBeacon|review:apply|<form\b)/,
  );
});
