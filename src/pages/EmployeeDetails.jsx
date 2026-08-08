import { useParams, useNavigate } from "react-router-dom";

function EmployeeDetails({ employees }) {
  const { id } = useParams();

  const navigate = useNavigate();

  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {
    return <h2>Employee Not Found</h2>;
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">

      <h2 className="text-2xl font-bold mb-4">
        Employee Details
      </h2>

      <p>
        <strong>ID:</strong> {employee.id}
      </p>

      <p>
        <strong>Name:</strong> {employee.name}
      </p>

      <p>
        <strong>Department:</strong> {employee.department}
      </p>

      <button
        onClick={() => navigate("/")}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-5"
      >
        Back to Home
      </button>

    </div>
  );
}

export default EmployeeDetails;