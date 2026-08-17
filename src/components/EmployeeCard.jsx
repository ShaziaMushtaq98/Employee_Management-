import { Link } from "react-router-dom";
import Button from "./Button";
function EmployeeCard({ employee, onDelete, onEdit }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h3 className="text-lg font-bold">
        {employee.name}
      </h3>
      <p className="text-gray-600 mb-4">
        Department: {employee.department}
      </p>
      <p className="text-gray-600 mb-4">
        Email: {employee.email || "Not provided"}</p>
      <p className="text-gray-600 mb-4">
        Salary: {employee.salary || "Not provided"} </p>
      <div className="flex gap-3">
        <Button
          text="Edit"
          onClick={() => onEdit(employee)}
          className="bg-yellow-500"
        />
        <Link
          to={`/employee/${employee.id}`}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          View
        </Link>
        <Button
          text="Delete"
          onClick={() => onDelete(employee.id)}
          className="bg-red-500"
        />
      </div>
    </div>
  );
}

export default EmployeeCard;