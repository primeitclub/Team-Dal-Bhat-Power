import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50 px-4 py-10 text-xs text-ink-500">
      <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
        {/* Brand */}
        <div>
          <Link to="/" className="mb-3 flex items-center gap-2 text-base font-extrabold text-ink-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-[0_4px_10px_rgba(98,70,234,0.25)]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
                <path d="M9.5 11l1.7 1.7 3.3-3.4" />
              </svg>
            </span>
            Aafno
          </Link>
          <p className="mt-2 text-[11px] text-ink-400">
            Community-powered lost &amp; found for Nepal.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2">
          <span className="mb-1 text-[10px] font-bold uppercase tracking-widest text-ink-400">Platform</span>
          <Link to="/" className="font-semibold text-ink-600 hover:text-brand-700">Browse</Link>
          <Link to="/leaderboard" className="font-semibold text-ink-600 hover:text-brand-700">Leaderboard</Link>
          <Link to="/rewards" className="font-semibold text-ink-600 hover:text-brand-700">Rewards</Link>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-2">
          <span className="mb-1 text-[10px] font-bold uppercase tracking-widest text-ink-400">Legal</span>
          <Link to="/privacy" className="font-semibold text-ink-600 hover:text-brand-700">Privacy Policy</Link>
          <Link to="/terms" className="font-semibold text-ink-600 hover:text-brand-700">Terms of Service</Link>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-5xl border-t border-ink-200 pt-4 text-center text-[11px] text-ink-400">
        © {new Date().getFullYear()} Aafno · Dal Bhat Power · Data auto-deletes 24h after a return
      </div>
    </footer>
  );
}
