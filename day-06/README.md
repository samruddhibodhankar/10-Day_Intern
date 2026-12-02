# Day 6 — TypeScript & React

## Objective
Learn TypeScript fundamentals and develop a component-based Employee Management Dashboard using React and TypeScript.

## Project Structure
```text
day-06/
├── typescript/
│   ├── basics.ts
│   └── dist/
├── react-app/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── hooks/
│   │   └── types/
│   └── package.json
└── README.md
```

## TypeScript Practice
The `basics.ts` file covers:
- Primitive types, arrays and objects
- Interfaces and optional properties
- Type aliases and union types
- Enums
- Typed functions
- Classes
- Generics
- Type narrowing and type guards

## React Employee Dashboard
The dashboard fetches sample employee data from JSONPlaceholder and displays employee information.

### Features
- View employee list and details
- Search employees by name or email
- Filter by department
- Sort by name or salary
- Add new employees
- Edit employee name and salary
- Delete employees
- Display total employees, average monthly salary and department count
- Basic input validation and API error handling

### Technologies
- React
- TypeScript
- Vite
- HTML and CSS
- JSONPlaceholder API

## How to Run

### Run the React application
```bash
cd day-06/react-app
npm install
npm run dev
```

Open the local URL shown in the terminal.

### Compile and run TypeScript practice
From the `day-06/typescript` directory, run:
```powershell
..\react-app\node_modules\.bin\tsc.cmd basics.ts --target ES2020 --module commonjs --outDir dist
node dist\basics.js
```

## Notes
Employee names and email addresses are fetched from JSONPlaceholder. Department and salary values are demonstration data. Employee changes are stored in application state and are not permanently saved to a backend.

## Learning Outcome
Practiced TypeScript fundamentals, React components and state, API integration, event handling, filtering, sorting, CRUD operations and basic form validation.
