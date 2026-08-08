import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import Home from "./pages/Home";
import EmployeeDetails from "./pages/EmployeeDetails";
import NotFound from "./pages/NotFound";
import employeesData from "./data/employees";
function App() {
  // Employees State
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");

    return savedEmployees
      ? JSON.parse(savedEmployees)
      : employeesData;
  });

  // Search State
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Add employee
  function addEmployee(newEmployee) {
    setEmployees([...employees, newEmployee]);
  }

  // Delete employee
  function deleteEmployee(id) {
    const updatedEmployees = employees.filter(
      (employee) => employee.id !== id
    );

    setEmployees(updatedEmployees);
  }
  // edit 
function editEmployee(employee) {
  setEditingEmployee(employee);
}
function updateEmployee(updatedEmployee) {

  const updatedEmployees = employees.map((employee) =>
    employee.id === updatedEmployee.id
      ? updatedEmployee
      : employee
  );

  setEmployees(updatedEmployees);
  setEditingEmployee(null);
}
  // Save Employees to Local Storage
  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  // NEW - Cleanup Example
  useEffect(() => {
    function handleResize() {
      console.log("Window Width:", window.innerWidth);
    }

    // Add Event Listener
    window.addEventListener("resize", handleResize);
    // Cleanup Function
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Search Employees
  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
           <Home
search={search}
setSearch={setSearch}
addEmployee={addEmployee}
employees={filteredEmployees}
onDelete={deleteEmployee}
onEdit={editEmployee}
editingEmployee={editingEmployee}
updateEmployee={updateEmployee}
/>
          }
        />

        {/* Employee Details */}
        <Route
          path="/employee/:id"
          element={<EmployeeDetails employees={employees} />}
        />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
export default App;