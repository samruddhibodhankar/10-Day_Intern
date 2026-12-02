
console.log("1. CALLBACKS");

function processEmployee(name, callback) {
    console.log("Processing employee:", name);
    callback();
}

function showMessage() {
    console.log("Employee processed successfully!");
}

processEmployee("Samruddhi", showMessage);


console.log("\n2. PROMISES");

const employeePromise = new Promise((resolve, reject) => {
    const employeeFound = true;

    if (employeeFound) {
        resolve("Employee data received!");
    } else {
        reject("Employee not found!");
    }
});

employeePromise
    .then(message => {
        console.log(message);
    })
    .catch(error => {
        console.log(error);
    });

console.log("This runs before the Promise result.");