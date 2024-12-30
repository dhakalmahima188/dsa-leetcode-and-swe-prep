function ClassObj() {
  this.id = 1;
  this.display = function display() {
    return `Hello ${this.id}`;
  };
}
const prototypeObj = {
  p1() {
    console.log("From object prototype");
    return true;
  },
};
const AssignprototypeObj = {
  p2() {
    console.log("From AssignprototypeObj");
    return true;
  },
};
ClassObj.prototype.p1 = prototypeObj.p1;
const ranobj = Object.create(prototypeObj);
console.log(ranobj.p1());

const obj = new ClassObj();
console.log(obj.display());
Object.assign(ClassObj.prototype, AssignprototypeObj);

const inhertiedProt = Object.create(prototypeObj);

console.log(
  "LOGS",
  Object.hasOwn(obj, "id"),
  Object.hasOwn(obj, "display"),
  Object.hasOwn(obj, "p1"),

  obj.p2(),
  obj.p1(),
  obj.__proto__,

  //   obj.constructor.toString(),
  //   obj.toString(),
  Object.getPrototypeOf(obj),
  inhertiedProt.p1(),
  inhertiedProt.__proto__
);
