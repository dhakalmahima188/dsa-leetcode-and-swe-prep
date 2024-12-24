const createPet = function (name) {
  // The outer function defines a variable called "name".
  return {
    name,
    setName(name) {
      // The enclosed function also defines a variable called "name".
      console.log({ name });
      name = name; // How do we access the "name" defined by the outer function?
      return name;
    },
  };
};
console.log("1", createPet("cat").setName("dog"));
console.log("1", createPet("cat").name);

const createPet2 = function (petName) {
  // Use a different variable name
  return {
    petName,
    setName(newName) {
      // Use another variable name
      console.log({ petName, newName });
      petName = newName; // Clearly sets the outer variable
      return petName;
    },
  };
};
console.log("2", createPet2("cat").setName("dog"));
console.log("2", createPet2("cat").petName);
