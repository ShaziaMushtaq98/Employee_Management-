
import Input from "./Input";
import Button from "./Button";
import { useState, useRef, useEffect } from "react";

function EmployeeForm({
  addEmployee,
  editingEmployee,
  updateEmployee,
}) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");

  const inputRef = useRef(null);

  // When editingEmployee changes,
  // put its data into the form
  useEffect(() => {
    if (editingEmployee) {
      setName(editingEmployee.name);
      setDepartment(editingEmployee.department);
    }
  }, [editingEmployee]);

  // Focus on employee name input
  // when component loads
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit() {
    // Validation
    if (!name.trim() || !department.trim()) {
      alert("Please enter employee name and department.");
      return;
    }

    // Update existing employee
    if (editingEmployee) {
      const updatedEmployee = {
        id: editingEmployee.id,
        name: name.trim(),
        department: department.trim(),
      };

      updateEmployee(updatedEmployee);
    }

    // Add new employee
    else {
      const newEmployee = {
        id: Date.now(),
        name: name.trim(),
        department: department.trim(),
      };

      addEmployee(newEmployee);
    }

    // Clear form
    setName("");
    setDepartment("");
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">

      <h2 className="text-xl font-bold mb-4">
        {editingEmployee
          ? "Update Employee"
          : "Add Employee"}
      </h2>

      <Input
        inputRef={inputRef}
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <Button
        text={
          editingEmployee
            ? "Update Employee"
            : "Add Employee"
        }
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-700"
      />

    </div>
  );
}

export default EmployeeForm;

