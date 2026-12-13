export function findThirdLargestNumber(numbers) {
  let largest = -Infinity;
  let secLargest = -Infinity;
  let thirdLargest = -Infinity;

  for (const number of numbers) {
    if (number > largest) {
      thirdLargest = secLargest;
      secLargest = largest;
      largest = number;
    } else if (number < largest && number > secLargest) {
      thirdLargest = secLargest;
      secLargest = number;
    } else if (number < secLargest && number > thirdLargest) {
      thirdLargest = number;
    }
  }

  return thirdLargest === -Infinity ? null : thirdLargest;
}
