// Abstract operations are internal algorithms that are used to perform specific tasks in JavaScript. They are not directly accessible to developers, but they are used by the JavaScript engine to implement various features of the language.

// ToBoolean is an abstract operation that converts a value to a boolean. It is used in various contexts, such as in conditional statements and logical operations.
// Example:
console.log(Boolean(0)); // false
console.log(Boolean(1)); // true
console.log(Boolean("")); // false
console.log(Boolean("Hello")); // true

// ToNumber is an abstract operation that converts a value to a number. It is used in various contexts, such as in arithmetic operations and comparisons.
// Example:
console.log(Number("123")); // 123
console.log(Number("abc")); // NaN
console.log(Number(true)); // 1
console.log(Number(false)); // 0

// ToString is an abstract operation that converts a value to a string. It is used in various contexts, such as in string concatenation and template literals.
// Example:
console.log(String(123)); // "123"
console.log(String(true)); // "true"
console.log(String(null)); // "null"
console.log(String(undefined)); // "undefined"

// ToObject is an abstract operation that converts a value to an object. It is used in various contexts, such as in property access and method calls.
// Example:
console.log(Object(123)); // [Number: 123]
console.log(Object("Hello")); // [String: 'Hello']
console.log(Object(true)); // [Boolean: true]
console.log(Object(null)); // TypeError: Cannot convert undefined or null to objecT

//ToPrimitive is an abstract operation that converts an object to a primitive value. It is used in various contexts, such as in property access and method calls.
// Example:
console.log([1, 2, 3].toString()); // "1,2,3"
console.log({a: 1, b: 2}.toString()); // "[object Object]"
console.log(new Date().toString()); // "Wed Jun 12 2024 10:00:00 GMT+0000 (Coordinated Universal Time)"