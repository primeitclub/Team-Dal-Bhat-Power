import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/auth";
import Button from "./Button";

const navLink = ({ isActive }) =>
  `text-sm font-semibold transition ${isActive ? "text-brand-700" : "text-ink-600 hover:text-brand-700"}`;

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-ink-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold text-ink-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-[0_5px_12px_rgba(98,70,234,0.25)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
              <path d="M9.5 11l1.7 1.7 3.3-3.4" />
            </svg>
          </span>
          Aafno
          <span className="ml-1 hidden items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700 lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
            Verified returns
          </span>
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          <NavLink to="/" end className={navLink}>Browse</NavLink>
          <NavLink to="/leaderboard" className={navLink}>Leaderboard</NavLink>
          {user && (
            <>
              <NavLink to="/rewards" className={navLink}>Rewards</NavLink>
              <NavLink to="/profile" className={navLink}>Profile</NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button as={Link} to="/post" size="md">+ Post item</Button>
              <button
                type="button"
                onClick={() => logout()}
                className="text-xs font-semibold text-ink-500 hover:text-ink-700"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost" size="md">Log in</Button>
              <Button as={Link} to="/signup" size="md">Sign up</Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}