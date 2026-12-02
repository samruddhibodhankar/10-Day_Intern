// 1. Array: stores multiple values
const departments = ["IT", "HR", "Finance"];

console.log("Departments:", departments);
console.log("First department:", departments[0]);

// 2. Object: stores information about one employee
const employee = {
    id: 101,
    name: "Samruddhi",
    department: "IT",
    salary: 25000
};

console.log("Employee:", employee);
console.log("Employee name:", employee.name);
console.log("Employee salary:", employee.salary);

// 3. Array of objects: stores multiple employees
const employees = [
    { id: 101, name: "Samruddhi", department: "IT", salary: 25000 },
    { id: 102, name: "Priya", department: "HR", salary: 30000 },
    { id: 103, name: "Rahul", department: "Finance", salary: 28000 }
];

console.log("All employees:", employees);
console.log("Second employee:", employees[1].name);