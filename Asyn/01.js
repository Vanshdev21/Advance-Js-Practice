function myMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i],i));
  }
  return result;
}

let arr = [2,4,5,6,8];

// let newArr = arr.map((value)=>{
//     return value + 2;
// });

// console.log(newArr);
let newArr = myMap(arr,(value)=>value+2);
console.log(newArr);

function myFilter(arr,cb) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (cb(arr[i],i)) {
            result.push(cb(arr[i]))
        }
    }
    return result;
}

// let newArr2 = arr.filter(value => {
//     if (value % 2 === 0) {
//         return value;
//     }
// })

let newArr2 = myFilter(arr,value => {
    if (value % 2 === 0) {
        return value;
    }
    else{
        return false;
    }
});

console.log(newArr2);
