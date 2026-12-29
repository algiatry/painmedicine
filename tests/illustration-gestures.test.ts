import assert from "node:assert/strict";
import { test } from "node:test";
import { swipeStep } from "../src/app/illustrations/gestures";

test("browse horizontally at fit size without stealing vertical scrolling", () => {
  assert.equal(swipeStep(-60, 10, 1), 1);
  assert.equal(swipeStep(80, -15, 1), -1);
  assert.equal(swipeStep(59, 0, 1), 0);
  assert.equal(swipeStep(-90, 45, 1), 0);
  assert.equal(swipeStep(100, -140, 1), 0);
});

test("zoomed figures reserve swipes for panning", () => {
  for (const zoom of [1.5, 2, 2.5, 3]) {
    assert.equal(swipeStep(200, 0, zoom), 0);
    assert.equal(swipeStep(-200, 0, zoom), 0);
  }
});
