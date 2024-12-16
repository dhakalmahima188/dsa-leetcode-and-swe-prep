// fetch("https://jsonplaceholder.typicode.com/todos").then((data) =>
//   data.json().then((res) => console.log(res.slice(0,5)))
// );

var count = 0;

const delayFetch = async () => {
  count++;
  let data = await fetch("https://jsonplaceholder.typicode.com/todos"),
    parsed = await data.json();
  console.log(parsed.slice(0, 5));
};

setInterval(() => {
  delayFetch();
  console.log("count", count);
}, 5000);
