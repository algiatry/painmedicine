import test from "node:test";
import assert from "node:assert/strict";
import { guideMetrics } from "../src/lib/guideMetrics";

test("milestones fire once per guide and depth never supplies active time", () => {
  const events: string[] = [];
  const guide = guideMetrics(name => events.push(name));
  for (let i = 0; i < 90; i++) guide.tick(false);
  guide.depth(49);
  assert.equal(events.length, 0);
  guide.depth(50);
  guide.depth(97);
  guide.depth(100);
  guide.action("reference_click");
  guide.action("reference_click");
  for (let i = 0; i < 44; i++) guide.tick(true);
  assert.deepEqual(events, ["article_50_percent", "article_end_reached", "reference_click"]);
  guide.tick(true);
  guide.tick(true);
  assert.equal(events.length, 4);
  assert.equal(events[3], "article_engaged");
});

test("guide shortcuts, filters and study examples count once each without query data", () => {
  const events: string[] = [];
  const guide = guideMetrics(name => events.push(name));
  const actions = ["guide_shortcut_used", "comparison_filtered", "study_example_used"] as const;
  for (const action of actions) {
    guide.action(action);
    guide.action(action);
  }
  assert.deepEqual(events, actions);
});
