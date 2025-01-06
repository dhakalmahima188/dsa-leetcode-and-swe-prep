const box1 = {
  id: 1,
  getValue() {
    return this.id;
  },
};
const box2 = {
  id: 2,
  getValue() {
    return this.id;
  },
};
console.log(box1.getValue(),box2.getValue());

const boxPrototype = {
    getPlusTwo() {
        return this.value+2
  }
}; 

const boxes = [
    { value: 5, __proto__: boxPrototype },
    { value: 4, __proto__: boxPrototype }
    
]
console.log(boxes[1].getPlusTwo())
