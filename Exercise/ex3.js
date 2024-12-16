arr = ["joke1", "joke2", "joke3"];

setInterval(() => {
  randomIndex = Math.floor(Math.random() * arr.length);
  console.log(arr[randomIndex]);
}, 2000);
