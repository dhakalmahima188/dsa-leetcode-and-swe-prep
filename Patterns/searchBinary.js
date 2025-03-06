var searchBinary = function (nums, target) {
  let left = 0,
    right = nums.length-1;
  while (left < right) {
    mid = Math.floor((left + right) / 2);
    if (nums[mid] > target) {
      right = mid - 1;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else if (nums[mid] == target) {
      return mid;
    }
    console.log(nums[mid] < target,nums[mid] > target,{ left, right, mid,no:nums[mid] });
  }
  return -1;
};
console.log(searchBinary((nums = [1, 2, 6, 8, 9, 10,11]), (target = 8)));
