import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getItem, confirmHandoff, markCompleted } from "../services/items";
import { generateReward } from "../services/rewards";
import { getUserProfile } from "../services/auth";
import { useAuth } from "../context/AuthContext";
import Spinner from "../component/Spinner";
import StatusBadge from "../component/StatusBadge";

export default function Handoff() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [posterProfile, setPosterProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);

  const userRole = item?.postedBy === currentUser.uid
    ? (item.type === "lost" ? "lost" : "found")
    : (item.type === "lost" ? "found" : "lost");

  async function load() {
    const itemData = await getItem(id);
    setItem(itemData);
    if (itemData) {
      const poster = await getUserProfile(itemData.postedBy);
      setPosterProfile(poster);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [id]);

  async function handleConfirm() {
    setConfirming(true);
    try {
      await confirmHandoff(id, userRole);

      // refetch to check if both sides confirmed
      const updated = await getItem(id);
      if (updated.lostConfirmed && updated.foundConfirmed) {
        await markCompleted(id);
        // generate reward for the finder
        const finderId = updated.type === "lost" ? updated.claimantId : updated.postedBy;
        if (finderId) {
          await generateReward(finderId, id);
        }
        navigate("/completed");
      } else {
        setItem(updated);
      }
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setConfirming(false);
    }
  }

  if (loading) return <Spinner />;
  if (!item) return <div className="text-center py-16 text-gray-400">Item not found</div>;

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">🤝 Handoff</h1>
      <p className="text-sm text-gray-500 mb-6">
        {item.title} · <StatusBadge status={item.status} />
      </p>

      {/* Status info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-800">
          <strong>How it works:</strong> Meet in person, exchange the item, then both sides confirm
          below. The finder gets a reward voucher once both confirm.
        </p>
      </div>

      {/* Confirmation buttons */}
      <div className="space-y-3">
        <button
          onClick={handleConfirm}
          disabled={confirming || (userRole === "lost" ? item.lostConfirmed : item.foundConfirmed)}
          className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {confirming
            ? "Confirming..."
            : userRole === "lost"
              ? item.lostConfirmed
                ? "✅ You already confirmed"
                : "📦 I received it — Claimed"
              : item.foundConfirmed
                ? "✅ You already confirmed"
                : "🤝 I gave it — Given"}
        </button>
      </div>

      {/* Progress */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className={`p-3 rounded-lg text-center text-sm ${
          item.lostConfirmed ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-500"
        }`}>
          {item.type === "lost" ? "Owner" : "Finder"}:{" "}
          {item.lostConfirmed ? "✅ Confirmed" : "⏳ Waiting"}
        </div>
        <div className={`p-3 rounded-lg text-center text-sm ${
          item.foundConfirmed ? "bg-emerald-100 text-emerald-800" : "bg-gray-100 text-gray-500"
        }`}>
          {item.type === "lost" ? "Finder" : "Owner"}:{" "}
          {item.foundConfirmed ? "✅ Confirmed" : "⏳ Waiting"}
        </div>
      </div>

      <button
        onClick={() => navigate(`/item/${id}`)}
        className="mt-6 w-full text-center text-teal-600 text-sm font-medium hover:underline"
      >
        ← Back to item
      </button>
    </div>
  );
}
