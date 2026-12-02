
console.log("1. SCOPE");

const company = "Tech Solutions";

function showEmployee() {
    const employeeName = "Samruddhi";
    console.log("Company:", company);
    console.log("Employee:", employeeName);
}

showEmployee();

// console.log(employeeName); // Uncommenting this causes an error


console.log("\n2. HOISTING");

sayHello();

function sayHello() {
    console.log("Hello from a function!");
}


// console.log(myAge); // Uncommenting this causes an error
let myAge = 21;
console.log("Age:", myAge);


console.log("\n3. CLOSURE");

function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log("Count:", count);
    };
}

const counter = createCounter();

counter();
counter();
counter();
