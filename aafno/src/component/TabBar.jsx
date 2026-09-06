import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/** Reference-matching bottom tab bar: Browse · Search · FAB(+) · Rewards · Profile */
export default function TabBar({ className = "" }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const active = ({ isActive }) =>
    `flex flex-1 flex-col items-center gap-1 py-2 transition ${
      isActive ? "text-brand-700" : "text-ink-400 hover:text-ink-600"
    }`;

  return (
    <nav className={`sticky bottom-0 z-30 border-t border-ink-200 bg-white/95 backdrop-blur ${className}`}>
      <div className="mx-auto flex max-w-5xl items-end px-2 pb-2">
        <NavLink to="/" end className={active}>
          <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 11l8-6 8 6"/><path d="M6 10v9h12v-9"/></svg>
          <span className="text-[10px] font-bold">Browse</span>
        </NavLink>
        <NavLink to="/search" className={active}>
          <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <span className="text-[10px] font-bold">Search</span>
        </NavLink>

        {/* Floating action — post a new item, matching the reference .fab */}
        <div className="-mt-7 flex flex-1 justify-center">
          <button
            type="button"
            onClick={() => navigate(user ? "/post" : "/login")}
            aria-label="Post an item"
            className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-brand-700 text-white shadow-[0_8px_18px_rgba(40,106,166,0.28)] ring-4 ring-ink-50 transition hover:bg-brand-800"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>

        <NavLink to="/rewards" className={active}>
          <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 11h16v9H4z"/><path d="M12 4v16M8 4a2.5 2.5 0 014 2 2.5 2.5 0 014-2"/></svg>
          <span className="text-[10px] font-bold">Rewards</span>
        </NavLink>
        <NavLink to="/profile" className={active}>
          <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.3 3-6 7-6s7 2.7 7 6"/></svg>
          <span className="text-[10px] font-bold">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
}