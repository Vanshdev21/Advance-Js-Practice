class Product {
    name;
    price;
    discription;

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

const product1 = new Product();
product1.name = "Laptop";
product1.price = 1000;
product1.discription = "A high-performance laptop for gaming and work.";
console.log(product1);
product1.addToCart();
product1.displayDetails();