function ownObjectSeal(obj) {
    let keys = Object.keys(obj);
    for (let i = 0; i < keys; i++) {
        Object.defineProperty(obj,keys[i],{configurable: false});
    }
    Object.preventExtensions(obj);
}

let obj = {
    name : "Vansh",
    age: 18
}

ownObjectSeal(obj);

obj.name = "Anvi";
delete obj.age;

console.log(obj);
