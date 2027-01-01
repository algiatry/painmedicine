import assert from "node:assert/strict";
import { test } from "node:test";
import { proseSentences, readingGrade } from "../scripts/readingLevel";

test("prose extraction keeps reader text and drops markup", () => {
  const source = `<P>\n  Scans can&rsquo;t show{" "}\n  <Link href="/x" className={link}>pain</Link>.\n</P><><strong>Move</strong> gently.</>`;
  assert.deepEqual(proseSentences(source), ["Scans can’t show pain.", "Move gently."]);
});

test("plain sentences score well below dense ones", () => {
  const plain = readingGrade(["Your back may hurt for weeks. Keep moving as much as you can."]);
  const dense = readingGrade(["Multidisciplinary rehabilitation incorporates individualized physiotherapeutic interventions alongside psychological approaches to ameliorate disability."]);
  assert.ok(plain < 6, `plain ${plain}`);
  assert.ok(dense > 15, `dense ${dense}`);
  assert.equal(readingGrade([]), 0);
});
