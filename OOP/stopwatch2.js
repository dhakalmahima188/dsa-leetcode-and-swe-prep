// start - > timer value = now
// stop - > timer value = now
// duration - > subtract start and stop
// reset - > all clear

const Stopwatch = function () {
  let currTime = {
      startTime: false,
      endTime: false,
    },
    running = false;
  this.start = function () {
    if (running) throw new Error("Timer already started..");
    currTime.startTime = new Date();
    return currTime.startTime;
  };

  this.stop = function () {
    running = true;
    currTime.endTime = new Date();
    return currTime.endTime;
  };

  this.duration = function () {
    return currTime.endTime - currTime.startTime;
  };

  this.reset = function () {
    console.log("Resetting....", currTime);
    currTime = {
      startTime: false,
      endTime: false,
    };
    return currTime;
  };
};

const sw = new Stopwatch(); 
try {
  console.log(sw.start());
  console.log(sw.stop());
  console.log(sw.duration());
  console.log(sw.reset());
  console.log(sw.start());
  console.log(sw.start());
  console.log(sw.stop());
  console.log(sw.start());
} catch (err) {
  console.log(err.message);
}
