import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { itemService } from "../services/items";
import { getClaimsForItem } from "../services/claims";
import Button from "../component/Button";
import { awardCompletionPoints } from "../services/rewards";

export default function Handoff() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([itemService.getById(id), getClaimsForItem(id)])
      .then(([itemData, claimsData]) => {
        if (!cancelled) {
          setItem(itemData);
          setClaims(claimsData);
          setLoading(false);
          if (itemData?.status === "completed") {
            navigate("/completed", { replace: true });
          }
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  // Find the verified claim
  const matchedClaim = claims.find((c) => c.status === "verified");

  // Determine current user's role
  // lost post: poster = loser (lost the item), claimant = finder
  // found post: poster = finder, claimant = loser (lost the item)
  const isLoser = user && matchedClaim
    ? item.type === "lost"
      ? item.postedBy === user.uid
      : matchedClaim.claimantId === user.uid
    : null;
  const isFinder = user && matchedClaim
    ? item.type === "lost"
      ? matchedClaim.claimantId === user.uid
      : item.postedBy === user.uid
    : false;
  const isParticipant = isLoser === true || isFinder === true;

  const alreadyConfirmed = item && (isLoser === true ? item.lostConfirmed : item.foundConfirmed);
  const otherConfirmed = item && (isLoser === true ? item.foundConfirmed : item.lostConfirmed);
  const confirmedCount = item
    ? (item.lostConfirmed ? 1 : 0) + (item.foundConfirmed ? 1 : 0)
    : 0;

  // Role-specific action labels per design
  const actionLabel = isLoser ? "I received my item" : "I gave the item back";
  const otherRoleLabel = isLoser ? "The finder" : "The owner";

  const handleConfirm = async () => {
    if (alreadyConfirmed || saving) return;
    setSaving(true);
    try {
      const side = isLoser ? "lost" : "found";
      const updatedItem = await itemService.confirmHandoff(id, side);
      setItem(updatedItem);
      if (updatedItem.status === "completed") {
        const finderId = updatedItem.type === "lost"
          ? updatedItem.matchedClaimantId
          : updatedItem.postedBy;
        if (finderId) await awardCompletionPoints(finderId, updatedItem);
        navigate("/completed");
      }
    } catch (err) {
      alert(err.message || "Could not confirm handoff.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex h-[60vh] items-center justify-center">Loading…</div>;
  }

  if (!item || !matchedClaim || !isParticipant) {
    return <div className="p-4 text-center text-ink-400">No verified match found</div>;
  }

  // Build the two party cards
  const parties = [
    {
      title: isLoser ? "You — lost this" : "The one who lost this",
      confirmed: item.lostConfirmed,
      isMe: isLoser,
    },
    {
      title: isFinder ? "You — found this" : "The one who found this",
      confirmed: item.foundConfirmed,
      isMe: !isLoser,
    },
  ];

  return (
    <div className="mx-auto max-w-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-ink-900">Confirm handoff</h1>
        <Link to={`/item/${id}`} className="text-sm text-brand-600">
          ← Back
        </Link>
      </div>

      <p className="text-sm text-ink-500 mb-4">
        Once the item is physically returned, both people confirm here. This triggers the
        reward and the 24-hour data wipe.
      </p>

      {/* Progress bar */}
      <div className="mb-6 rounded-xl border border-ink-200 bg-white p-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-semibold text-ink-700">Confirmation progress</span>
          <span className="text-xs text-ink-500">{confirmedCount} of 2 confirmed</span>
        </div>
        <div className="flex gap-2">
          {[item.lostConfirmed, item.foundConfirmed].map((done, i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full transition-colors ${
                done ? "bg-green-500" : "bg-ink-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Party cards */}
      <div className="grid gap-3 sm:grid-cols-2 mb-6">
        {parties.map((p, i) => (
          <div
            key={p.title}
            className={`rounded-xl p-4 text-center ${
              p.isMe ? "border-2 border-brand-300 bg-brand-50/40" : "border border-ink-200 bg-white"
            }`}
          >
            <p className="text-sm font-bold text-ink-900">{p.title}</p>
            <p className={`mt-1 text-xs font-bold ${p.confirmed ? "text-green-600" : "text-amber-600"}`}>
              {p.confirmed ? "✓ Confirmed" : "Waiting for confirmation"}
            </p>
            {p.isMe && (
              <Button
                onClick={handleConfirm}
                disabled={alreadyConfirmed || saving}
                variant={alreadyConfirmed ? "ghost" : "success"}
                size="lg"
                className="mt-3 w-full"
              >
                {alreadyConfirmed
                  ? "✓ Confirmed — waiting on the other party"
                  : actionLabel}
              </Button>
            )}
          </div>
        ))}
      </div>

      {otherConfirmed && !alreadyConfirmed && (
        <p className="text-center text-xs text-ink-500">
          {otherRoleLabel} has confirmed. Confirm on your card to mark the item returned.
        </p>
      )}

      <p className="mt-4 text-center text-xs text-amber-700 bg-amber-50 rounded-xl px-3 py-2">
        Reward is issued only after both sides confirm — no self-reported returns.
      </p>
    </div>
  );
}