class User {
    #name;
    constructor(name) {
        this.#name = name;
    }

    get name() {
        return this.#name;
    }

    set name(value) {
        this.#name = value;
    }
}

const u1 = new User("Vansh");

console.log(u1);

u1.name = "Rahul";

console.log(u1.name);