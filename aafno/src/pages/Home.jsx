import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getItems } from "../services/items";
import { CATEGORIES } from "../lib/constants";
import ItemCard from "../component/ItemCard";
import Spinner from "../component/Spinner";
import Button from "../component/Button";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [docQuery, setDocQuery] = useState("");
  const [dateQuery, setDateQuery] = useState("");
  const navigate = useNavigate();

  async function fetchItems() {
    setLoading(true);
    const data = await getItems({ category: category || undefined });
    setItems(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchItems();
  }, [category]);

  // Document Name + Issue Date are searchable (req #1) — client-side prefix
  // match on the already-fetched listings, same pattern as typeFilter.
  const filtered = (typeFilter ? items.filter((i) => i.type === typeFilter) : items)
    .filter((i) => {
      if (!docQuery && !dateQuery) return true;
      const nameMatch = !docQuery ||
        (i.documentName || "").toLowerCase().includes(docQuery.toLowerCase());
      const dateMatch = !dateQuery || (i.issuedDate || "").startsWith(dateQuery);
      return nameMatch && dateMatch;
    });

  return (
    <div className="mx-auto max-w-5xl">
      {/* Hero — trust-first, matching the reference landing */}
      <div className="flex flex-col items-center gap-8 pt-4 pb-10 sm:flex-row sm:items-center sm:pt-6 sm:pb-14">
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-[40px]">
            Lost something?<br />
            <span className="text-brand-700">Aafno reunites Nepal.</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-500 sm:mx-0 sm:text-base">
            Report a lost or found item, verify the real owner, and hand it over
            safely — without the scams of open Facebook groups.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:w-auto sm:flex-row">
            <Button size="lg">Browse listings</Button>
            <Button as="a" href="/post" variant="outline" size="lg">
              Report lost or found
            </Button>
          </div>
        </div>

        {/* Stats strip — desktop only */}
        <div className="hidden w-[340px] shrink-0 flex-col gap-3 sm:flex">
          {[
            { num: "1,240", label: "Reunited", color: "bg-success-50 text-success-700 border-success-600/20" },
            { num: "100%", label: "Verified", color: "bg-brand-50 text-brand-700 border-brand-600/20" },
            { num: "24h", label: "Data wipe", color: "bg-waiting-50 text-waiting-700 border-waiting-600/20" },
          ].map((s) => (
            <div key={s.label} className={`flex items-center gap-4 rounded-xl border p-4 ${s.color}`}>
              <span className="text-2xl font-extrabold">{s.num}</span>
              <span className="text-sm font-bold">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search + chips row */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="relative flex-1">
          <svg className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          <input
            type="text"
            value={docQuery}
            onChange={(e) => setDocQuery(e.target.value)}
            placeholder="Search document name…"
            className="w-full rounded-full border border-ink-200 bg-white py-3 pl-10 pr-4 text-sm text-ink-800 shadow-[var(--shadow-soft)] placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-600/30"
          />
        </div>
        <input
          type="date"
          value={dateQuery}
          onChange={(e) => setDateQuery(e.target.value)}
          className="rounded-full border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 shadow-[var(--shadow-soft)] focus:outline-none focus:ring-2 focus:ring-brand-600/30"
          title="Filter by issue date"
        />
        <button onClick={() => navigate("/leaderboard")} className="flex-none text-xs font-bold text-brand-700 hover:underline">
          Leaderboard →
        </button>
      </div>

      {/* Filter chips — horizontal scroll on mobile, wrap on desktop */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {["", "lost", "found"].map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`flex-none rounded-full border px-4 py-2 text-xs font-bold transition ${
              typeFilter === t
                ? "border-brand-700 bg-brand-700 text-white"
                : "border-ink-200 bg-white text-ink-600 shadow-[0_1px_4px_rgba(30,41,59,0.025)]"
            }`}
          >
            {t === "" ? "All" : t === "lost" ? "Lost" : "Found"}
          </button>
        ))}
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(category === c ? "" : c)}
            className={`flex-none rounded-full border px-4 py-2 text-xs font-bold transition ${
              category === c
                ? "border-brand-700 bg-brand-700 text-white"
                : "border-ink-200 bg-white text-ink-600 shadow-[0_1px_4px_rgba(30,41,59,0.025)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Items grid */}
      {loading ? (
        <Spinner />
      ) : filtered.length === 0 ? (
        <div className="py-16 text-center text-ink-400">
          <p className="mb-3 text-4xl">📭</p>
          <p className="text-sm">No items found. Try different filters.</p>
          <Button
            variant="ghost"
            size="md"
            className="mt-4"
            onClick={() => { setCategory(""); setTypeFilter(""); }}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-ink-500">
              {filtered.length} listing{filtered.length === 1 ? "" : "s"}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}