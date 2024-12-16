doc = document.getElementById("check");
console.dir(doc);

btn1 = document.getElementById("btn1");
btn2 = document.getElementById("btn2");
btn3 = document.getElementById("btn3");

btn1.addEventListener("click", (x) => {
  console.log(x.clientX, x.clientY);
  alert(`Button1 Clicked in cordinate ${x.clientX}, ${x.clientY}`);
});
btn2.addEventListener("click", () => {
  alert("Button2 Clicked");
});
btn3.addEventListener("click", () => {
  alert("Button3 Clicked");
});

document.getElementById("myButton").addEventListener("click", function (event) {
  console.log(
    "Button clicked!",
    event.type,
    event.target,
    event.pageX,
    event.pageY
  );

  event.preventDefault();
});
