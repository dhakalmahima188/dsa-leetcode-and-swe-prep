class Complex {
  constructor(a, b) {
    this.a = a;
    this.b = b;
  }
  set() {
    return this.a + "+" + (this.b + "i");
  }
  add(c2) {
    const sumReal = this.a + c2.a;
    const imgReal = this.b + c2.b;

    return sumReal + "+" + (imgReal + "i");
  }
}
const c1 = new Complex(5, 6);
const c2 = new Complex(5, 6);
const c3 = c1.add(c2);

console.log(c1.a, c1.b);
c1.a = false; //no typecheck while asigining
console.log(c1.a, c1.b, c1.set());
