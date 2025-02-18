var romans = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

var cases = {
  I: ["V", "X"],
  X: ["L", "C"],
  C: ["D", "M"],
};

//1050 - > 1050 -> 1000 M -> 50 -> L
var intToRoman = function (num) {};

var romanToInt = function (s) {
  let sum = 0;
  for (i = 0; i < s.length; i++) {
    let temp;
    nextNum = s[i + 1];
    for (j in cases) {
      console.log({
        j,
        case: cases[j],
        s: s[i],
        nextNum,
        val: cases[j].some((x) => x == nextNum),
      });
      if (cases[j].some((x) => x == nextNum) && j == s[i]) {
        temp = -romans[s[i]];
        break;
      } else {
        temp = romans[s[i]];
      }
    }

    console.log({
      sum,
      temp,
    });

    sum = sum + temp;
  }

  return sum;
};

console.log(romanToInt("MCCXXXIV"));
console.log(intToRoman(50));
