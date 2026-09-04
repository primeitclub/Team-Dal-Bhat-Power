import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-200 py-6 text-center text-xs text-ink-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4">
        <div className="flex items-center gap-4">
          <Link to="/privacy" className="hover:text-brand-700">Privacy</Link>
          <Link to="/terms" className="hover:text-brand-700">Terms</Link>
          <Link to="/leaderboard" className="hover:text-brand-700">Leaderboard</Link>
        </div>
        <p>© {new Date().getFullYear()} Aafno · Dal Bhat Power · Data auto-deletes 24h after a return</p>
      </div>
    </footer>
  );
}
