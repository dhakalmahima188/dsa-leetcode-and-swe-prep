


const countMe = () => {
  let count = 0;
  console.log("OuterBlock", count);
  const inc = () => {
    count += 1;
    console.log({ count });
  };

  return inc;
};


c1 = countMe();
c1();
c1();
c1();




