class Shape {
  static x = 0;
  constructor(x, y) {
    this.length = x;
    this.breadth = y;
  }
  area() {
    return this.length * this.breadth;
  }
   count() {
    Shape.x++;
    return Shape.x;
  }
}
const circle = new Shape(4, 4);
const rectangle = new Shape(5, 6);
console.log(circle.area(), circle.count(), rectangle.area(), rectangle.count());
