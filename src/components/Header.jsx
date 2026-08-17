import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between">
      <Link
        to="/"
        className="text-xl font-bold"
      >
        Employee Management
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span>
              Welcome, {user.name}
            </span>
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-green-500 px-4 py-2 rounded-lg"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;