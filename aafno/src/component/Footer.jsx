import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50 px-4 py-10 text-xs text-ink-500">
      <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
        {/* Brand */}
        <div>
          <Link to="/" className="mb-3 inline-flex" aria-label="Aafno home">
            <img src="/aafno-logo.png" alt="Aafno" className="h-16 w-[110px] object-contain" />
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
