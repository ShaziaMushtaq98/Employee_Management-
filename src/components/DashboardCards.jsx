function DashboardCards({ employees }) {
  const totalEmployees = employees.length;
  const departments = [
    ...new Set(employees.map(employee => employee.department))
  ];
  const totalDepartments = departments.length;
  const latestEmployee =
    employees.length > 0
      ? employees[employees.length - 1].name
      : "No Employee";
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      <div className="bg-white shadow rounded-lg p-5">
        <h2 className="text-gray-500">
          Total Employees
        </h2>

        <p className="text-3xl font-bold text-blue-600">
          {totalEmployees}
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-5">
        <h2 className="text-gray-500">
          Departments
        </h2>
        <p className="text-3xl font-bold text-green-600">
          {totalDepartments}
        </p>
      </div>
      <div className="bg-white shadow rounded-lg p-5">
        <h2 className="text-gray-500">
          Latest Employee
        </h2>
        <p className="text-xl font-bold">
          {latestEmployee}
        </p>
      </div>
    </div>
  );
}
export default DashboardCards;