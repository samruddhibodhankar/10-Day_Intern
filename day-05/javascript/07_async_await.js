
function getEmployee() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 101,
                name: "Samruddhi",
                department: "IT"
            });
        }, 2000);
    });
}

async function displayEmployee() {
    console.log("Fetching employee data...");

    try {
        const employee = await getEmployee();

        console.log("Employee ID:", employee.id);
        console.log("Employee Name:", employee.name);
        console.log("Department:", employee.department);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

displayEmployee();
console.log("Program continues...");
