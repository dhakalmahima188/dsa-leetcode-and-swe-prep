const TwoPointers = (arr, target) => {
  let left = 0,
    right = arr.length - 1;
  while (left < right) {
    console.log(
      left,
      right,
      arr[left],
      arr[right],
      arr[left] + arr[right],
      target,
      target < arr[left] + arr[right],
      target > arr[left] + arr[right]
    );
    if (arr[left] + arr[right] == target) return [left, right];
    else if (target > arr[left] + arr[right]) {
      left++;
    } else if (target < arr[right] + arr[left]) {
      right--;
    }
  }
  return [];
};
console.log(TwoPointers([1, 2, 3, 4, 5], 3));
