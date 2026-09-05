import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/auth";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="border-b border-gray-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-teal-700">
          Aafno
        </Link>

        <nav className="flex items-center gap-4 text-sm text-gray-600">
          <Link to="/" className="hover:text-gray-900">
            Home
          </Link>
          <Link to="/leaderboard" className="hover:text-gray-900">
            Leaderboard
          </Link>
          <Link to="/profile" className="hover:text-gray-900">
            Profile
          </Link>
          {user ? (
            <>
              <Link to="/post" className="hover:text-gray-900">
                Post
              </Link>
              <button
                type="button"
                onClick={() => logout()}
                className="text-red-600 hover:text-red-700"
              >
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:text-gray-900">
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
