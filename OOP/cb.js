//create a promise to be resolved after 5 seconds  with a callback to say that completed

const func = (value, cb) => {
  return cb(value);
};

const data = new Promise((res, rej) => {
  setTimeout(() => {
    console.log("Inside SetTimeout");
    res(func(5, (x) => x));
  }, 1000);
});

// data.then((data) => console.log(data, "Done"));

console.log("Other Task on queue..");

const dat = async (data) => {
  const value = await data;
  console.log("resolved", value);
  return value;
};
//console.log("Final call", dat(data));

// promise.all

arr = [
  {
    id: 1,
    name: "mahi",
  },
  {
    id: 2,
    name: "piru",
  },
];

arrPromises = arr.map((a) => {
  const data = new Promise((res, rej) => {
    setTimeout(() => {
      res(func(a.name, (x) => x));
    }, 1000);
  });
  return data;
});

Promise.all(arrPromises).then((res) => console.log("RESOLVED", res));

const asyncTry = async () => {
  arrPromises = arr.map((a) => {
    const data = new Promise((res, rej) => {
      setTimeout(() => {
        res(func(a.id, (x) => x));
      }, 1000);
    });
    return data;
  });

  const val = await Promise.all(arrPromises);
  console.log("Async Values", val);
};

asyncTry()