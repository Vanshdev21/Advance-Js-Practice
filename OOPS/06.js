class User {
    #password;

    constructor(password) {
        this.#password = password;
    }

    checkPassword(pass) {
        return pass === this.#password;
    }
}

const u1 = new User("secret123");
u1.#password = "newpassword"; // Error: Private field '#password' must be declared in an enclosing class
console.log(u1); // undefined
console.log(u1.checkPassword("secret123"));