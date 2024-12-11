// start - > timer value = now
// stop - > timer value = now
// duration - > subtract start and stop
// reset - > all clear

const Stopwatch = function () {
  let currTime = {
    startTime: 1,
    endTime: 2,
  };
  Object.defineProperty(this, "start", {
    get: function () {
      console.log("currTime", currTime);
      currTime.startTime = new Date();
      return currTime.startTime;
    },
  });
  Object.defineProperty(this, "stop", {
    get: function () {
      currTime.endTime = new Date();
      return currTime.endTime;
    },
  });

  this.duration = function () {
    return currTime.endTime - currTime.startTime;
  };
  this.reset = function () {
    console.log("Resetting....", currTime);
    currTime = {
      startTime: null,
      endTime: null,
    };
    return currTime;
  };
};

const sw = new Stopwatch();

console.log(sw.start);
setTimeout(() => {
    sw.stop;
    console.log(sw.duration());
    console.log(sw.reset());
},2000)

