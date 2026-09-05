import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { itemService } from "../services/items";
import { getMyClaims } from "../services/claims";
import { awardCompletionPoints } from "../services/rewards";
import { Link } from "react-router-dom";
import Button from "../component/Button";

export default function Completed() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompleted = async () => {
      if (!user) return;
      const [myItems, claims] = await Promise.all([
        itemService.getMyItems(user.uid),
        getMyClaims(user.uid),
      ]);
      const claimedItems = await Promise.all(claims.map((claim) => itemService.getById(claim.itemId)));
      const completedItems = [...myItems, ...claimedItems.filter(Boolean)]
        .filter((item, index, all) => item.status === "completed" && all.findIndex((entry) => entry.id === item.id) === index);
      await Promise.all(completedItems.map((item) => {
        const claim = claims.find((entry) => entry.itemId === item.id && entry.status === "verified");
        const finderId = item.type === "lost" ? claim?.claimantId : item.postedBy;
        return finderId === user.uid ? awardCompletionPoints(user.uid, item) : null;
      }));
      setItems(completedItems);
      setLoading(false);
    };
    fetchCompleted().catch(() => setLoading(false));
  }, [user]);

  // Determine role for the most recent completed item (for messaging)
  const latest = items[0];
  const role = latest
    ? latest.type === "lost"
      ? "loser"
      : "founder"
    : null;

  const isFinder = role === "founder";
  const title = role == null
    ? "Item returned!"
    : isFinder
      ? "You gave the item back!"
      : "You got your item back!";
  const body = role == null
    ? "This listing has been removed from public search."
    : isFinder
      ? "Thanks for handing it over safely. You earned reward points for a verified return — a partner voucher is on its way to your Rewards tab."
      : "Glad it's back with you. This listing has been removed from public search so no one else will see it.";

  if (loading) {
    return <div className="flex h-[60vh] items-center justify-center">Loading…</div>;
  }

  return (
    <div className="mx-auto max-w-lg p-4">
      <div className="text-center">
        <div className="text-5xl mb-2">✅</div>
        <h1 className="text-2xl font-bold text-green-700">{title}</h1>
        <p className="mt-2 max-w-md mx-auto text-sm text-green-700">{body}</p>
        <p className="mt-2 max-w-md mx-auto text-sm text-green-700">
          Any sensitive verification information associated with this claim will be
          deleted within 24 hours according to our data retention policy.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/">
          <Button size="lg">Back to Browse</Button>
        </Link>
        <Link to="/rewards">
          <Button size="lg" variant="outline">
            View my reward
          </Button>
        </Link>
      </div>

      {/* Completed items list */}
      {items.length > 1 && (
        <div className="mt-8">
          <h2 className="text-lg font-bold text-ink-900 mb-3">Your completed returns</h2>
          <div className="space-y-2">
            {items.map((item) => (
              <Link
                key={item.id}
                to={`/item/${item.id}`}
                className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white p-3"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-base font-extrabold text-white">
                  {(item.category ?? "?").charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-ink-900 truncate">{item.title}</p>
                  <p className="text-xs text-ink-500">{item.district || item.ward} · returned</p>
                </div>
                <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-700">
                  Completed
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}