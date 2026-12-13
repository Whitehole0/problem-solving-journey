export function findSecondLargestNumber(numbers) {
  let largest = -Infinity;
  let secLargest = -Infinity;

  for (const number of numbers) {
    if (number > largest) {
      secLargest = largest;
      largest = number;
    } else if (number < largest && number > secLargest) {
      secLargest = number;
    }
  }

  return secLargest === -Infinity ? null : secLargest;
}
