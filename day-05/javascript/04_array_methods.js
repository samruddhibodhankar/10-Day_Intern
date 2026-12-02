
const employees = [
    { id: 101, name: "Samruddhi", department: "IT", salary: 45000 },
    { id: 102, name: "Priya", department: "HR", salary: 30000 },
    { id: 103, name: "Rahul", department: "IT", salary: 55000 },
    { id: 104, name: "Sneha", department: "Finance", salary: 40000 }
];

// 1. map() - get employee names
const names = employees.map(employee => employee.name);
console.log("Employee Names:", names);

// 2. filter() - find IT employees
const itEmployees = employees.filter(employee => employee.department === "IT");
console.log("IT Employees:", itEmployees);

// 3. reduce() - calculate total salary
const totalSalary = employees.reduce((total, employee) => total + employee.salary, 0);
console.log("Total Salary:", totalSalary);

// 4. find() - find one employee
const foundEmployee = employees.find(employee => employee.id === 103);
console.log("Found Employee:", foundEmployee);

// 5. some() - check if anyone earns above 50000
console.log("Anyone earns above 50000:", employees.some(employee => employee.salary > 50000));

// 6. every() - check if all earn above 20000
console.log("Everyone earns above 20000:", employees.every(employee => employee.salary > 20000));

// 7. sort() - sort by salary, lowest to highest
const sortedEmployees = [...employees].sort((a, b) => a.salary - b.salary);
console.log("Sorted by Salary:", sortedEmployees);
