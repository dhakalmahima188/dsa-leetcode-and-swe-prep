var romans = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

function getValue(val) {
  let value = Object.entries(romans).find(([k, v]) => v == val);
  return value[0];
}

function getString() {



  
}
console.log(getString(3,2))
console.log(getValue(1000));

var cases = {
  I: ["V", "X"],
  X: ["L", "C"],
  C: ["D", "M"],
};

//1050 - > 1050 -> 1000 M -> 50 -> L
var intToRoman = function (num) {
  let str = String(num).length;
  for (i = 0; i < str; i++) {
    x = num % 10;
    num = Math.floor(num / 10);
    curr = x * 10 ** i;
    console.log({ x, i }, x * 10 ** i);
   const integer = getValue(10**i)
  }
  return true;
};

console.log(intToRoman(678)); //MCCXXXIV
1000;
200;
30;
4;
