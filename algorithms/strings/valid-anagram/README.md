# Valid Anagram

## 1. Problem Description

Given two strings `s` and `t`, determine whether `t` is an anagram of `s`.

An anagram is a word or string formed by rearranging the characters of another string. Both strings must contain exactly the same characters with the same frequencies, but their order can be different.

The comparison is case-insensitive. Spaces and punctuation are treated as characters.

### Examples

| Input                | Output  | Explanation                               |
| -------------------- | ------- | ----------------------------------------- |
| `"listen", "silent"` | `true`  | Same characters and frequencies           |
| `"hello", "world"`   | `false` | Different characters                      |
| `"aab", "aba"`       | `true`  | Same characters with the same frequencies |
| `"aab", "abb"`       | `false` | Different character frequencies           |
| `"Listen", "Silent"` | `true`  | Case-insensitive comparison               |

## 2. Approaches

### Approach 1: Sorting

The first approach is to normalize both strings to lowercase, sort their characters, and compare the results.

If both sorted strings are identical, they are anagrams.

**How it works:**

1. Convert both strings to lowercase.
2. Check whether their lengths are equal.
3. Split each string into an array of characters.
4. Sort both arrays.
5. Join the arrays back into strings.
6. Compare the results.

**Complexity Analysis:**

- Time Complexity: `O(n log n)` because sorting takes `O(n log n)`.
- Space Complexity: `O(n)` for the character arrays.

### Approach 2: Frequency Counting with Map

The second approach uses JavaScript's `Map` to count how many times each character appears.

Instead of sorting, we track character frequencies.

**How it works:**

1. Convert both strings to lowercase.
2. Check whether their lengths are equal.
3. Create an empty `Map`.
4. Loop through the first string and count each character.
5. Loop through the second string and decrease the corresponding character count.
6. If a character does not exist or its count is already zero, return `false`.
7. If the second loop finishes successfully, return `true`.

**Complexity Analysis:**

- Time Complexity: `O(n)` average because we traverse both strings once and Map operations are average `O(1)`.
- Space Complexity: `O(k)`, where `k` is the number of distinct characters.

## 3. Edge Cases

The implementation considers:

- Strings with different lengths.
- Repeated characters.
- Different character frequencies.
- Uppercase and lowercase characters.
- Numbers as characters.
- Empty strings.

## 4. Testing

The solution is tested using Node.js's built-in testing tools:

- `node:test`
- `node:assert/strict`

Run the tests:

```bash
npm test
```

**Test result:**

- Total tests: 16
- Passed: 16
- Failed: 0

## 5. Lessons Learned

Through this problem, I learned:

- How to use a `Map` to store key-value pairs.
- How to count character frequencies.
- Why checking string lengths first improves efficiency.
- How to use a frequency counter to compare two collections.
- How to identify repeated characters and frequency mismatches.
- The performance difference between sorting and frequency counting.

## 6. Conclusion

The sorting approach is straightforward and easy to understand.

However, the frequency-counting approach is more efficient for this problem because it achieves average `O(n)` time complexity.

This exercise helped me understand how hash maps can solve problems efficiently by replacing repeated searching and sorting with direct lookups.
