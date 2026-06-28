class Product{
    #name;
    #price;
    #description;
    #category;
    constructor(builder){
       if(builder.name === undefined || builder.price === undefined || builder.description === undefined || builder.category === undefined){
            console.log("Invalid Product Builder");
            return;
        }
        this.#name = builder.name;
        if (builder.price < 0) {
            console.log("Invalid Price");
            return;
        }
        this.#price = builder.price;
        this.#description = builder.description;
        this.#category = builder.category;
    }

    set name(name){
        if (name.length === 0) {
            console.log("Invalid Name");
        } else {
            this.#name = name;
        }
    }

    get name(){
        return this.#name;
    }

    set price(price){
        if (price < 0) {
            console.log("Invalid Price");
        } else {
            this.#price = price;
        }
    }

    get price(){
        return this.#price;
    }

    set description(description){
        if (description.length === 0) {
            console.log("Invalid Description");
        } else {
            this.#description = description;
        }
    }

    get description(){
        return this.#description;
    }

    set category(category){
        if (category.length === 0) {
            console.log("Invalid Category");
        } else {
            this.#category = category;
        }
    }

    get category(){
        return this.#category;
    }
}

const product1 = new Product({
    name: "Laptop",
    price: -1000,
    description: "A high-performance laptop for gaming and work.",
    category: "Electronics"
});

console.log(product1);