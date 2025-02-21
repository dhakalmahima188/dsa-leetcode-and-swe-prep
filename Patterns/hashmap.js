const TwoPointers = (arr, target) => {
  let hashMap = {};
  for (i = 0; i < arr.length; i++) {
    current = target - arr[i];
    if (hashMap[current] !== undefined) return [hashMap[current], i]; //current in hashMap
    hashMap[arr[i]] = i;
  }
  return [];
};
console.log(TwoPointers([1, 2, 3, 4, 5], 7));
