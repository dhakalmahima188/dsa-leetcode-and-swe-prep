const addTwoNumbers = function (l1, l2) {
  let sum = parseInt(l1.reverse().join("")) + parseInt(l2.reverse().join(""));
  let l3 = [];
  for (i = 0; i < String(sum).length; i++) {
    let value = String(sum)[i];
    l3.push(parseInt(value));
  }
  console.log({ l3 });
  return l3;
};
console.log(addTwoNumbers([9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]));
console.log(addTwoNumbers([3, 4, 2], [4, 6, 5]));
