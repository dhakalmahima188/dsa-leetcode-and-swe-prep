let x = 5; //primitive
let y = {
  a: 5,
}; //ref
function increment(x, y) {
  x++;
  y.a++;
  y.name = "mahima";
}
increment(x, y);
console.log(x, y); //only refrences change
