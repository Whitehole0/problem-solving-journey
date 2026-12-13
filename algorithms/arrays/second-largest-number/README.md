# Find the Second Largest Distinct Number

## Problem Description

Given an array of numbers, find the second-largest distinct number.

Return `null` if the array contains fewer than two distinct numbers.

## Examples

| Input            | Output |
| ---------------- | -----: |
| [1, 2, 3, 45, 5] |      5 |
| [5, 5, 4, 3]     |      4 |
| [-10, -20, -30]  |    -20 |
| [5, 5, 5]        |   null |

## Approach: Single Pass

We maintain two variables:

- `largest`: the largest number found so far.
- `secLargest`: the second-largest distinct number found so far.

For every number:

1. If it is greater than `largest`, move the old largest into `secLargest`.
2. Otherwise, if it is smaller than `largest` but greater than `secLargest`, update `secLargest`.
3. Ignore duplicates.

## Complexity Analysis

- Time Complexity: O(n)
- Space Complexity: O(1)

## Testing

Run:

```bash
npm test
```

Tests cover duplicates, negative numbers, empty arrays, and arrays with insufficient distinct values.
