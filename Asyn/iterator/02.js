// Generator function to create an iterator for an array

function* nextArrayElement(arr) {
    yield* arr; // Yield each element of the array
}

let arr = [1, 2, 3, 4, 5];
let iterator = nextArrayElement(arr);

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next()); // This will return { value: undefined, done: true } since the iterator is exhausted