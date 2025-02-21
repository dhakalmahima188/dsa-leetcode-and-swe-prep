const LongestSubstring = (str) => {
  let left = 0,
    hashMap = {},
    maxLength = 0;

  for (let right = 0; right < str.length; right++) {
    console.log(hashMap, maxLength, left, right);
    if (hashMap[str[right]] !== undefined) {
      if (left <= hashMap[str[right]] + 1) {
        left = hashMap[str[right]] + 1; // or Math.max(left,hashMap[str[right]] + 1)
      }
    }
    hashMap[str[right]] = right;
    if (right - left + 1 > maxLength) {
      maxLength = right - left + 1;
    }
  }
  return maxLength;
};
console.log(LongestSubstring("abcabcbb"));
