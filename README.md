<<<<<<< HEAD
<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# Employee_Management-
A React-based Employee Management System for managing employee records with add, edit, delete, search, and department management features.
>>>>>>> 374233685e98d7724d073c5cabfd2d2ada3ef742
=======
# Employee Management System

A React-based Employee Management System developed as part of the Frontend Engineering Internship Week 4 assignment.

## Project Overview

The Employee Management System is a web application built with **React** that allows users to manage employee records through a simple and responsive interface.

The application demonstrates core React concepts such as **components, props, state management, controlled forms, event handling, conditional rendering, lists, and component communication**.

##  Features

* View all employees
* Add new employees
* Edit existing employee information
* Delete employees
* Search employees
* Manage employee departments
* Responsive user interface
* Reusable React components
* Form handling using React state

##  Technologies Used

* React.js
* JavaScript
* HTML5
* CSS / Tailwind CSS
* Vite
* Git & GitHub

##  Project Structure

```text
Employee-Management/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── EmployeeTable.jsx
│   │   ├── EmployeeCard.jsx
│   │   └── EmployeeForm.jsx
│   │
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public/
├── package.json
├── vite.config.js
└── README.md
```

##  Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/Employee-Management.git
```

### 2. Navigate to the project folder

```bash
cd Employee-Management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will then be available at the local URL provided by Vite.

## Git Branching Strategy

The project uses separate branches for development instead of making all changes directly on the `main` branch.

Example:

```text
main
│
├── frontend
│
└── feature/employee-management
```

Completed work is pushed to a feature branch and then merged into `main` through a Pull Request after review.

##  Development Workflow

```bash
git checkout -b feature-name
```

Make changes to the project, then:

```bash
git add .
git commit -m "Add employee management features"
git push -u origin feature-name
```

After pushing the branch, create a **Pull Request** on GitHub to merge the changes into `main`.

##  Assignment Objectives

This project was developed to practice:

* React component architecture
* JSX
* Props and state
* `useState`
* Controlled inputs
* Parent-child communication
* Lifting state up
* Event handling
* Conditional rendering
* Rendering lists and using keys
* Reusable components
* Git and GitHub collaboration


>>>>>>> 28179463b78dd8f599b8e4c8d7d709710719a458
