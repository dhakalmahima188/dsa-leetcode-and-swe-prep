const func = (value, cb) => {
  if (value == 2) cb(null, value + 2);
  else cb(new Error("Failed"));
};

func(1, (error, value) => {
  if (error) {
    console.log("Error throwing from func", error.message);
  } else {
    console.log("value", value);
  }
});
