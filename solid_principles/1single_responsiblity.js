class Animal {
  constructor(name, speed, height) {
    this.name = name;
    this.speed = speed;
    this.height = height;
  }
  getName() {
    return `Name is ${this.name}`;
  }
  getSpeed() {
    return `${this.name} runs in ${this.speed}`;
  }
  getHeight() {
    return `${this.name} height is ${this.height}`;
  }
}
const dog = new Animal("dog", 50, 5);
console.log(dog.getName(), dog.getSpeed(), dog.getHeight());


//solution
class Speed {
  constructor(name, speed) {
    this.name = name;
    this.speed = speed;
  }
  getSpeed() {
    return `${this.name} runs in ${this.speed}`;
  }
}

const dogSpeed = new Speed("Sherlock", 20);
console.log(dogSpeed.getSpeed());
