//mdn
const closure = (name) => {
  const func = () => {
    console.log({ name });
    return `Hey ${name}`;
  };
  return func();
};

console.log(closure("harry"));
