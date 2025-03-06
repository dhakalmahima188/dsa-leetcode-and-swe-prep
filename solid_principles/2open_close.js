// class Animal {
//   constructor(name, walkingType) {
//     this.name = name;
//     this.walkingType = walkingType;
//   }
//   getFamily() {
//     if (this.walkingType == "fly") return `Bird`;
//     else if (this.walkingType == "crawl") return `Reptile`;
//   }
// }

// const rat = new Animal("Snake", "crawl");
// console.log(rat.getFamily());

//if we want to add fish -> ?? class lai modify garnuparcha
//so rather changee

class Animal {
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }
  getFamily() {
    return `${this.type.getFamily()}`;
  }
}

class WalkingType {
  getFamily() {
    return `Error!!`;
  }
}

class Crawl extends WalkingType {
  getFamily() {
    return "Reptile";
  }
}
class Fly extends WalkingType {
  getFamily() {
    return "Bird";
  }
}

const anaconda = new Animal("snake", new Crawl());
console.log(anaconda.getFamily());
