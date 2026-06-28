class Product{
    #name;
    #price;
    #discription;
    constructor(name,price,discription){
        this.#name = name,
        this.#price = price,
        this.#discription = discription
    }

    setName(name){
        if (name.length === 0 ) {
            console.log("Invalide Name");
        } else {
            this.#name = name;
        }
    }

    setPrice(price){
        if (price < 0) {
            console.log("Invalide Price");
        } else {
            this.#price = price;
        }
    }

    setDiscription(discription){
        if (discription.length === 0) {
            console.log("Invalide Discription");
        } else {
            this.#discription = discription;
        }
    }

    getName(){
        return this.#name;
    }

    getPrice(){
        return this.#price;
    }

    getDiscription(){
        return this.#discription;
    }
}

const p1 = new Product("Laptop", 50000, "Gaming Laptop");
console.log(p1);
console.log(p1.getName()); // Laptop
console.log(p1.getPrice()); // 50000

p1.setPrice(60000);

console.log(p1.getPrice()); // 60000