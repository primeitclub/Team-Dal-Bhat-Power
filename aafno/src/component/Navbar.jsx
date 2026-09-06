import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/auth";
import Button from "./Button";

const navLink = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive
      ? "bg-brand-50 text-brand-700"
      : "text-ink-600 hover:bg-ink-100 hover:text-brand-700"
  }`;

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-ink-200/80 bg-white/92 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" aria-label="Aafno home">
          <img src="/aafno-logo.png" alt="Aafno" className="h-12 w-[86px] object-contain object-center" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
          <NavLink to="/" end className={navLink}>Browse</NavLink>
          <NavLink to="/leaderboard" className={navLink}>Leaderboard</NavLink>
          {user && <NavLink to="/rewards" className={navLink}>Rewards</NavLink>}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <Button as={Link} to="/post" size="md" className="hidden sm:inline-flex">+ Post item</Button>
              <Link to="/profile" aria-label="Open profile" className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-100 bg-brand-50 text-sm font-extrabold text-brand-700">
                {(user.displayName || user.email || "A").slice(0, 1).toUpperCase()}
              </Link>
              <button
                type="button"
                onClick={() => logout()}
                className="hidden text-xs font-semibold text-ink-500 hover:text-ink-700 sm:inline"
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