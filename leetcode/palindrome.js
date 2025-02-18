var isPalindrome = function (x) {
  let str = String(x),
    flag = true;
  for (i = 0; i < str.length; i++) {
    if (str[i] != str[str.length - 1 - i]) {
      flag = false;
    }
  }
  return flag;
};
console.log(isPalindrome(12321));
