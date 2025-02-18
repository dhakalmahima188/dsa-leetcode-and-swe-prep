var twoSum = function (nums, target) {
  for (i = 0; i < nums.length; i++) {
    for (j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] == target) {
        return [i, j];
      }
    }
  }
};
console.log(twoSum((nums = [2, 7, 11, 4,9,6]), (target = 15)));

// nums =[1,2,3,4] target =3 , [1,2]
