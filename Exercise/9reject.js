
  const pros = new Promise((res, rej) => {
    setTimeout(() => rej(" Rejection on 2 secs : Error!"), 2000);
  }).then((msg) => console.log(msg)).catch (err=>console.log("Error",err))