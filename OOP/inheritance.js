class Vechile {
  constructor(x, y) {
    this.name = x;
    this.wheel = y;
  }
  cost() {
    console.log("This costs", this.wheel * 5);
    return this.wheel * 5;
  }
  run() {
    console.log("Running",this.name)
  }
}

const car = new Vechile("mercedes", 4);
// console.log(car.cost());

class Car extends Vechile {
  constructor(x, y) {
    super(x, 4);
    this.brand = y;
  }
  drive() {
    console.log(
      `I am driving ${this.brand} car with name ${this.name} with ${this.wheel} wheel`
    );
  }
  cost() {
    return super.cost();
  }
  run() {
    super.run()
    console.log("I am running from child")
  }
}

const mercedes = new Car("cyberTruck", "Tesla");
mercedes.drive();
console.log("what?", mercedes.cost());
mercedes.run()
