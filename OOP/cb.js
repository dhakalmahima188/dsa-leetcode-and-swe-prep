//create a promise to be resolved after 5 seconds  with a callback to say that completed

const func = (value, cb) => {
  return cb(value);
};

const data = new Promise((res, rej) => {
  setTimeout(() => {
    res(func(5, (x) => x));
  }, 1000);
});

data.then((data) => console.log(data, "Done"));

console.log("Other Task on queue..");
