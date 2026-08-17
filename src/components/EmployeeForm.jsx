import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

import Input from "./Input";
import Button from "./Button";

import {
  addEmployee,
  updateEmployee,
} from "../store/employeeSlice";

function EmployeeForm({ editingEmployee, setEditingEmployee }) {
  const dispatch = useDispatch();

  // Dynamic skills
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      department: "",
      email: "",
      salary: "",
    },
  });

  // Load employee data when editing
  useEffect(() => {
    if (editingEmployee) {
      reset({
        name: editingEmployee.name,
        department: editingEmployee.department,
        email: editingEmployee.email || "",
        salary: editingEmployee.salary || "",
      });

      setSkills(editingEmployee.skills || []);
    } else {
      reset({
        name: "",
        department: "",
        email: "",
        salary: "",
      });

      setSkills([]);
    }
  }, [editingEmployee, reset]);

  // Add a skill
  function addSkill() {
    if (!skillInput.trim()) {
      return;
    }

    setSkills([...skills, skillInput.trim()]);
    setSkillInput("");
  }

  // Remove a skill
  function removeSkill(index) {
    setSkills(
      skills.filter((_, i) => i !== index)
    );
  }

  // Submit form
  function onSubmit(data) {
    if (editingEmployee) {
      // Update employee
      dispatch(
        updateEmployee({
          id: editingEmployee.id,
          name: data.name,
          department: data.department,
          email: data.email,
          salary: Number(data.salary),
          skills: skills,
        })
      );

      setEditingEmployee(null);
    } else {
      // Add employee
      dispatch(
        addEmployee({
          id: Date.now(),
          name: data.name,
          department: data.department,
          email: data.email,
          salary: Number(data.salary),
          skills: skills,
        })
      );
    }

    // Clear form
    reset({
      name: "",
      department: "",
      email: "",
      salary: "",
    });

    setSkills([]);
    setSkillInput("");
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">

      {/* Heading */}
      <h2 className="text-xl font-bold mb-4">
        {editingEmployee
          ? "Update Employee"
          : "Add Employee"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* Employee Name */}
        <label
          htmlFor="name"
          className="block font-medium mb-1"
        >
          Employee Name
        </label>

        <Input
          id="name"
          type="text"
          placeholder="Employee Name"
          autoComplete="name"
          {...register("name", {
            required: "Employee name is required",
          })}
        />

        {errors.name && (
          <p className="text-red-500 text-sm mb-3">
            {errors.name.message}
          </p>
        )}

        {/* Department */}
        <label
          htmlFor="department"
          className="block font-medium mb-1"
        >
          Department
        </label>

        <Input
          id="department"
          type="text"
          placeholder="Department"
          autoComplete="organization"
          {...register("department", {
            required: "Department is required",
          })}
        />

        {errors.department && (
          <p className="text-red-500 text-sm mb-3">
            {errors.department.message}
          </p>
        )}

        {/* Email */}
        <label
          htmlFor="email"
          className="block font-medium mb-1"
        >
          Email
        </label>

        <Input
          id="email"
          type="email"
          placeholder="Email"
          autoComplete="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message:
                "Please enter a valid email address",
            },
          })}
        />

        {errors.email && (
          <p className="text-red-500 text-sm mb-3">
            {errors.email.message}
          </p>
        )}

        {/* Salary */}
        <label
          htmlFor="salary"
          className="block font-medium mb-1"
        >
          Salary
        </label>

        <Input
          id="salary"
          type="number"
          placeholder="Salary"
          autoComplete="off"
          {...register("salary", {
            required: "Salary is required",
            min: {
              value: 1,
              message: "Salary must be greater than 0",
            },
          })}
        />

        {errors.salary && (
          <p className="text-red-500 text-sm mb-3">
            {errors.salary.message}
          </p>
        )}

        {/* Skills */}
        <div className="mb-4">

          <label
            htmlFor="skillInput"
            className="block font-medium mb-2"
          >
            Skills
          </label>

          <div className="flex gap-2">

            <input
              id="skillInput"
              type="text"
              placeholder="Enter a skill"
              autoComplete="off"
              value={skillInput}
              onChange={(e) =>
                setSkillInput(e.target.value)
              }
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
            />

            <Button
              type="button"
              text="Add Skill"
              onClick={addSkill}
              className="bg-green-600"
            />

          </div>

          {/* Skills List */}
          <div className="mt-3 space-y-2">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded"
              >

                <span>{skill}</span>

                <Button
                  type="button"
                  text="Remove"
                  onClick={() =>
                    removeSkill(index)
                  }
                  className="bg-red-500"
                />

              </div>
            ))}

          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          text={
            editingEmployee
              ? "Update Employee"
              : "Add Employee"
          }
          className="bg-blue-600"
        />

      </form>
    </div>
  );
}

export default EmployeeForm;