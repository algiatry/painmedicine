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
  assert.deepEqual(events.slice(3), ["article_engaged", "article_engaged_halfway"]);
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

test("active time alone is insufficient and later depth completes the pair once", () => {
  const events: string[] = [];
  const guide = guideMetrics(name => events.push(name));
  for (let i = 0; i < 45; i++) guide.tick(true);
  guide.depth(49);
  assert.deepEqual(events, ["article_engaged"]);
  guide.depth(50);
  guide.depth(51);
  assert.deepEqual(events, ["article_engaged", "article_50_percent", "article_engaged_halfway"]);
});

test("only public printables count, once per mount without resource details", () => {
  const events: string[] = [];
  for (const path of ["/pain-diary", "/headache-diary", "/visit-checklist"]) {
    const guide = guideMetrics(name => events.push(name));
    guide.resource("/pain-toolkit");
    guide.resource("/search");
    guide.resource("/pain-diary/private");
    assert.equal(events.length, 0);
    guide.resource(path);
    guide.resource("/visit-checklist");
    assert.deepEqual(events.splice(0), ["guide_printable_click"]);
  }
});
