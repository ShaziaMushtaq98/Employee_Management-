import { Link } from "react-router-dom";
import Button from "./Button";
function EmployeeCard({ employee, onDelete, onEdit }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-5 hover:shadow-xl transition">
      <h2 className="text-xl font-bold">
        {employee.name}
      </h2>

      <p className="text-gray-600 mb-4">
        Department: {employee.department}
      </p>

      <div className="flex gap-3">
        <button
  onClick={() => onEdit(employee)}
  className="bg-yellow-500 text-white px-4 py-2 rounded"
>
  Edit
</button>
        <Link
          to={`/employee/${employee.id}`}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          View
        </Link>

        <Button
  onClick={() => onDelete(employee.id)}
  className="bg-red-500 text-white px-3 py-2 rounded mt-3"
>
  Delete
</Button>
      </div>
    </div>
  );
}

export default EmployeeCard;