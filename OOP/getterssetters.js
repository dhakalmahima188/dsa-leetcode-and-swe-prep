const shape = function (x, y) {
  this.x = x;
  this.y = y;

  let defaultLocation = {
    x: 1,
    y: 2,
  };
  this.default = function () {
    console.log("Default", defaultLocation);
    return defaultLocation;
  };
  Object.defineProperty(this, "defaultLocation", {
    get: function () {
      return defaultLocation;
    },
    set: function (val) {
      if (val.x && val.y) {
        defaultLocation = val;
        return true;
      }
      throw new Error("Abeyyyyy !!");
    },
  });
};
circle = new shape(5, 5);

console.log(circle.defaultLocation);
circle.defaultLocation = {
  x: 3,
  y: 1,
};
console.log(circle.defaultLocation);
