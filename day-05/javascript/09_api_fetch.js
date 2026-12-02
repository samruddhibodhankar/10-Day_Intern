
const employeesJSON = `[
    {
        "id": 101,
        "name": "Samruddhi",
        "department": "IT",
        "salary": 45000
    },
    {
        "id": 102,
        "name": "Priya",
        "department": "HR",
        "salary": 30000
    },
    {
        "id": 103,
        "name": "Rahul",
        "department": "Finance",
        "salary": 55000
    }
]`;

async function loadEmployees() {
    try {
        const employees = JSON.parse(employeesJSON);

        console.log("Employee data loaded successfully!");

        employees.forEach(employee => {
            console.log(
                `${employee.id} - ${employee.name} - ${employee.department} - ₹${employee.salary}`
            );
        });

        const totalSalary = employees.reduce(
            (total, employee) => total + employee.salary,
            0
        );

        console.log("Total Salary:", `₹${totalSalary}`);
    } catch (error) {
        console.log("Failed to load employee data:", error.message);
    }
}

loadEmployees();
