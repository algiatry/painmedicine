import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import sharp from "sharp";
import { buildIllustrations } from "../scripts/illustrations";

const fixture = "tests/fixtures/illustration-snapshots.json";
const widths = [320, 760];

// Compare averaged regions rather than individual pixels so subpixel
// antialiasing differences don't require a new baseline.
async function snapshot(svg: Buffer, width: number) {
  const { data, info } = await sharp(svg, { density: 216 }).resize(width)
    .flatten({ background: "#fff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const grid = await sharp(data, { raw: info }).resize(10, 8, { fit: "fill" })
    .greyscale().raw().toBuffer();
  assert.ok(grid.some(value => value < 250), `Empty illustration at ${width}px`);
  return grid.toString("base64");
}

function changed(actual: string, expected: string) {
  const a = Buffer.from(actual, "base64");
  const b = Buffer.from(expected, "base64");
  if (a.length !== 80 || b.length !== a.length) return true;
  const delta = a.map((value, i) => Math.abs(value - b[i]));
  return Math.max(...delta) > 16 || delta.reduce((sum, n) => sum + n, 0) / a.length > 2;
}

test("snapshot comparison catches local loss and widespread fading", () => {
  const reference = Buffer.alloc(80, 220).toString("base64");
  assert.ok(!changed(Buffer.alloc(80, 221).toString("base64"), reference));
  assert.ok(changed(Buffer.alloc(80, 225).toString("base64"), reference));
  assert.ok(changed(Buffer.alloc(80, 220).fill(255, 3, 4).toString("base64"), reference));
});

// After reviewing intentional changes, regenerate with
// UPDATE_FIGURES=1 node --import tsx --test tests/illustration-visuals.test.ts
test("library artwork matches mobile and desktop snapshots", async () => {
  const actual: Record<string, string[]> = {};
  for (const { title, image } of buildIllustrations()) {
    const svg = Buffer.from(image.split(",")[1], "base64");
    assert.match(svg.toString(), /<svg [^>]*data-clinical-plate=/);
    actual[title] = await Promise.all(widths.map(width => snapshot(svg, width)));
  }
  if (process.env.UPDATE_FIGURES === "1" && !process.env.CI) {
    writeFileSync(fixture, JSON.stringify(actual, null, 2) + "\n");
  }
  const expected: Record<string, string[]> = JSON.parse(readFileSync(fixture, "utf8"));
  assert.deepEqual(Object.keys(actual).sort(), Object.keys(expected).sort());
  const failures: string[] = [];
  for (const [title, samples] of Object.entries(actual)) {
    assert.equal(expected[title].length, widths.length, title);
    widths.forEach((width, i) => {
      if (changed(samples[i], expected[title][i])) failures.push(`${title} at ${width}px`);
    });
  }
  assert.deepEqual(failures, [], "Review changed illustrations: " + failures.join(", "));
});
