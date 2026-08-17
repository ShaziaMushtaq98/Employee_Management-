import { createSlice } from "@reduxjs/toolkit";
import employeesData from "../data/employees";
const initialState = {
  employees: employeesData,
  search: "",
  departmentFilter: "All",
};
const employeeSlice = createSlice({
  name: "employees",
  initialState,

  reducers: {
    // Add employee
    addEmployee: (state, action) => {
      state.employees.push(action.payload);
    },
    // Delete employee
    deleteEmployee: (state, action) => {
      state.employees = state.employees.filter(
        (employee) => employee.id !== action.payload
      );
    },
    // Update employee
    updateEmployee: (state, action) => {
      const index = state.employees.findIndex(
        (employee) => employee.id === action.payload.id
      );
      if (index !== -1) {
        state.employees[index] = action.payload;
      }
    },
    // Search employees
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    // Filter by department
    setDepartmentFilter: (state, action) => {
      state.departmentFilter = action.payload;
    },
  },
});
export const {
  addEmployee,
  deleteEmployee,
  updateEmployee,
  setSearch,
  setDepartmentFilter,
} = employeeSlice.actions;

export default employeeSlice.reducer;