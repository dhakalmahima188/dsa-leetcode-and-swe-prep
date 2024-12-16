arr = ["S", "W", "G"];
randomIndex = Math.floor(Math.random() * arr.length);
console.log(arr[randomIndex]);
input = prompt("Enter S , W, G");
if (arr[randomIndex] == input) {
  console.log("You win");
} else {
  console.log("sorry next time", arr[randomIndex], input);
}
