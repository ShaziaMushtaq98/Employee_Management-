import SearchBar from "../components/SearchBar";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import DashboardCards from "../components/DashboardCards";
function Home({
  search,
  setSearch,
  addEmployee,
  employees,
  onDelete,
}) {
  return (
    <div className="max-w-5xl mx-auto p-6">
        <DashboardCards employees={employees} />
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="my-6">
        <EmployeeForm addEmployee={addEmployee} />
      </div>

      <EmployeeTable
        employees={employees}
        onDelete={onDelete}
      />
    </div>
  );
}

export default Home;