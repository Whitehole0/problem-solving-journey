export function isAnagram(s, t) {
  const toLowerCaseS = s.toLowerCase();
  const toLowerCaseT = t.toLowerCase();

  if (toLowerCaseS.length !== toLowerCaseT.length) {
    return false;
  }

  const freq = new Map();
  for (const char of toLowerCaseS) {
    let count = freq.get(char) ? freq.get(char) : 1;
    if (freq.has(char)) {
      freq.set(char, count + 1);
    } else {
      freq.set(char, count);
    }
  }

  for (const char of toLowerCaseT) {
    let count = freq.get(char);
    if (freq.has(char) && count > 0) {
      freq.set(char, count - 1);
    } else {
      return false;
    }
  }

  return true;
}
