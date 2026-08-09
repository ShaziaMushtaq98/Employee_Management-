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
  onEdit,
  editingEmployee,
  updateEmployee,
}) {
  return (
    <div className="max-w-5xl mx-auto p-6">

      <DashboardCards employees={employees} />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="my-6">
        <EmployeeForm
          addEmployee={addEmployee}
          editingEmployee={editingEmployee}
          updateEmployee={updateEmployee}
        />
      </div>

      <EmployeeTable
        employees={employees}
        onDelete={onDelete}
        onEdit={onEdit}
      />

    </div>
  );
}

export default Home;