import { Link } from "react-router-dom";
import { StatusBadge, TypeBadge } from "./StatusBadge";
import { formatIssueDate, isDocumentCategory } from "../lib/constants";

// Category → gradient + icon, mirroring the g-bag / g-id / g-phone thumbnails in the design.
const CATEGORY_STYLE = {
  Documents: { gradient: "from-[#314653] to-[#314653]", sensitive: true, icon: "📄" },
  Electronics: { gradient: "from-[#2d6871] to-[#2d6871]", icon: "📱" },
  "Bags & Wallets": { gradient: "from-[#287d75] to-[#287d75]", icon: "🎒" },
  Keys: { gradient: "from-[#8a693b] to-[#8a693b]", icon: "🔑" },
  Jewelry: { gradient: "from-[#536a72] to-[#536a72]", icon: "💍" },
  Clothing: { gradient: "from-[#6f7c84] to-[#6f7c84]", icon: "🧥" },
  Pets: { gradient: "from-[#8a694c] to-[#8a694c]", icon: "🐾" },
  Other: { gradient: "from-[#52636c] to-[#52636c]", icon: "📦" },
};

function timeAgo(timestamp) {
  if (!timestamp) return "";
  // Firestore returns a Timestamp; pull a JS Date out of it.
  const date = typeof timestamp?.toDate === "function" ? timestamp.toDate() : new Date(timestamp);
  if (isNaN(date.getTime())) return "";
  const mins = Math.round((Date.now() - date.getTime()) / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

export default function ItemCard({ item }) {
  const style = CATEGORY_STYLE[item.category] ?? CATEGORY_STYLE.Other;

  return (
    <Link
      to={`/item/${item.id}`}
      className="group flex gap-3 rounded-2xl border border-ink-200 bg-white p-3 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-[var(--shadow-md)]"
    >
      <div className={`relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br ${style.gradient} flex items-center justify-center text-2xl`}>
        {item.photoURL ? (
          <img src={item.photoURL} alt={item.title} className={`h-full w-full object-cover ${isDocumentCategory(item.category) ? "blur-md" : ""}`} />
        ) : (
          <span>{style.icon}</span>
        )}
        {style.sensitive && !item.photoURL && (
          <span className="absolute top-1.5 right-1.5 flex items-center gap-1 rounded-md bg-black/55 px-1.5 py-0.5 text-[8px] font-bold text-white">
            Private
          </span>
        )}
        {item.status === "completed" && (
          <div className="absolute inset-0 backdrop-blur-[1px] bg-black/10" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <span className="truncate text-[14.5px] font-bold text-ink-900 group-hover:text-brand-700">{item.title}</span>
          <StatusBadge status={item.status} small />
        </div>
        <div className="mt-0.5 flex items-center gap-1 text-xs text-ink-500">
          <span>📍</span>
          <span className="truncate">{item.district || item.ward}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-500">
          <TypeBadge type={item.type} small />
          <span>· {item.status === "completed" ? "reunited 🎉" : timeAgo(item.createdAt)}</span>
        </div>
        {isDocumentCategory(item.category) && item.issuedDate && (
          <div className="mt-1 text-xs font-semibold text-ink-600">
            Issue Date: {formatIssueDate(item.issuedDate)}
          </div>
        )}
      </div>
    </Link>
  );
}
