// Encapuslation is the process of hiding the internal details of an object and only exposing a public interface to interact with that object. In JavaScript, we can achieve encapsulation using classes and private fields.

class Product {
    #name;
    #price;
    #discription;

    constructor(name, price, discription) {
        this.#name = name;
        this.#price = price;
        this.#discription = discription;
    }

    addToCart() {
        console.log("Product added to cart");
    }
    removeFromCart() {
        console.log("Product removed from cart");
    }
    displayDetails() {
        console.log(`Name: ${this.#name}`);
        console.log(`Price: ${this.#price}`);
        console.log(`Discription: ${this.#discription}`);
    }
}

const product1 = new Product("Laptop", 1000, "A high-performance laptop for gaming and work.");
// Trying to access private fields directly will result in an error
product1.name = "AC"; // Error: Private field '#name' must be declared in an enclosing class
product1.price = 145245; // Error: Private field '#price' must be declared in an enclosing class
product1.discription = "gsaawegtwe"; // Error: Private field '#discription' must be declared in an enclosing class
// Why this update value with encapuslate

console.log(product1);
product1.addToCart();
product1.removeFromCart();
product1.displayDetails();