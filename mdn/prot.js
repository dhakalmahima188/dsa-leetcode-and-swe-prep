//prototypical inheritance

function Vehicle() {
  this.drive = () => console.log("Driving..");
}
const myvec = new Vehicle();
Vehicle.prototype.engine = () => console.log("Start...");
Vehicle.prototype.launch = () => console.log("Launching...");
myvec.engine();
myvec.drive();

function Car(name) {
  this.name = name;
  this.horn = () => console.log("Beep");
}
Car.prototype = Object.create(Vehicle.prototype);
console.log(Car, Car.prototype);
Car.prototype.constructor = Car;
const merces = new Car("merces");
console.log(merces.name);
merces.horn();
merces.engine();
merces.launch();
// merces.drive() doesnt work, not in prototype
