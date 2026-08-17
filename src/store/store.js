import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./employeeSlice";
const savedEmployees = localStorage.getItem("employees");
const preloadedState = savedEmployees
  ? {
      employees: {
        employees: JSON.parse(savedEmployees),
      },
    }
  : undefined;
const store = configureStore({
  reducer: {
    employees: employeeReducer,
  },
  preloadedState,
});
// Save Redux employees to localStorage
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem(
    "employees",
    JSON.stringify(state.employees.employees)
  );
});

export default store;