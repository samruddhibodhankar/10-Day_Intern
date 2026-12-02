
const employees = [
    { id: 101, name: "Samruddhi", department: "IT", salary: 45000 },
    { id: 102, name: "Priya", department: "HR", salary: 30000 },
    { id: 103, name: "Rahul", department: "IT", salary: 55000 }
];

function getEmployeeNames() {
    return employees.map(employee => employee.name);
}

function findEmployee(id) {
    return employees.find(employee => employee.id === id);
}

function getTotalSalary() {
    return employees.reduce((total, employee) => total + employee.salary, 0);
}

console.log("Employee Names:", getEmployeeNames());
console.log("Search Result:", findEmployee(102));
console.log("Total Salary:", getTotalSalary());
