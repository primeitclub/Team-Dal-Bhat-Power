import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getItem, updateItemStatus } from "../services/items";
import { getClaimsForItem, verifyClaim, rejectClaim } from "../services/claims";
import { useAuth } from "../context/AuthContext";
import Spinner from "../component/Spinner";

export default function VerifyClaim() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const [itemData, claimsData] = await Promise.all([
      getItem(id),
      getClaimsForItem(id),
    ]);
    setItem(itemData);
    setClaims(claimsData.filter((c) => c.status === "pending"));
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [id]);

  async function handleVerify(claimId) {
    await verifyClaim(claimId);
    // update item status based on type
    const newStatus = item.type === "lost" ? "waiting_for_claim" : "waiting_for_claimant";
    await updateItemStatus(id, newStatus);
    navigate(`/item/${id}/handoff`);
  }

  async function handleReject(claimId) {
    await rejectClaim(claimId);
    load(); // refresh claims list
  }

  if (loading) return <Spinner />;
  if (!item) return <div className="text-center py-16 text-gray-400">Item not found</div>;

  if (item.postedBy !== currentUser.uid) {
    return (
      <div className="text-center py-16 text-gray-400">
        Only the original poster can verify claims.
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Review Claims</h1>
      <p className="text-sm text-gray-500 mb-6">
        For: <strong>{item.title}</strong> · {item.type === "lost" ? "🔴 Lost" : "🟢 Found"}
      </p>

      {/* Show poster's own verification detail */}
      {item.verificationDetail && (
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-6">
          <p className="text-xs font-medium text-teal-600 mb-1">Your verification detail (private):</p>
          <p className="text-sm text-teal-800">{item.verificationDetail}</p>
        </div>
      )}

      {claims.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-3xl mb-2">📭</p>
          <p>No pending claims yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {claims.map((claim) => (
            <div key={claim.id} className="bg-white border border-gray-200 rounded-xl p-4">
              <p className="text-xs text-gray-400 mb-2">
                Claim ID: {claim.id.slice(0, 8)}...
              </p>
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <p className="text-xs font-medium text-gray-500 mb-1">Claimant's answer:</p>
                <p className="text-sm text-gray-800">{claim.detail}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleVerify(claim.id)}
                  className="flex-1 bg-emerald-600 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-emerald-700 transition"
                >
                  ✅ Match — Verify
                </button>
                <button
                  onClick={() => handleReject(claim.id)}
                  className="flex-1 bg-gray-200 text-gray-700 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-300 transition"
                >
                  ❌ No Match — Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => navigate(`/item/${id}`)}
        className="mt-6 w-full text-center text-teal-600 text-sm font-medium hover:underline"
      >
        ← Back to item
      </button>
    </div>
  );
}
