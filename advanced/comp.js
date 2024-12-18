//any number of functions in a function

const composite = (fn1, fn2) => (a, b) => fn1(fn2(a, b));
// const task1 = composite(square, multiply);
// console.log(task1(1, 3));

const add = (args) => args.reduce((acc, a) => acc + a, 5);
const multiply = (args) => args.reduce((acc, a) => acc * a, 1);
const square = (args) => args[0] * args[0];

//generalize
const general =
  (...fn) =>
  (...val) =>
    fn.reduce((a, b) => {
      console.log({ b, a, val, ans: [b(a)] });
      return [b(a)];
    }, val);

const t1 = general(multiply,add, square);
console.log(t1(2, 3, 2));
