var maximumSubarraySum = function (nums, k) {
  let left = 0,
    hashMap = {},
    maxSum = 0;
  while (left <= nums.length - k) {
    let sum = 0,
      hashMap = {},
      right = left;
    for (let i = 0; i < k; i++) {
      if (nums[right] in hashMap) {
        left = hashMap[nums[right]] + 1;
        hashMap[nums[right]] = right;
        console.log({ left });
        sum = 0;
        break;
      }
      hashMap[nums[right]] = right;
      sum = sum + nums[right];
      console.log(left, right, i, sum, nums[right], { hashMap });
      right++;
    }
    left++;
    maxSum = Math.max(sum, maxSum);
  }

  return maxSum;
};
console.log(maximumSubarraySum([1, 8, 8, 7, 3, 5, 6, 9], 3)); //15
console.log(maximumSubarraySum([4, 4, 4], 3)); //15
