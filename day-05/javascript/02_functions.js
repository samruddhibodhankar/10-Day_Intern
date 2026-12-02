// 1. Normal function
function greetEmployee(name) {
    console.log("Welcome to the company, " + name);
}

greetEmployee("Samruddhi");
greetEmployee("Priya");

// 2. Function to calculate annual salary
function calculateAnnualSalary(monthlySalary) {
    return monthlySalary * 12;
}

console.log("Annual Salary:", calculateAnnualSalary(25000));

// 3. Arrow function
const showDepartment = (department) => {
    console.log("Department:", department);
};

showDepartment("Information Technology");