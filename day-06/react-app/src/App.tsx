
import { useEffect, useState } from 'react'
import './App.css'

interface Employee {
  id: number
  name: string
  email: string
  department: string
  salary: number
}

const departments = ['IT', 'HR', 'Finance', 'Marketing']

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All')
  const [sort, setSort] = useState('name')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState<Employee | null>(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) throw new Error('Could not load employees')
        return response.json()
      })
      .then((data: { id: number; name: string; email: string }[]) => {
        setEmployees(data.map((person, index) => ({
          id: person.id,
          name: person.name,
          email: person.email,
          department: departments[index % departments.length],
          salary: 25000 + index * 5000,
        })))
      })
      .catch(() => setError('Unable to load employees. Check your internet connection.'))
      .finally(() => setLoading(false))
  }, [])

  const filteredEmployees = employees
    .filter(employee =>
      `${employee.name} ${employee.email}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter(employee =>
      department === 'All' || employee.department === department
    )
    .sort((a, b) =>
      sort === 'salary'
        ? b.salary - a.salary
        : a.name.localeCompare(b.name)
    )

  const averageSalary = employees.length
    ? employees.reduce((total, employee) => total + employee.salary, 0) / employees.length
    : 0

  function addEmployee() {
    const name = prompt('Enter employee name:')?.trim()
    if (!name) return

    const email = prompt('Enter employee email:')?.trim()
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      alert('Please enter a valid email address.')
      return
    }

    const salaryInput = prompt('Enter monthly salary:')
    const salary = Number(salaryInput)
    if (!salaryInput || !Number.isFinite(salary) || salary <= 0) {
      alert('Salary must be a positive number.')
      return
    }

    const newEmployee: Employee = {
      id: Date.now(),
      name,
      email,
      salary,
      department: departments[employees.length % departments.length],
    }
    setEmployees(previous => [...previous, newEmployee])
  }

  function editEmployee(employee: Employee) {
    const name = prompt('Employee name:', employee.name)?.trim()
    if (!name) return

    const salaryInput = prompt('Monthly salary:', String(employee.salary))
    if (salaryInput === null) return
    const salary = Number(salaryInput)

    if (!Number.isFinite(salary) || salary <= 0) {
      alert('Enter a valid positive salary.')
      return
    }

    setEmployees(previous => previous.map(item =>
      item.id === employee.id ? { ...item, name, salary } : item
    ))
    setSelected(null)
  }

  function deleteEmployee(id: number) {
    if (!confirm('Are you sure you want to delete this employee?')) return
    setEmployees(previous => previous.filter(employee => employee.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <p className="eyebrow">EMPLOYEE PORTAL</p>
          <h1>People Dashboard</h1>
          <p className="subtitle">Manage your team in one place.</p>
        </div>
        <button className="primary" onClick={addEmployee}>+ Add Employee</button>
      </header>

      <section className="stats">
        <article className="stat-card">
          <span>Total Employees</span>
          <strong>{employees.length}</strong>
        </article>
        <article className="stat-card">
          <span>Average Monthly Salary</span>
          <strong>₹{Math.round(averageSalary).toLocaleString('en-IN')}</strong>
        </article>
        <article className="stat-card">
          <span>Departments</span>
          <strong>{new Set(employees.map(e => e.department)).size}</strong>
        </article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Team Members</h2>
            <p className="subtitle">{filteredEmployees.length} employees shown</p>
          </div>
        </div>

        <div className="filters">
          <input
            aria-label="Search employees"
            placeholder="Search by name or email..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
          <select
            aria-label="Filter department"
            value={department}
            onChange={event => setDepartment(event.target.value)}
          >
            <option value="All">All departments</option>
            {departments.map(item => <option key={item}>{item}</option>)}
          </select>
          <select
            aria-label="Sort employees"
            value={sort}
            onChange={event => setSort(event.target.value)}
          >
            <option value="name">Sort by name</option>
            <option value="salary">Highest salary first</option>
          </select>
        </div>

        {loading && <p className="message">Loading employees...</p>}
        {error && <p className="message error">{error}</p>}

        {!loading && !error && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Monthly Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map(employee => (
                  <tr key={employee.id}>
                    <td>
                      <strong>{employee.name}</strong>
                      <span className="email">{employee.email}</span>
                    </td>
                    <td><span className="department-tag">{employee.department}</span></td>
                    <td>₹{employee.salary.toLocaleString('en-IN')}</td>
                    <td className="actions">
                      <button onClick={() => setSelected(employee)}>View</button>
                      <button onClick={() => editEmployee(employee)}>Edit</button>
                      <button className="delete" onClick={() => deleteEmployee(employee.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {filteredEmployees.length === 0 && (
                  <tr><td colSpan={4}>No employees found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selected && (
        <section className="panel details">
          <button className="close" onClick={() => setSelected(null)}>✕ Close</button>
          <h2>Employee Details</h2>
          <p><strong>Name:</strong> {selected.name}</p>
          <p><strong>Email:</strong> {selected.email}</p>
          <p><strong>Department:</strong> {selected.department}</p>
          <p><strong>Monthly Salary:</strong> ₹{selected.salary.toLocaleString('en-IN')}</p>
        </section>
      )}
    </main>
  )
}

export default App
