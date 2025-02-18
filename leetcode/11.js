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

const reverseNode = (l1) => {
  if (l1.length === 0) {
    return [];
  } else {
    const last = l1[l1.length - 1];
    const newList = l1.slice(0, l1.length - 1); // Create a copy without modifying the original
    const reversedList = reverseNode(newList);
    reversedList.unshift(last); // Add last element to the front
    return reversedList;
  }
};

console.log(reverseNode([1, 2, 3])); // Output: [3, 2, 1]
