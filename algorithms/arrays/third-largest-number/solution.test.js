import { test } from "node:test";
import assert from "node:assert/strict";
import { findThirdLargestNumber } from "./solution.js";

test("finds the third-largest distinct number", () => {
  assert.equal(findThirdLargestNumber([1, 2, 3, 45, 5]), 3);
  assert.equal(findThirdLargestNumber([23, 45, 67, 89, 12, 45]), 45);
});

test("handles duplicate values", () => {
  assert.equal(findThirdLargestNumber([12, 12, 23, 45, 55, 55]), 23);
});

test("returns null when fewer than three distinct values exist", () => {
  assert.equal(findThirdLargestNumber([]), null);
  assert.equal(findThirdLargestNumber([5, 10]), null);
  assert.equal(findThirdLargestNumber([5, 5, 5]), null);
});

test("handles negative numbers", () => {
  assert.equal(findThirdLargestNumber([-10, -20, -30, -40]), -30);
});
