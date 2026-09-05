// TODO: replace with getLeaderboard() from src/services/rewards.js
const MOCK_LEADERBOARD = [
  { uid: "u1", displayName: "Sujan Shrestha", confirmedReturns: 14 },
  { uid: "u2", displayName: "Anup Shahi", confirmedReturns: 11 },
  { uid: "u3", displayName: "Prakriti Karki", confirmedReturns: 9 },
  { uid: "u4", displayName: "Bibek Thapa", confirmedReturns: 6 },
  { uid: "u5", displayName: "Sabina Gurung", confirmedReturns: 5 },
];

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const ranked = MOCK_LEADERBOARD.slice(0, 10);

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <h1 className="text-xl font-extrabold text-ink-900">Top finders</h1>
      <p className="mt-1 text-sm text-ink-500">Ranked by confirmed returns of found items.</p>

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
            <span className="flex-1 truncate text-sm font-bold">{user.displayName}</span>
            <span className={`text-sm font-bold ${i === 0 ? "text-white" : "text-brand-700"}`}>
              {user.confirmedReturns} returns
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
