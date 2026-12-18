import { test } from "node:test";
import assert from "node:assert/strict";
import { isAnagram } from "./solution.js";

test("Same characters in different orders", () => {
  assert.strictEqual(isAnagram("listen", "silent"), true);
  assert.strictEqual(isAnagram("anal", "lana"), true);
});

test("Different character frequencies", () => {
  assert.strictEqual(isAnagram("123455", "122345"), false);
  assert.strictEqual(isAnagram("aab", "aba"), true);
});

test("Different string lengths", () => {
  assert.strictEqual(isAnagram("sas", "mask"), false);
  assert.strictEqual(isAnagram("flea", "leaf"), true);
});

test("Uppercase and lowercase characters", () => {
  assert.strictEqual(isAnagram("ListeN", "sIlEnt"), true);
});

test("Handles repeated characters", () => {
  assert.strictEqual(isAnagram("aabbcc", "abcabc"), true);
  assert.strictEqual(isAnagram("aabbcc", "aabccc"), false);
});
