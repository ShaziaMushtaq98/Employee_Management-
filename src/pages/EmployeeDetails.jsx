import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function EmployeeDetails() {
  const { id } = useParams();

  // Get employees from Redux
  const employees = useSelector(
    (state) => state.employees.employees
  );

  const employee = employees.find(
    (employee) => employee.id.toString() === id
  );

  // Employee not found
  if (!employee) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">
          Employee Not Found
        </h2>

        <Link
          to="/"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back to Employees
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Employee Details
      </h1>

      <div className="bg-white p-6 rounded-lg shadow max-w-lg">

        <h2 className="text-xl font-bold mb-4">
          {employee.name}
        </h2>

        <p className="mb-2">
          <strong>Department:</strong>{" "}
          {employee.department}
        </p>

        <p className="mb-2">
          <strong>Email:</strong>{" "}
          {employee.email || "Not provided"}
        </p>

        <p className="mb-2">
          <strong>Salary:</strong>{" "}
          {employee.salary
            ? employee.salary
            : "Not provided"}
        </p>

        {/* Skills */}
        {employee.skills &&
          employee.skills.length > 0 && (
            <div className="mt-4">
              <strong>Skills:</strong>

              <ul className="list-disc ml-6 mt-2">
                {employee.skills.map(
                  (skill, index) => (
                    <li key={index}>{skill}</li>
                  )
                )}
              </ul>
            </div>
          )}

        <Link
          to="/"
          className="inline-block mt-6 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back to Employees
        </Link>

      </div>
    </div>
  );
}

export default EmployeeDetails;