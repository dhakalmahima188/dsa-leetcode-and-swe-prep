arr = [0, 1, 2, 4, 5, 7, 8, 9, 6]
for (i = 0; i < 9; i++) {
  if (!arr.includes(i)) {
    console.log(i)
    break
  }
}
