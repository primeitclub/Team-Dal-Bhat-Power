import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { itemService } from "../services/items";
import { getClaimsForItem } from "../services/claims";
import Button from "../component/Button";

export default function VerifiedMatch() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [claim, setClaim] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      const [itemData, claims] = await Promise.all([
        itemService.getById(id),
        getClaimsForItem(id),
      ]);
      const verified = (claims ?? []).find((c) => c.status === "verified");
      if (!cancelled) {
        setItem(itemData);
        setClaim(verified ?? null);
        setLoading(false);
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <div className="flex h-[60vh] items-center justify-center">Loading…</div>;
  }

  if (!item || !claim) {
    return (
      <div className="p-4 text-center text-ink-400">
        No verified match for this item. Verify from the item page first.
      </div>
    );
  }

  const isParticipant = user && (user.uid === item.postedBy || user.uid === claim.claimantId);
  if (!isParticipant) {
    return <div className="p-4 text-center text-ink-400">This verified match is private to its participants.</div>;
  }
  const posterIsLoser = item.type === "lost";

  // item poster vs claimant — contacts revealed only now, post-verification.
  const parties = [
    {
      title: posterIsLoser ? "The one who lost this" : "The one who found this",
      name: item.posterName ?? "Item owner",
      phone: item.contact || "—",
      badge: "Lost",
      badgeClass: "bg-lost-50 text-lost-700",
    },
    {
      title: posterIsLoser ? "The one who found this" : "The one who lost this",
      name: claim.name ?? "Claimer",
      phone: claim.contact || "—",
      badge: "Finder",
      badgeClass: "bg-success-50 text-success-700",
    },
  ];

  return (
    <div className="mx-auto max-w-lg p-4">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v6c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-700">
          Verified match
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Your answers matched. Contact details are now shared between both sides.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {parties.map((p) => (
          <div key={p.title} className="rounded-xl border border-ink-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-ink-900">{p.title}</p>
              <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${p.badgeClass}`}>
                {p.badge}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-sm font-bold text-ink-800">
              <svg className="h-4 w-4 text-brand-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z"/></svg>
              {p.phone}
            </div>
            <p className="mt-1 text-xs text-ink-400">{p.name}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-ink-200 bg-ink-50 p-4">
        <p className="text-sm font-bold text-ink-700 mb-2">Meet safely</p>
        <ul className="space-y-1.5 text-sm text-ink-600">
          <li>● Meet in a public place — a ward office, café or campus.</li>
          <li>● Bring an ID that matches the verified detail.</li>
          <li>● Confirm the handoff in-app once done.</li>
        </ul>
      </div>

      <div className="mt-6 flex gap-3">
        <Button
          as={Link}
          to={`/item/${id}`}
          variant="outline"
          className="flex-none"
        >
          Back to item
        </Button>
        <Button as={Link} to={`/item/${id}/handoff`} size="lg" block>
          Continue to handoff
        </Button>
      </div>
    </div>
  );
}