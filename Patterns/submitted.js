const LongestSubstring = (str) => {
  let left = 0,
    hashMap = {},
    maxLength = 0;

  for (let right = 0; right < str.length; right++) {
    console.log(hashMap, maxLength, left, right);
    if (hashMap[str[right]] !== undefined) {
      left = Math.max(left, hashMap[str[right]] + 1);
    }
    hashMap[str[right]] = right;
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
};
console.log(LongestSubstring("acbcabcbb"));
