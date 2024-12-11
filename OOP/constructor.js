const shape = function (x, y) {
  this.x = x;
  this.y = y;
  this.draw = () => this.x * this.y;
};
circle = new shape(5, 5);
console.log(circle.draw());

for (let key in circle) { //in iterates over any enumerable including objects not of
    console.log(key,circle[key],typeof circle[key])
}