import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center bg-slate-900 text-white px-10 py-3 shadow-md sticky top-0 z-50">
      <h2 className="text-2xl font-bold cursor-pointer">JobNest</h2>
      <div className="flex gap-6">
        <Link className="hover:text-sky-400 transition" to="/">
          Home
        </Link>
        <Link className="hover:text-sky-400 transition" to="/jobs">
          Jobs
        </Link>

        {isAuthenticated ? (
          <>
            <span className="text-sm text-gray-300">{user.email}</span>
            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <Link className="hover:text-sky-400" to="/login">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
