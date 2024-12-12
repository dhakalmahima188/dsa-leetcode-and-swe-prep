// promise resolve after n seconds - use iffe to reolve for different values of n

(function (n) {
  console.log("Iffe function");
  const p1 = new Promise((res, rej) => {
    setTimeout(() => {
      res("Resolved...");
    }, n*1000);
  });
  p1.then((message) => console.log(`${message} after ${n} sec`));
})(2);
