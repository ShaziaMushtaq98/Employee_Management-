import Input from "./Input";
import { useState, useRef, useEffect } from "react";
import Button from "./Button";

function EmployeeForm({
addEmployee,
editingEmployee,
updateEmployee
})
 {
  
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  useEffect(() => {

if(editingEmployee){

setName(editingEmployee.name);

setDepartment(editingEmployee.department);

}

},[editingEmployee]);
  const inputRef = useRef(null);
  useEffect(() => {
  inputRef.current.focus();
}, []);
function handleSubmit() {
  // Validation
  if (!name.trim() || !department.trim()) {
    return;
  }

  // Edit existing employee
  if (editingEmployee) {
    const updatedEmployee = {
      id: editingEmployee.id,
      name: name,
      department: department,
    };

    updateEmployee(updatedEmployee);
  } 
  // Add new employee
  else {
    const newEmployee = {
      id: Date.now(),
      name: name,
      department: department,
    };

    addEmployee(newEmployee);
  }

  setName("");
  setDepartment("");
}
  return (
    <div className="bg-white shadow p-5 rounded-lg mb-5">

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
  onClick={handleSubmit}
  className="bg-blue-600 text-white px-4 py-2 rounded"
>
  {editingEmployee ? "Update Employee" : "Add Employee"}
</Button>
    </div>
  );
}

export default EmployeeForm;