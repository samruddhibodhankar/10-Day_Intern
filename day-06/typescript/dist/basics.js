"use strict";
console.log("===== DAY 6: TYPESCRIPT PRACTICE =====");
// 1. Primitive types
let employeeName = "Samruddhi";
let employeeAge = 21;
let isActive = true;
// 2. Arrays and objects
let skills = ["JavaScript", "TypeScript", "React"];
let employee = {
    name: employeeName,
    age: employeeAge,
    active: isActive,
};
const emp1 = {
    id: 1,
    name: "Aarav",
    salary: 45000,
    department: "IT",
};
let employeeStatus = "Active";
let employeeId = 101;
// 5. Enum
var Department;
(function (Department) {
    Department["IT"] = "IT";
    Department["HR"] = "HR";
    Department["Finance"] = "Finance";
})(Department || (Department = {}));
const empDepartment = Department.IT;
// 6. Functions with types
function calculateBonus(salary) {
    return salary * 0.10;
}
function greet(name) {
    return `Hello, ${name}!`;
}
// 7. Class
class Manager {
    constructor(name, teamSize) {
        this.name = name;
        this.teamSize = teamSize;
    }
    introduce() {
        return `${this.name} manages ${this.teamSize} employees.`;
    }
}
const manager = new Manager("Priya", 5);
// 8. Generics
function getFirst(items) {
    return items[0];
}
// 9. Type narrowing and type guard
function displayId(id) {
    if (typeof id === "number") {
        return `Numeric ID: ${id}`;
    }
    return `Text ID: ${id}`;
}
// 10. Run examples
console.log("Employee:", employee);
console.log("Skills:", skills);
console.log("Employee record:", emp1);
console.log("Status:", employeeStatus);
console.log("Employee ID:", employeeId);
console.log("Department:", empDepartment);
console.log("Bonus:", calculateBonus(emp1.salary));
console.log(greet(employeeName));
console.log(manager.introduce());
console.log("First skill:", getFirst(skills));
console.log(displayId(101));
console.log(displayId("EMP-101"));
