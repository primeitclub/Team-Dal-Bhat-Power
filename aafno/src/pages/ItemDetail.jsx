import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { itemService } from "../services/items";
import { useAuth } from "../context/AuthContext";
import { StatusBadge, TypeBadge } from "../component/StatusBadge";
import Spinner from "../component/Spinner";
import Button from "../component/Button";

// Category → gradient, mirroring the reference thumbnails.
const CATEGORY_GRADIENT = {
  Documents: "bg-gradient-to-br from-slate-700 to-slate-900",
  Electronics: "bg-gradient-to-br from-blue-600 to-blue-900",
  "Bags & Wallets": "bg-gradient-to-br from-teal-500 to-teal-800",
  Keys: "bg-gradient-to-br from-amber-600 to-amber-900",
  Jewelry: "bg-gradient-to-br from-fuchsia-500 to-purple-800",
  Clothing: "bg-gradient-to-br from-slate-400 to-slate-700",
  Pets: "bg-gradient-to-br from-orange-500 to-orange-800",
  Other: "bg-gradient-to-br from-slate-500 to-slate-800",
};
const CATEGORY_ICON = {
  Documents: "📄",
  Electronics: "📱",
  "Bags & Wallets": "🎒",
  Keys: "🔑",
  Jewelry: "💍",
  Clothing: "🧥",
  Pets: "🐾",
  Other: "📦",
};

function timeAgo(timestamp) {
  if (!timestamp) return "";
  const date = timestamp?.toDate ? timestamp.toDate() : new Date(timestamp);
  const mins = Math.round((Date.now() - date.getTime()) / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

export default function ItemDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    itemService
      .getById(id)
      .then((data) => {
        setItem(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Spinner />;
  if (!item)
    return (
      <div className="py-16 text-center text-ink-400">Item not found</div>
    );

  const isOwner = user && item.postedBy === user.uid;
  const canClaim = user && item.postedBy !== user.uid && item.status === "open";
  const gradient = CATEGORY_GRADIENT[item.category] ?? CATEGORY_GRADIENT.Other;
  const icon = CATEGORY_ICON[item.category] ?? "📦";

  return (
    <div className="mx-auto max-w-2xl">
      {/* Photo hero */}
      <div className={`relative flex h-52 items-center justify-center overflow-hidden rounded-2xl ${gradient} text-white`}>
        {item.photoURL ? (
          <img src={item.photoURL} alt={item.title} className="h-full w-full object-cover" />
        ) : (
          <>
            <span className="text-6xl opacity-90">{icon}</span>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-bold">
              {item.category}
            </span>
          </>
        )}
      </div>

      {/* Title + status */}
      <div className="mt-4 flex items-start justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">{item.title}</h1>
        <StatusBadge status={item.status} />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink-500">
        <TypeBadge type={item.type} small />
        <span>📍 {item.district || item.ward}</span>
        <span>· posted {timeAgo(item.createdAt)}</span>
      </div>

      {item.description && (
        <p className="mt-4 text-sm leading-relaxed text-ink-700">{item.description}</p>
      )}

      {/* Document identity — searchable fields surfaced on the detail */}
      {(item.documentId || item.documentName) && (
        <div className="mt-3 rounded-xl border border-brand-100 bg-brand-50 px-3.5 py-2.5 text-sm text-brand-800">
          📄 {item.documentId || item.documentName}
          {item.issuedDate && <span className="text-brand-600"> · issued {item.issuedDate}</span>}
        </div>
      )}

      {/* Poster card */}
      <div className="mt-5 flex items-center gap-3 rounded-xl border border-ink-200 bg-white p-3.5 shadow-[var(--shadow-soft)]">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-base font-extrabold text-white">
          {(item.posterName ?? "?").charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold text-ink-900">Posted by {item.posterName ?? "Anonymous"}</div>
          <div className="text-xs text-ink-500">{item.ward}</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 3l7 3v6c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>
          Trusted
        </span>
      </div>

      {/* Privacy notice */}
      <div className="mt-3 flex gap-2 rounded-xl bg-ink-100 px-3.5 py-3 text-xs text-ink-600">
        <svg className="h-4 w-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg>
        <span>
          You'll answer a private detail to prove it's yours. Contacts are shared only after
          the finder verifies you.
        </span>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3">
        {canClaim && (
          <Button as={Link} to={`/item/${id}/claim`} size="lg" block>
            {item.type === "lost" ? "🔍 I found this" : "✋ Claim this item"}
          </Button>
        )}

        {(item.status === "waiting_for_claim" || item.status === "waiting_for_claimant") && (
          <Button as={Link} to={`/item/${id}/handoff`} size="lg" variant="success" block>
            🤝 Go to handoff
          </Button>
        )}

        {item.status === "completed" && (
          <div className="py-4 text-center text-ink-500">
            ✅ This item has been returned
          </div>
        )}
      </div>
    </div>
  );
}