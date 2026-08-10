import { Link } from "react-router-dom";
import Button from "./Button";

function EmployeeCard({ employee, onDelete, onEdit }) {
  return (
    <div className="bg-white shadow p-5 rounded-lg mb-4">
      <h2 className="text-xl font-bold mb-2">
        {employee.name}
      </h2>

      <p className="text-gray-600 mb-4">
        Department: {employee.department}
      </p>

      <div className="flex gap-3">
        <Button
          text="Edit"
          onClick={() => onEdit(employee)}
          className="bg-yellow-500"
        />

        <Link
          to={`/employee/${employee.id}`}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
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