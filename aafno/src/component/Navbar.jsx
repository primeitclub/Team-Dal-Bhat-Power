import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // adjust if Role 1 exported this differently
import Button from "./Button";

const navLinkClass = ({ isActive }) =>
  `text-sm font-semibold transition ${isActive ? "text-brand-700" : "text-ink-600 hover:text-brand-700"}`;

export default function Navbar() {
  const { currentUser, logout } = useAuth?.() ?? {};

  return (
    <header className="sticky top-0 z-30 border-b border-ink-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold text-ink-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-[0_5px_12px_rgba(98,70,234,0.25)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
              <path d="M9.5 11l1.7 1.7 3.3-3.4" />
            </svg>
          </span>
          Aafno
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          <NavLink to="/" end className={navLinkClass}>Browse</NavLink>
          <NavLink to="/leaderboard" className={navLinkClass}>Leaderboard</NavLink>
          {currentUser && (
            <>
              <NavLink to="/rewards" className={navLinkClass}>Rewards</NavLink>
              <NavLink to="/profile" className={navLinkClass}>Profile</NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {currentUser ? (
            <>
              <Button as={Link} to="/post" size="md">
                + Post item
              </Button>
              <button
                onClick={logout}
                className="text-xs font-semibold text-ink-500 hover:text-ink-700"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost" size="md">
                Log in
              </Button>
              <Button as={Link} to="/signup" size="md">
                Sign up
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
