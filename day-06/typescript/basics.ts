
console.log("===== DAY 6: TYPESCRIPT PRACTICE =====");

// 1. Primitive types
let employeeName: string = "Samruddhi";
let employeeAge: number = 21;
let isActive: boolean = true;

// 2. Arrays and objects
let skills: string[] = ["JavaScript", "TypeScript", "React"];

let employee = {
  name: employeeName,
  age: employeeAge,
  active: isActive,
};

// 3. Interface
interface Employee {
  id: number;
  name: string;
  salary: number;
  department?: string; // Optional property
}

const emp1: Employee = {
  id: 1,
  name: "Aarav",
  salary: 45000,
  department: "IT",
};

// 4. Type alias and union
type EmployeeStatus = "Active" | "On Leave" | "Inactive";

let employeeStatus: EmployeeStatus = "Active";
let employeeId: number | string = 101;

// 5. Enum
enum Department {
  IT = "IT",
  HR = "HR",
  Finance = "Finance",
}

const empDepartment: Department = Department.IT;

// 6. Functions with types
function calculateBonus(salary: number): number {
  return salary * 0.10;
}

function greet(name: string): string {
  return `Hello, ${name}!`;
}

// 7. Class
class Manager {
  constructor(
    public name: string,
    public teamSize: number
  ) {}

  introduce(): string {
    return `${this.name} manages ${this.teamSize} employees.`;
  }
}

const manager = new Manager("Priya", 5);

// 8. Generics
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

// 9. Type narrowing and type guard
function displayId(id: number | string): string {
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
