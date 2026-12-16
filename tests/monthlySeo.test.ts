import { test } from "node:test";
import assert from "node:assert/strict";
import { monthlyReport, monthWindow } from "../scripts/monthly-seo.mjs";

test("report uses complete UTC months across years and leap days", () => {
  assert.deepEqual(monthWindow(new Date("2026-01-31Z"), 1),
    { startDate: "2025-12-01", endDate: "2025-12-31" });
  assert.equal(monthWindow(new Date("2024-03-01Z"), 1).endDate, "2024-02-29");
});

test("private report uses only known URLs and counts queries without printing them", async () => {
  const row = { clicks: 3, impressions: 100, ctr: 0.03, position: 4 };
  const report = await monthlyReport(({ dimensions, dataState }: { dimensions?: string[]; dataState: string }) => {
    assert.equal(dataState, "final");
    if (!dimensions) return [row];
    if (dimensions[0] === "query") return [{ ...row, keys: ["sensitive words"] }];
    return ["/conditions", "/search?q=sensitive", "/conditions?private", "/treatments"]
      .map(path => ({ ...row, keys: ["https://painmedicine.com" + path] }));
  }, { "/conditions": ["/", "/about"] });
  assert.match(report, /conditions \| 2 \| 3 \| 100/);
  assert.match(report, /1 of 1 returned/);
  assert.doesNotMatch(report, /sensitive|private|treatments/);
});

test("missing search results do not imply zero traffic", async () => {
  const report = await monthlyReport(() => [], {});
  assert.match(report, /Page data unavailable/);
  assert.match(report, /All \| Unavailable/);
});
