
//find average using ... operator
const arr = [1, 2, 3];
let [x, ...y] = arr;

var sum = 0;
const sumfunc = (x, arr) => {
  console.log({x, arr});
  if (arr.length == 0) return;
  else {
   
      let [x, ...y] = arr;
       sum = sum + x;

    return sumfunc(x, y);
  }
};
sumfunc(0, arr);
console.log(sum/arr.length);
