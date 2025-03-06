// function hello(arg) {
//   console.log("Hello", arg, this.name);
// }
// person = {
//   name: "dhakal",
// };
// hello.call(person, "Mahima");

function helloapply(arg,arg2) {
    console.log("arg",arg,arg2)
    console.log("hello",arg,this.name)
}
person = {
  name: "dhakal",
};
helloapply.apply(person, ["Mahima", "DARLINGG"]);

function hellobind(arg) {
  console.log("arg", arg);
  console.log("hello", arg, this.name);
}
person = {
  name: "dhakal",
};
const f1 = hellobind.bind(person, "mahima");
f1()
const f2 = hellobind.bind(person, "priya");
f2()