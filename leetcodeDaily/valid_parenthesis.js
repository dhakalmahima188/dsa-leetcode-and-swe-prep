const brackets = {
  0: ["{", "}"],
  1: ["[", "]"],
  2: ["(", ")"],
};
function valid(str) {
  let stack = [];
  for (i in brackets) {
      console.log(brackets[i]);
      for (i of str) {
          if (brackets[i][0]) {
              
          }
      }
  }
}
console.log(valid("([])"));
