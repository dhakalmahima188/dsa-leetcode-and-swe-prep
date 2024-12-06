//fibonacii 0 1 1 2 3 5
var memo = {}
const fib = n => {
  if (n == 1 || n == 0) return n
  if (memo[n]) return memo[n]
  memo[n] = fib(n - 1) + fib(n - 2)
  return memo[n]
}

for (i = 0; i < 9; i++) {
  console.log(fib(i))
}
