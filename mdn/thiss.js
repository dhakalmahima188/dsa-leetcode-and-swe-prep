function func1(age) {
  this.age = age;
  this.grow = function grow() {
    console.log({ age });
  };
  setInterval(() => {
    age++;
    console.log("Age", age);
  }, 1000);
}
f1 = new func1(12);
