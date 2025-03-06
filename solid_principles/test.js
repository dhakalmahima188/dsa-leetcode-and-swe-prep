const l1 = [1, 2, 3, 4, 5, 6];

function BS(arr, target, left = 0, right = arr.length - 1) {
  while (left <= right) {
    mid = Math.floor((left + right) / 2);
    if (target == arr[mid]) return mid;
    if (target < arr[mid]) {
      return BS(arr, target, left, mid - 1);
    } else {
      return BS(arr, target, mid + 1, right);
    }
  }
}
console.log(BS(l1, 1));
