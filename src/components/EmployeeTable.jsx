import EmployeeCard from "./EmployeeCard";

function EmployeeTable({ employees, onDelete, onEdit }){
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {employees.map((employee) => (
        <EmployeeCard
key={employee.id}
employee={employee}
onDelete={onDelete}
onEdit={onEdit}
/>
      ))}
    </div>
  );
}
export default EmployeeTable;