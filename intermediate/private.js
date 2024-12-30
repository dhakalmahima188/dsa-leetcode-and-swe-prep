class Car {
  constructor(name) {
    this.name = name;
  }
  drive() {
    console.log(`Driving ${this.name} of ${this.#privateCC} cc`);
  }
  #privateCC = 100;
}

const merces = new Car("merces");
merces.drive();
console.log(merces.name, merces.privateCC);
