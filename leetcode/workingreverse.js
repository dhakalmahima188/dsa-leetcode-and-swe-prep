const recursiveRev = (list1, list2 = []) => {
  if (list1.length == 0) return;
  last = list1.splice(list1.length - 1, 1); //3
  list2.push(last[0]);
  recursiveRev(list1, list2);
  return list2;
};

const addTwoNumbers = function (l1, l2) {
  let sum =
    parseInt(recursiveRev(l1).join("")) + parseInt(recursiveRev(l2).join(""));
  let l3 = [];
  for (i = 0; i < String(sum).length; i++) {
    let value = String(sum)[i];
    l3.push(parseInt(value));
  }

  return l3;
};
console.log(addTwoNumbers([9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]));
console.log(addTwoNumbers([3, 4, 2], [4, 6, 5]));
