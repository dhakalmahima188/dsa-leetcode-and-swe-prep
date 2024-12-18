const curry = (a) => (b) => (c) => a + b + c;
console.log(curry(3)(2)(3)); // sabai available nabhaikana run nei hudena
const arg = (...args) => {
  console.log(args, typeof args);
};
arg.apply(this,[1,2,3])
