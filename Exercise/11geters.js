class Complex {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  get real() {
    return this.a;
  }
  set real(x) {
    if (typeof x != "number") throw new Error("only number please");
    this.a = x;
  }
  get img() {
    return this.b;
  }
  set img(x) {
    if (typeof x != "number") throw new Error("only number please");
    this.b = x;
  }
  display() {
    return `${this.a}+${this.b}i`;
  }
}

const c1 = new Complex(5, 6);

//change..
console.log(c1.display(), c1.real, c1.img);
c1.real = 7;
c1.img = 8;
console.log(c1.display(), c1.real, c1.img);
