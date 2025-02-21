let strs = ["flower", "flow", "flight"];

var longestCommonPrefix = function (strs) {
  for (let i = 0; i < strs[0].length; i++) {
    for (let j = 0; j < strs.length - 1; j++) {
      if (strs[j][i] != strs[j + 1][i]) {
        if (i == 0) {
          return "";
        }
        return strs[0].slice(0, i);
      }
    }
  }
};
console.log(longestCommonPrefix(strs)); //esko ans fl
