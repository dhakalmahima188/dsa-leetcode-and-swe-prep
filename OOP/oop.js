const circle = {
  radius: 2,
  draw: () => {
    console.log("this", this);
    return 3.14 * circle.radius;
  }, //this in arrow function derive this from golabl scope and thatswhy gets undefined
  plot(x) {
    console.log(this);
    return this.radius * this.radius * x;
  },
};

console.log(circle.draw());
console.log(circle.radius);
console.log(circle.plot(2));
