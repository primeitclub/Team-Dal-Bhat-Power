import { useState, useEffect, useMemo } from "react";
import { getItems } from "../services/items";
import { CATEGORIES, DISTRICTS, isDocumentCategory } from "../lib/constants";
import ItemCard from "../component/ItemCard";
import Spinner from "../component/Spinner";
import Button from "../component/Button";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [issueDateFilter, setIssueDateFilter] = useState("");
  const [documentNameFilter, setDocumentNameFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  async function fetchItems() {
    setLoading(true);
    const data = await getItems();
    setItems(data.filter((item) => item.status !== "completed"));
    setLoading(false);
  }
  if (documentNameFilter && isDocumentCategory(category)) {
    const q = documentNameFilter.toLowerCase().trim();
    result = result.filter((i) => `${i.documentName || ""} ${i.documentId || ""}`.toLowerCase().includes(q));
  }

  useEffect(() => {
    fetchItems();
  }, [category]);

  // Search and filter logic - works together
  const filtered = useMemo(() => {
    let result = items;

    // Type filter (lost/found)
    if (typeFilter) {
      result = result.filter((i) => i.type === typeFilter);
    }

    // Category filter
    if (category) {
      const selectedCategory = category.trim().toLowerCase();
      result = result.filter((i) => (i.category || "").trim().toLowerCase() === selectedCategory);
    }

    // Location/ward filter
    if (locationFilter) {
      result = result.filter((i) => (i.district || i.ward || "") === locationFilter);
    }

    // General search matches the public listing fields.
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((i) => {
        const searchableFields = [
          i.title || "",
          i.description || "",
          i.category || "",
          i.district || i.ward || "",
          i.documentId || "",
          i.documentName || "",
          i.issuedDate || "",
        ];
        return searchableFields.some((field) =>
          field.toLowerCase().includes(query)
        );
      });
    }

    if (issueDateFilter && isDocumentCategory(category)) {
      const formattedDate = `${issueDateFilter.slice(8, 10)}/${issueDateFilter.slice(5, 7)}/${issueDateFilter.slice(0, 4)}`;
      result = result.filter((i) => {
        return (i.issuedDate || "") === formattedDate || (i.issuedDate || "") === issueDateFilter;
      });
    }

    return result;
  }, [
    items,
    typeFilter,
    category,
    locationFilter,
    searchQuery,
    issueDateFilter,
    documentNameFilter,
  ]);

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

      {/* Search bar */}
      <div className="mb-3 relative flex-1 sm:flex-none sm:w-full">
        <svg className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by item name, description, category, or location…"
          className="w-full rounded-full border border-ink-200 bg-white py-3 pl-10 pr-4 text-sm text-ink-800 shadow-[var(--shadow-soft)] placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-600/30"
        />
      </div>

      {/* Filter bar — category, type, location, document name, issue date */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end">
        {/* Category filter */}
        <select
          value={category}
          onChange={(e) => {
            const nextCategory = e.target.value;
            setCategory(nextCategory);
            if (!isDocumentCategory(nextCategory)) setIssueDateFilter("");
          }}
          className="rounded-full border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 shadow-[var(--shadow-soft)] focus:outline-none focus:ring-2 focus:ring-brand-600/30"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Type filter (lost/found) */}
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-full border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 shadow-[var(--shadow-soft)] focus:outline-none focus:ring-2 focus:ring-brand-600/30"
        >
          <option value="">All types</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>

        {/* Location/ward filter */}
        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="rounded-full border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 shadow-[var(--shadow-soft)] focus:outline-none focus:ring-2 focus:ring-brand-600/30"
        >
          <option value="">All locations</option>
          {DISTRICTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {isDocumentCategory(category) && (
          <input type="text" value={documentNameFilter} onChange={(e) => setDocumentNameFilter(e.target.value)} placeholder="Document name / ID" className="rounded-full border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800" />
        )}
        {isDocumentCategory(category) && (
          <label className="text-xs font-semibold text-ink-500">
            Issue date (DD/MM/YYYY)
            <input
              type="date"
              value={issueDateFilter}
              onChange={(e) => setIssueDateFilter(e.target.value)}
              className="mt-1 block rounded-full border border-ink-200 bg-white px-4 py-3 text-sm font-normal text-ink-800 shadow-[var(--shadow-soft)] focus:outline-none focus:ring-2 focus:ring-brand-600/30"
              title="Filter by issue date"
            />
          </label>
        )}
      </div>

      {/* Clear filters button */}
      {(category || typeFilter || locationFilter || searchQuery || issueDateFilter || documentNameFilter) && (
        <div className="mb-3 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCategory("");
              setTypeFilter("");
              setLocationFilter("");
              setSearchQuery("");
              setIssueDateFilter("");
              setDocumentNameFilter("");
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}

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
            onClick={() => {
              setCategory("");
              setTypeFilter("");
              setLocationFilter("");
              setSearchQuery("");
              setIssueDateFilter("");
              setDocumentNameFilter("");
            }}
          >
            Clear all filters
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