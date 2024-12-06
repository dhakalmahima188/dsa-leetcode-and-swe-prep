arr = [0, 1, 2, 4]
//subArrays
subarray = []

for (i = 0; i < arr.length; i++) {
  for (j = i; j < arr.length; j++) {
    console.log(arr.slice(i,j+1))
  }
}
