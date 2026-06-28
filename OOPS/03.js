class Product {
    name;
    price;
    discription;

    constructor(name, price, discription) {
        this.name = name;
        this.price = price;
        this.discription = discription;

        // return this; // Return the instance of the class
        return {x: 10, y: 20}; // Return a different object
    }

    addToCart() {
        console.log("Product added to cart");
    }
    removeFromCart() {
        console.log("Product removed from cart");
    }
    displayDetails() {
        console.log(`Name: ${this.name}`);
        console.log(`Price: ${this.price}`);
        console.log(`Discription: ${this.discription}`);
    }
}

const product1 = new Product("Laptop", 1000, "A high-performance laptop for gaming and work.");
console.log(product1);
product1.addToCart();
product1.displayDetails();