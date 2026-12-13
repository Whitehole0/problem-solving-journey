import { test } from "node:test";
import assert from "node:assert/strict";
import { findSecondLargestNumber } from "./solution.js";

test("finds the second-largest distinct number", () => {
  assert.equal(findSecondLargestNumber([1, 2, 3, 45, 5]), 5);
  assert.equal(findSecondLargestNumber([23, 45, 67, 89, 12, 45]), 67);
});

test("handles duplicate values", () => {
  assert.equal(findSecondLargestNumber([12, 12, 23, 45, 55, 55]), 45);
});

test("returns null when fewer than two distinct values exist", () => {
  assert.equal(findSecondLargestNumber([]), null);
  assert.equal(findSecondLargestNumber([5]), null);
  assert.equal(findSecondLargestNumber([5, 5, 5]), null);
});

test("handles negative numbers", () => {
  assert.equal(findSecondLargestNumber([-10, -20, -30]), -20);
});
