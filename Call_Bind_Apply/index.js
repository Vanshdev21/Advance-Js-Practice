// Call and Apply ==> Basic Chief
// Bind ==> Advance chief (Send his/her team) ==> Always reture a new function

function cookDish(incrideant, style) {
  return `${this.name} prepare a dish with ${incrideant} in ${style} style`;
}

const sharmaKitch = {
  name: "Vansh",
};
const guptaKitch = {
  name: "Gupta",
};

console.log(cookDish.call(sharmaKitch, "Alooo", "Indian"));
console.log(cookDish.apply(guptaKitch, ["Alooo", "Indian"]));

const xyz = cookDish.bind(sharmaKitch, "Alooo", "Indian");
const asd = cookDish.bind(guptaKitch);

console.log(xyz());
console.log(asd("Alooo", "Indian"));
