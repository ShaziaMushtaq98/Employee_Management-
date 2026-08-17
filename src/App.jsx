import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import EmployeeDetails from "./pages/EmployeeDetails";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
function App() {
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Routes>
          <Route
    path="/login"
    element={<Login />}
  />
        {/* Home Page */}
        <Route
          path="/"
          element={
            <Home
              search={search}
              setSearch={setSearch}
              editingEmployee={editingEmployee}
              setEditingEmployee={setEditingEmployee}
            />
          }
        />
        {/* Employee Details */}
        <Route
          path="/employee/:id"
          element={<EmployeeDetails />}
        />
        {/* 404 Page */}
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </div>
  );
}

export default App;