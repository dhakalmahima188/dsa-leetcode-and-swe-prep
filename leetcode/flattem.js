result = [];
var flat = function (arr,n,depth = 0) {
  if (Array.isArray(arr) && depth<=n) {
      for (let i = 0; i < arr.length; i++) {
        console.log({arr})
          flat(arr[i],n,depth+1);
          
    }
  } else {
    result.push(arr);
  }
  return result;
};
console.log(flat([1, 2, [3, 4, [5, 6], 5], [9, 0]],1));

// 1
// 2
// 3 4 5 6 5
// 9 0
