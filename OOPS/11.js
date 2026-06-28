class Product{
    #name;
    #price;
    #description;
    #category;

    constructor(builder){
        if (builder.name.length === 0) {
            console.log("Invalid Name");
            return;
        }
        this.#name = builder.name;

        if (builder.price < 0) {
            console.log("Invalid Price");
            return;
        }
        this.#price = builder.price;

        if (builder.description.length === 0) {
            console.log("Invalid Description");
            return;
        }
        this.#description = builder.description;

        if (builder.category.length === 0) {
            console.log("Invalid Category");
            return;
        }
        this.#category = builder.category;
    }

    static get Builder(){
        class Builder{
            constructor(){
                this.name = "";
                this.price = 0;
                this.description = "";
                this.category = "";
            }
            setName(name){
                this.name = name;
                return this;
            }
            setPrice(price){
                this.price = price;
                return this;
            }
            setDescription(description){
                this.description = description;
                return this;
            }
            setCategory(category){
                this.category = category;
                return this;
            }
            build(){
                return new Product(this);
            }
        }
        return Builder;
    }
}

const product = new Product.Builder()
    .setName("Laptop")
    .setPrice(1000)
    .setDescription("A high performance laptop")
    .setCategory("Electronics")
    .build();

console.log(product.name); // Laptop
console.log(product.price); // 1000
console.log(product.description); // A high performance laptop
console.log(product.category); // Electronics

const product1 = new Product.Builder()
    .setName("Laptop")
    .setPrice(-1000)
    .setDescription("A high performance laptop")
    .setCategory("Electronics")
    .build(); // Invalid Price  