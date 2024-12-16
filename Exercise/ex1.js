
//guessing number
const val = 5;
var count = 0;
while (count < 5) {
  a = prompt("Enter the number");
  if (a == 5) {
    console.log("You guessed Right");

    break;
  } else {
      console.log("Try again..",count);
      count++
  }
}
console.log("you reached max time..");
