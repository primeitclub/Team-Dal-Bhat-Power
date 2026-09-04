import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { itemService } from "../services/api";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import Spinner from "../components/Spinner";

export default function ItemDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    itemService.getById(id).then((response) => {
      setItem(response.data);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Spinner />;
  if (!item) return <div className="text-center py-16 text-gray-400">Item not found</div>;

  const isOwner = user && item.postedBy === user.id;
  const canClaim =
    user &&
    item.postedBy !== user.id &&
    item.status === "open";

  return (
    <div className="max-w-2xl mx-auto p-4">
      {item.photoURL && (
        <img
          src={item.photoURL}
          alt={item.title}
          className="w-full h-64 object-cover rounded-xl mb-6"
        />
      )}

      <div className="flex items-center gap-3 mb-4">
        <span className="text-sm font-semibold uppercase tracking-wide text-teal-600">
          {item.type === "lost" ? "🔴 Lost" : "🟢 Found"}
        </span>
        <StatusBadge status={item.status} />
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h1>

      <div className="flex gap-4 text-sm text-gray-500 mb-4">
        <span>📂 {item.category}</span>
        <span>📍 {item.ward}</span>
      </div>

      {item.description && (
        <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
      )}

      <div className="text-sm text-gray-400 mb-6">
        Posted by {item.posterName}
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        {canClaim && (
          <Link
            to={`/items/${id}/claim`}
            className="block text-center bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition"
          >
            ✋ Claim This Item
          </Link>
        )}

        {isOwner && item.status === "open" && (
          <Link
            to={`/items/${id}/verify`}
            className="block text-center bg-amber-500 text-white py-3 rounded-lg font-medium hover:bg-amber-600 transition"
          >
            📋 Review Claims
          </Link>
        )}

        {(item.status === "waiting_for_claim" || item.status === "waiting_for_claimant") && (
          <Link
            to={`/items/${id}/handoff`}
            className="block text-center bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition"
          >
            🤝 Go to Handoff
          </Link>
        )}

        {item.status === "completed" && (
          <div className="text-center py-4 text-gray-500">
            ✅ This item has been returned
          </div>
        )}
      </div>
    </div>
  );
}