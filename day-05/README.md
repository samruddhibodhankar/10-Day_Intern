# Day 5 – JavaScript and Async Programming

## Objective
Learn modern JavaScript fundamentals, array methods, asynchronous programming, modules, APIs, and HTTP methods by building an Employee Dashboard.

## Folder Structure

```text
day-05/
├── javascript/
│   ├── 01_variables_datatypes.js
│   ├── 02_functions.js
│   ├── 03_arrays_objects.js
│   ├── 04_array_methods.js
│   ├── 05_scope_hoisting_closures.js
│   ├── 06_callbacks_promises.js
│   ├── 07_async_await.js
│   ├── 08_modules.js
│   ├── 09_api_fetch.js
│   ├── 10_real_api.js
│   └── 11_http_methods.js
├── employee-dashboard/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## JavaScript Concepts Covered

- Variables, data types, functions, and arrow functions
- Arrays, objects, and array methods
- Scope, hoisting, and closures
- Callbacks, Promises, and async/await
- JSON parsing and error handling
- Fetch API and HTTP methods: GET, POST, PUT, DELETE
- Employee data processing and salary calculations

## Employee Dashboard

### Features

- Load employee data from a public API
- Display employee records in a table
- Search employees by name, email, department, or ID
- Filter employees by department
- Sort employees by name and salary
- View employee details
- Add, edit, and delete employee records
- Display total employees, IT department count, and average salary
- Save employee changes using browser localStorage
- Validate employee information, including email and salary

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- JSONPlaceholder public demo API
- Browser localStorage

## How to Run

1. Open the project folder in Visual Studio Code.
2. Open `employee-dashboard/index.html` using Live Server.
3. Ensure you have an internet connection to load the initial employee data.
4. Use the dashboard to search, filter, sort, add, edit, view, and delete employee records.

## Important Notes

- The initial employee data is fetched from JSONPlaceholder.
- Department and salary values are generated locally for demonstration purposes.
- Employee changes are stored in browser localStorage and remain available in the same browser storage.
- Changes made in the dashboard are not permanently saved to the public API server.
- The JavaScript HTTP method exercises demonstrate API requests using a demo service.

## Learning Outcome

Successfully practised modern JavaScript, asynchronous programming, API integration, data manipulation, and CRUD operations by developing an interactive Employee Dashboard.
