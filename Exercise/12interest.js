const prompt = require("prompt");

prompt.start();

prompt.get(["principal", "time", "rate"], (err, result) => {
  if (err) {
    console.error(err);
    return;
  }

  const principal = parseFloat(result.principal);
  const time = parseFloat(result.time);
  const rate = parseFloat(result.rate);

  const interest = (principal * time * rate) / 100;

  console.log("Your Annual Interest is:", interest);
});
