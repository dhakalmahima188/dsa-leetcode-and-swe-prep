console.log(typeof 17, typeof 98.6);
console.log((8).toString(2)); // "1000"
console.log(parseInt("1001", 2)); // 9
console.log(0.1 + 0.2 + 0.3); // 0.6000000000000001
console.log(0.1 + (0.2 + 0.3)); // 0.6
console.log("5" + 2); // "52"   (2 converted to "2", then concatenated)
console.log("5" + true); // "5true"  (true converted to "true")
console.log("5" + null); // "5null"  (null converted to "null")
const obj = { id: 2 };
console.log(obj.valueOf());
console.log(obj + 2);

const obj2 = {};
console.log(String(obj2)); // "[object Object]"
console.log(obj2 + "");
function infiniteLoop() {
  while (true);
} // "[object Object]" (implicit conversion)
console.log(x);
var x = 5;

// function f() {
//   console.log("Hello");
// }

console.log(/^.*hey$/u.test("aqhey"));

function test() {
  var x = "var",
    result = [];
  result.push(x);
  try {
    throw "exception";
  } catch (x) {
    x += "catch";
  }
  console.log(x);
  result.push(x);
  return result;
}
console.log(test()); // ["var", "catch"]

function wrapElements(a) {
  var result = [],
    n;
  for (let i = 0, n = a.length; i < n; i++) {
    console.log(i, n, a, a.length, a[i]);
    result[i] = function () {
      console.log("return", a[i], i, a);
      return a[i];
    };
  }

  return result;
}
var wrapped = wrapElements([10, 20, 30, 40, 50]);
// var f = wrapped[0];
// console.log(f()); // undefined

// var f = function double(x) {
//   return x * 2;
// };
// console.log(f(5)); // ✅ 10
// // console.log(double(5)); // ❌ ReferenceError (not accessible globally)

function f0() {
  return "global";
}

function test(x) {
    var result = [];
    
    if (x) {
    //    function f0() {
    //      return "local";
    //    } 
   // Block-local
    result.push(f0());
  }
  result.push(f0());
  return result;
}

console.log(test(true)); // ?
console.log(test(false)); // ?

let scores = { Steve: 100, Alice: 90, Bob: 95 };

for (let name in scores) console.log(name); // 🚨 Order is NOT guaranteed!
for (let name of Object.keys(scores)) console.log(name); // ✅ Steve, Alice, Bob

Array.prototype.forEach.call(arguments, (arg) => console.log(arg));

