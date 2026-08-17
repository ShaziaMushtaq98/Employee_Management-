import { useSelector, useDispatch } from "react-redux";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import DashboardCards from "../components/DashboardCards";
import SearchBar from "../components/SearchBar";
import {
  deleteEmployee,
  setSearch,
  setDepartmentFilter,
} from "../store/employeeSlice";
function Home({
  editingEmployee,
  setEditingEmployee,
}) {
  const dispatch = useDispatch();
  // Get Redux state safely
  const reduxState = useSelector(
    (state) => state.employees
  );
  const employees = reduxState?.employees || [];
  const search = reduxState?.search || "";
  const departmentFilter =
    reduxState?.departmentFilter || "All";
  // Get unique departments
  const departments = [
    "All",
    ...new Set(
      employees
        .map((employee) => employee?.department)
        .filter(Boolean)
    ),
  ];

  // Search  Filter
  const filteredEmployees = employees.filter(
    (employee) => {
      const employeeName = employee?.name || "";
      const employeeDepartment =
        employee?.department || "";

      const matchesSearch = employeeName
        .toLowerCase()
        .includes(
          String(search || "").toLowerCase()
        );

      const matchesDepartment =
        departmentFilter === "All" ||
        employeeDepartment === departmentFilter;

      return (
        matchesSearch &&
        matchesDepartment
      );
    }
  );

  // Delete employee
  function handleDelete(id) {
    dispatch(deleteEmployee(id));
  }

  // Edit employee
  function handleEdit(employee) {
    setEditingEmployee(employee);
  }

  return (
    <div className="p-6">

      {/* Dashboard Cards */}
      <DashboardCards
        employees={employees}
      />

      {/* Search */}
      <SearchBar
        search={search}
        setSearch={(value) =>
          dispatch(setSearch(value))
        }
      />

      {/* Department Filter */}
      <div className="mb-6">

        <label
          htmlFor="departmentFilter"
          className="block mb-2 font-semibold"
        >
          Department
        </label>

        <select
          id="departmentFilter"
          value={departmentFilter}
          onChange={(e) =>
            dispatch(
              setDepartmentFilter(
                e.target.value
              )
            )
          }
          className="border border-gray-300 rounded-lg px-4 py-2"
        >
          {departments.map(
            (department) => (
              <option
                key={department}
                value={department}
              >
                {department === "All"
                  ? "All Departments"
                  : department}
              </option>
            )
          )}
        </select>
      </div>
      {/* Employee Form */}
      <div className="my-6">
        <EmployeeForm
          editingEmployee={editingEmployee}
          setEditingEmployee={
            setEditingEmployee
          }
        />
      </div>
      {/* Employee Table */}
      <EmployeeTable
        employees={filteredEmployees}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default Home;