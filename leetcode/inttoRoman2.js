const romans = {
  M: 1000,
  DM: 900,
  D: 500,
  CD: 400,
  C: 100,
  XC: 90,
  L: 50,
  XL: 40,
  X: 10,
  IX: 9,
  V: 5,
  IV: 4,
  I: 1,
};

function intToRoman(value) {
  var str = "";
  for (const key in romans) {
    // console.log(key, romans[key]);
    while (value >= romans[key]) {
        str = str + key;
        console.log({str})
      value = value - romans[key];
    }
  }
  return str;
}
console.log("data",intToRoman(123))
