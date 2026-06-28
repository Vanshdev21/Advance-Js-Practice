// Iterator 

// function nextArrayElemnt(arr) {
//     let index = 0;
//     //closure + iterator
//     function next() {
//         if (index >= arr.length) {
//             return {value: undefined, done: true};
//         }
//         const newElement = arr[index++];
//         return {value: newElement, done: false};
//     }
//     return {next} ;
// }

let arr = [1, 2, 3, 4, 5];
// let iterator = nextArrayElemnt(arr);
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
let iterator = arr[Symbol.iterator]();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
