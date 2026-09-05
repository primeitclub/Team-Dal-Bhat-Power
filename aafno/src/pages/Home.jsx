import { useState, useEffect } from "react";
import { getItems } from "../services/items";
import { CATEGORIES, WARDS } from "../lib/constants";
import ItemCard from "../component/ItemCard";
import Spinner from "../component/Spinner";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [ward, setWard] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  async function fetchItems() {
    setLoading(true);
    const data = await getItems({ category: category || undefined, ward: ward || undefined });
    setItems(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchItems();
  }, [category, ward]);

  const filtered = typeFilter
    ? items.filter((i) => i.type === typeFilter)
    : items;

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🔍 Aafno — Find What's Lost
        </h1>
        <p className="text-gray-500">Community-powered lost & found for Nepal</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={ward}
          onChange={(e) => setWard(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">All Wards</option>
          {WARDS.map((w) => (
            <option key={w} value={w}>{w}</option>
          ))}
        </select>

        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {["", "lost", "found"].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                typeFilter === t
                  ? "bg-white shadow-sm text-gray-900"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t === "" ? "All" : t === "lost" ? "🔴 Lost" : "🟢 Found"}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <Spinner />
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">📭</p>
          <p>No items found. Try different filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}