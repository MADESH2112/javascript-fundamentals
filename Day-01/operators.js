// 1. Arithmetic Operators
let a = 15;
let b = 4;
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Remainder:", a % b);
console.log("Power:", a ** b);

// 2. Assignment Operators
let score = 50;
score += 10;
score -= 5;
score *= 2;
console.log("Final Score:", score);

// 3. Comparison Operators
let x = 20;
let y = "20";
console.log(x == y);
console.log(x === y);
console.log(x !== y);
console.log(x > 10);
console.log(y < 25);

// 4. Logical Operators
let age = 20;
let hasID = true;
console.log(age >= 18 && hasID);
console.log(age < 18 || hasID);
console.log(!hasID);

// 5. Increment & Decrement
let count = 5;
console.log(count++);
console.log(++count);
console.log(count--);
console.log(--count);

// 6. Ternary Operator
let mark = 75;
let result = mark >= 50 ? "Pass" : "Fail";
console.log("Result:", result);

// 7. Combined Operators Challenge
let price = 1000;
let discount = 200;
let quantity = 3;
let total = (price - discount) * quantity;
console.log("Total Amount:", total);

// 8. Logical + Comparison
let temperature = 30;
console.log(temperature >= 25 && temperature <= 35);