console.log("Start");
setTimeout(() => {
  console.log("O second display");
}, 0);
// const promisee = new Promise((resolve, reject) => {
//   try {
//     fetch("https://jsonplaceholder.typicode.com/todos/1").then((data) =>
//       data.json().then((jsonn) => resolve(console.log("Resolved", jsonn)))
//     );
//   } catch (err) {
//     reject(err);
//   }
// });
Promise.resolve().then(()=>console.log("Resolved!!"))
console.log("End");
