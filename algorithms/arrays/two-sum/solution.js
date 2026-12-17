export function twoSum(numbers, target) {
  const seen = new Map();

  for (let index = 0; index < numbers.length; index++) {
    const number = numbers[index];
    const sNumber = target - number;

    if (seen.has(sNumber)) {
      const previousIndex = seen.get(sNumber);
      return [previousIndex, index];
    }

    seen.set(number, index);
  }
}

console.log(twoSum([1, 2, 3], 5));
