// const shape = function (x, y) {
//  let name  = "john"
//   this.x = x;
//   this.y = y;
//     this.privateFunc = (x) => {
//         console.log("I am private", x);
//         return 'DONE'
//   };
//   this.draw = () => {
//       this.privateFunc(1);
//       console.log("name",name)
//     return this.x * this.y;
//   };
// };
// circle = new shape(5, 5);
// console.log(circle.privateFunc(2), circle.draw());

//make privateFunc un mutable

const shape = function (x, y) {
  let name = "john";
  this.x = x;
  this.y = y;
  let privateFunc = (x) => {
    console.log("I am private", x);
    return "DONE";
  };
  this.draw = () => {
    let closure_var = 5;
    privateFunc(1);
    console.log("closure_var", name, closure_var);
    return this.x * this.y;
  };
};
circle = new shape(5, 5);
// no acces to privateFunc only draw has access wahh
console.log(circle, circle.draw());
