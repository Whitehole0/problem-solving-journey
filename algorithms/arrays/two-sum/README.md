# Two Sum

## Problem Description

Given an array of integers and a target value, find two different numbers whose sum equals the target.

Return the indices of those two numbers.

Each element can only be used once.

## Examples

| Input                             | Output | Explanation |
| --------------------------------- | ------ | ----------- |
| nums = [1, 2, 3, 5], target = 8   | [2, 3] | 3 + 5 = 8   |
| nums = [2, 7, 11, 15], target = 9 | [0, 1] | 2 + 7 = 9   |
| nums = [3, 2, 4], target = 6      | [1, 2] | 2 + 4 = 6   |

## Approach: Single-Pass Hash Map

We use a JavaScript `Map()` to store numbers and their indices.

For every number:

1. Calculate its complement:

   `complement = target - currentNumber`

2. Check whether the complement already exists in the Map.

3. If it exists, return the stored index and the current index.

4. Otherwise, store the current number as the key and its index as the value.

We check before storing to avoid using the same array element twice.

## Complexity Analysis

- Time Complexity: O(n) average case — we traverse the array once, with average O(1) Map operations.
- Space Complexity: O(n) — the Map can store up to n entries.

## Testing

Run the tests using:

```bash
npm test
```

Tests cover:

- Normal inputs
- Duplicate numbers
- Negative numbers

## Lessons Learned

- How to use JavaScript Map for efficient lookups.
- How the complement technique works.
- Why checking before inserting prevents reusing the same element.
- How to optimize a brute-force O(n²) solution to average O(n).
