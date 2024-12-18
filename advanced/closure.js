//mdn
const closure = (name) => {
  const func = () => {
    console.log({ name });
    return `Hey ${name}`;
  };
  return func();
};

console.log(closure("MDN"));

// surname insert

const closure2 = (surname) => {
  const surnameInsert = (name) => {
    return `Heyy ${name} ${surname}`;
  };
  return surnameInsert;
};
const c1 = closure2("Dhakal");
console.log(c1("Mahima"));
console.log(c1("Manish"));

const elem = document.getElementById("welcome");
const inc = document.getElementById("inc");
const dec = document.getElementById("dec");
const counter = document.getElementById("counter");
document.getElementById("val").innerHTML = "0";

elem.style.color = "red";

const changeSize = (size) => {
  const changeBy = () => {
    elem.style.fontSize = `${size}px`;
  };
  return changeBy;
};
const incSize = changeSize(50);
const decSize = changeSize(5);

inc.addEventListener("click", incSize);
dec.addEventListener("click", decSize);

const countMe = () => {
  let count = 0;
  console.log("outerBlock", count);
  const inc = () => {
    count += 1;
    console.log("innerBlock", count);
    document.getElementById("val").innerHTML = count;
  };
  return inc;
};
counter.addEventListener("click", countMe()); 


const countMe2 = () => {
  let count = 0;
  console.log("OuterBlock", count);
  const inc = () => {
    count += 1;
    console.log({ count });
  };

  return inc;
};

c1 = countMe2();
c1();
c1();
c1();

