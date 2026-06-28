function Product(n, p, d) {
    this.name = n;
    this.price = p;
    this.discription = d;
    this.addToCart = function() {
        console.log("Product added to cart");
    }
    this.removeFromCart = function() {
        console.log("Product removed from cart");
    }
    this.displayDetails = function() {
        console.log(`Name: ${this.name}`);
        console.log(`Price: ${this.price}`);
        console.log(`Discription: ${this.discription}`);
    }
}

const product1 = new Product("Laptop", 1000, "A high-performance laptop for gaming and work.");
console.log(product1);
product1.addToCart();
product1.displayDetails();