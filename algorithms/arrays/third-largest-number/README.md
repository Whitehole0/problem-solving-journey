# Find the Third Largest Distinct Number

## Problem Description

Given an array of numbers, find the third-largest distinct number.

Return `null` if the array contains fewer than three distinct numbers.

## Examples

| Input                    | Output |
| ------------------------ | -----: |
| [1, 2, 3, 45, 5]         |      3 |
| [23, 45, 67, 89, 12, 45] |     45 |
| [12, 12, 23, 45, 55, 55] |     23 |
| [5, 10]                  |   null |
| [-10, -20, -30, -40]     |    -30 |

## Approach: Single Pass

We maintain three variables:

- `largest`: largest distinct number.
- `secLargest`: second-largest distinct number.
- `thirdLargest`: third-largest distinct number.

For every number:

1. If it is greater than `largest`, shift all three positions.
2. Otherwise, if it is between `largest` and `secLargest`, update the second and third positions.
3. Otherwise, if it is between `secLargest` and `thirdLargest`, update the third position.
4. Ignore duplicates.

## Complexity Analysis

- Time Complexity: O(n)
- Space Complexity: O(1)

## Testing

Run:

```bash
npm test
```

Tests cover duplicates, negative numbers, empty arrays, and arrays with insufficient distinct values.
