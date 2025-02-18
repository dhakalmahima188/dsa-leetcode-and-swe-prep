
var flat = function (arr, n, depth = 0) {
    let result =[ ]
  if (Array.isArray(arr) && depth <= n) {
    for (let i = 0; i < arr.length; i++) {
      result.push(...flat(arr[i], n, depth + 1));
    }
  } else {
    result.push(arr);
  }
  return result;
};
console.log(
  flat([1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]], 1)
);

// console.log(flat([1, 2, [3, 4, [5, 6], 5], [9, 0]], 1));

// // 1
// // 2
// // 3 4 5 6 5
// // 9 0

// const gcd = (n, m) => {
//   while (m != 0) {
//     temp = n;
//     n = m;
//     m = temp % m;
//   }
//   return n;
// };
// console.log(gcd(6, 4));
