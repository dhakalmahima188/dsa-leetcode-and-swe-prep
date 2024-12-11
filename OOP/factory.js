//constructor
const Circle = function (radius) {
  this.radius = radius;
  this.test = "test";
  this.draw = () => this.radius * 2;
  //no return required
};

const circle1 = new Circle(2);
circle1.location = {
  x: 1,
  y: 2,
};
delete circle1.location;
delete circle1.test;
console.log(circle1);

//factory function

const Circle2 = (radius) => {
  return {
    radius,
    draw() {
      return radius * 2;
    },
  };
};

const circle2 = Circle2(2);
// console.log(circle2,circle2.draw())
