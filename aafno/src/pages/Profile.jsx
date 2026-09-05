import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import ItemCard from "../component/ItemCard";
import { itemService } from "../services/items";
import { getMyClaims } from "../services/claims";

export default function Profile() {
  const { currentUser, profile } = useAuth?.() ?? {};
  const [items, setItems] = useState([]);
  const [claimCount, setClaimCount] = useState(0);
  useEffect(() => {
    if (!currentUser) return;
    Promise.all([itemService.getMyItems(currentUser.uid), getMyClaims(currentUser.uid)])
      .then(([posted, claims]) => {
        setItems(posted);
        setClaimCount(claims.length);
      });
  }, [currentUser]);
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
          <div className="text-lg font-extrabold text-brand-700">{profile?.points ?? 0}</div>
          <div className="text-[11px] font-semibold text-ink-500">Points</div>
        </div>
        <div className="flex-1 py-3 text-center">
          <div className="text-lg font-extrabold text-ink-900">{confirmedReturns}</div>
          <div className="text-[11px] font-semibold text-ink-500">Confirmed returns</div>
        </div>
        <div className="flex-1 py-3 text-center">
          <div className="text-lg font-extrabold text-ink-900">{items.length}</div>
          <div className="text-[11px] font-semibold text-ink-500">Items posted</div>
        </div>
        <div className="flex-1 py-3 text-center">
          <div className="text-lg font-extrabold text-ink-900">{claimCount}</div>
          <div className="text-[11px] font-semibold text-ink-500">Items claimed</div>
        </div>
      </div>

      <h2 className="mt-6 text-sm font-extrabold uppercase tracking-wide text-ink-500">My posts</h2>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-ink-500">You haven't posted anything yet.</p>
      ) : (
        <div className="mt-3 flex flex-col gap-3">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
