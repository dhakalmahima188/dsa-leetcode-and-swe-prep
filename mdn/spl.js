const myArray = ["1", "2", "3", "4", "5"];
myArray.splice(3, 2, "a", "b", "c", "d", [1, 2], [1, 2, [3, 4]]);
console.log(myArray.flat());
// myArray is now ["1", "a", "b", "c", "d", "5"]
// This code started at index one (or where the "2" was),
// removed 3 elements there, and then inserted all consecutive
// elements in its place.
const mapp = myArray.flatMap((x) => [x]);
const mapp2 = myArray.map((x) => x);

console.log({ mapp, mapp2 });

//check common elements in 2 lists

const blockedlist = [{ id: 1 }, { id: 3 }, { id: 4 }];
const checklist = [{ id: 2 }, { id: 3 }, { id: 4 }];
const commonlist = blockedlist.filter((b) => {
  return checklist.some((c) => c.id == b.id);
});
console.log(commonlist);

const comm = blockedlist.reduce((acc, cur) => {
  checklist.some((c) => c.id == cur.id) ? acc.push(cur) : null;
  return acc;
}, []);
console.log(comm);
