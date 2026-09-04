import { useAuth } from "../context/AuthContext"; // adjust if Role 1 exported this differently
import ItemCard from "../component/ItemCard";

// TODO: replace with getMyItems(currentUser.uid) from src/services/items.js
const MOCK_MY_ITEMS = [
  { id: "5", title: "Red water bottle", category: "Other", ward: "Ward 3, Kathmandu", type: "found", status: "waiting_for_claimant", createdAt: Date.now() - 4 * 3600000 },
  { id: "6", title: "House keys, teal keychain", category: "Keys", ward: "Ward 5, Kathmandu", type: "lost", status: "completed", createdAt: Date.now() - 6 * 86400000 },
];

export default function Profile() {
  const { currentUser, profile } = useAuth?.() ?? {};
  const displayName = profile?.displayName ?? currentUser?.displayName ?? "Your account";
  const confirmedReturns = profile?.confirmedReturns ?? 0;

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800 text-lg font-extrabold text-white">
          {displayName.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-lg font-extrabold text-ink-900">{displayName}</h1>
          <p className="text-sm text-ink-500">{profile?.email ?? currentUser?.email}</p>
        </div>
      </div>

      <div className="mt-5 flex divide-x divide-ink-200 rounded-xl border border-ink-200 bg-white shadow-[var(--shadow-soft)]">
        <div className="flex-1 py-3 text-center">
          <div className="text-lg font-extrabold text-ink-900">{confirmedReturns}</div>
          <div className="text-[11px] font-semibold text-ink-500">Confirmed returns</div>
        </div>
        <div className="flex-1 py-3 text-center">
          <div className="text-lg font-extrabold text-ink-900">{MOCK_MY_ITEMS.length}</div>
          <div className="text-[11px] font-semibold text-ink-500">Items posted</div>
        </div>
      </div>

      <h2 className="mt-6 text-sm font-extrabold uppercase tracking-wide text-ink-500">My posts</h2>
      {MOCK_MY_ITEMS.length === 0 ? (
        <p className="mt-3 text-sm text-ink-500">You haven't posted anything yet.</p>
      ) : (
        <div className="mt-3 flex flex-col gap-3">
          {MOCK_MY_ITEMS.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
