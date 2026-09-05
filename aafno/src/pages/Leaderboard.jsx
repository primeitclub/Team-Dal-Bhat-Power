import { useEffect, useState } from "react";
import { subscribeToFinderOfMonth } from "../services/rewards";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const [ranked, setRanked] = useState([]);
  useEffect(() => subscribeToFinderOfMonth(setRanked), []);

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <h1 className="text-xl font-extrabold text-ink-900">Finder of the Month</h1>
      <p className="mt-1 text-sm text-ink-500">Ranked by verified returns this month.</p>

      <div className="mt-5 flex flex-col gap-2">
        {ranked.map((user, i) => (
          <div
            key={user.uid}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
              i === 0
                ? "bg-gradient-to-r from-brand-700 to-brand-800 text-white shadow-[var(--shadow-md)]"
                : "border border-ink-200 bg-white"
            }`}
          >
            <span className={`w-7 text-center text-base font-extrabold ${i === 0 ? "text-white/80" : "text-ink-400"}`}>
              {MEDALS[i] ?? i + 1}
            </span>
            <span className="flex-1 truncate text-sm font-bold">{user.displayName || user.uid}</span>
            <span className={`text-sm font-bold ${i === 0 ? "text-white" : "text-brand-700"}`}>
              {user.confirmedReturns || 0} returns
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
