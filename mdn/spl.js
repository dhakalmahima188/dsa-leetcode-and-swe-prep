const myArray = ["1", "2", "3", "4", "5"];
myArray.splice(3, 2, "a", "b", "c", "d", [1, 2], [1, 2, [3, 4]]);
console.log(myArray.flat());

const mapp = myArray.flatMap((x) => [x]);
const mapp2 = myArray.map((x) => x);

console.log({ mapp, mapp2 });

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
