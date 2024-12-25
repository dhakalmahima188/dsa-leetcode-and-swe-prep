const iterator = (start = 0, end = Infinity, step = 1) => {
  let indexCount = start;
  const rangeIterator = {
    next() {
      let result;
      if (indexCount < end) {
        indexCount += step;
        result = {
          value: indexCount,
          done: false,
        };
        return result;
      }
      return {
        value: indexCount,
        done: true,
      };
    },
  };
  return rangeIterator;
};

const myIterator = iterator(3, 8, 1);
let iter = myIterator.next();

while (!iter.done) {
  console.log(iter);
  iter = myIterator.next();
}
