//hcf
n1 = 48 //2*2*2*2*3
n2 = 18 //2*3*3

const gcd = (a, b) => {
  return b == 0 ? a : gcd(b, a % b)
}


//console.log(gcd(n1,n2))
//console.log(n1*n2/gcd(n1,n2))

const isPrime = n => {
  let flag = true
  if (n == 1) return false
  for (i = 2; i < n; i++) {
    if (n % i == 0) flag = false
  }
  return flag
}
console.log(isPrime(1))

const generatePrime = limit => {
  let primes = []
  for (i = 1; i < limit; i++) {
    isPrime(i) ? primes.push(i) : null
  }
  return primes
}
prime = generatePrime(Math.max(n1, n2))

const factor = n => {
  let factors = []
  for (i of prime) {
    while (n % i == 0) {
      factors.push(i)
      n = n / i
    }
  }
  return factors
}

f1 = factor(48)
f2 = factor(18)
console.log(f1, f2, f2.includes(2))

let fact = 1
for (i of f1) {
  if (f2 && f2.length > 0 && f2.includes(i)) {
    fact = fact * i
    let indexToRemovef2 = f2.indexOf(i),
      indexToRemovef1 = f1.indexOf(i)
    f1.splice(indexToRemovef1, 1)
    f2.splice(indexToRemovef2, 1)
  }
}
console.log(fact)
