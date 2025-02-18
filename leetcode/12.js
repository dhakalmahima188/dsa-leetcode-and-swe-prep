// l1 = [2, 3, 4];

// l2 = [];
// for (i = l1.length - 1; i >= 0; i--) {
//   l2.push(l1[i]);
// }
// console.log(l2);

const recursiveRev = (list1, list2 = []) => {
  if (list1.length == 0) return;
  last = list1.splice(list1.length - 1, 1); //3
  list2.push(last[0]);
  recursiveRev(list1, list2);
  return list2;
};
console.log(recursiveRev([1, 2, 3]));
