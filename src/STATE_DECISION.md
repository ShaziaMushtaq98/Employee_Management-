# State Decision Note
## Employee Management Application — Week 5

# Employee Data — Redux Toolkit
Employee data is managed using Redux Toolkit because employee information
is shared by multiple components.
The EmployeeForm dispatches actions to add and update employees.
EmployeeTable reads employee data from Redux.
Redux provides a centralized location for employee state.
#  Search State — Redux Toolkit
Search state is managed using Redux because the search value affects the
employee listing.
The SearchBar dispatches the search value to Redux, and Home uses the
Redux state when filtering employees.
# Department Filter — Redux Toolkit
Department filter state is stored in Redux because it is related to the
employee listing and filtering functionality.
The selected department is used together with the search value to
determine which employees are displayed.
# Authentication State — Context API
Authentication state is managed using AuthContext.
The context stores the currently logged-in user and provides login and
logout functions.
This allows components such as Header and Login to access authentication
information without passing user data through multiple component levels.
#  Theme / Preferences — Context API
Theme or other global preferences are suitable for Context because they
may be required by many components throughout the application.
Context avoids unnecessary prop drilling for shared preferences.
# Form State — React Hook Form
Employee form fields are managed using React Hook Form.
The form contains fields such as:
 Employee name Department
Email Salary

React Hook Form manages the form values, submission and validation
errors without requiring every field to be stored in Redux.

# Skills — Local State
The dynamic employee skills list is managed using local React state.
Skills are only required while working with the EmployeeForm, so storing
them globally would add unnecessary complexity.
# Temporary UI State — Local State
Temporary UI state such as modal visibility or other component-specific
interface state should remain local to the component that uses it.

## Conclusion
Local state is used for temporary component-specific information.
Context API is used for global information such as authentication and
preferences.
Redux Toolkit is used for shared application data such as employees,
search and filters.
This separation keeps the application organized and prevents unnecessary
prop drilling or global state usage.