//flatten([1, [2, [3, 4], 5], 6]); // [1, 2, 3, 4, 5, 6]

let arr = [1, [2, [3, 4], 5], 6],
  result = [];

const flattenArray = (arr) => {
  if (Array.isArray(arr)) {
    for (let i = 0; i < arr.length; i++) {
      flattenArray(arr[i]);
    }
  } else {
    return result.push(arr);
  }
};

flattenArray(arr);
console.log(result);
