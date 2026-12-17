import { test } from "node:test";
import assert from "node:assert/strict";
import { twoSum } from "./solution.js";

test("finds the two number that sum is:", () => {
  assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(twoSum([3, 2, 4], 6), [1, 2]);
});

test("handles duplicate values", () => {
  assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
});

test("handles negative numbers", () => {
  assert.deepEqual(twoSum([-3, 4, 3, 90], 0), [0, 2]);
});
