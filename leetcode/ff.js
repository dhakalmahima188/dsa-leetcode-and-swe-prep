
var flat = function (arr, n, depth = 0) {
    
let res =[]
  if (Array.isArray(arr) && depth <= n) {
    for (i = 0; i < arr.length; i++) {
      res.push(flat(arr[i], n, depth + 1))
    }
  } else {
    res.push(arr);
  }
  return res;
};
console.log(
  flat([1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]], 1)
);
