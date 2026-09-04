import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getItem } from "../services/items";
import { createClaim } from "../services/claims";
import { useAuth } from "../context/AuthContext";
import Spinner from "../component/Spinner";

export default function ClaimItem() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [detail, setDetail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getItem(id).then(setItem);
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!detail.trim()) return alert("Please provide an identifying detail");

    setSubmitting(true);
    try {
      await createClaim({
        itemId: id,
        claimantId: currentUser.uid,
        detail: detail.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (!item) return <Spinner />;

  if (submitted) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <div className="text-5xl mb-4">📨</div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Claim Submitted</h2>
        <p className="text-gray-500 mb-6">
          The original poster will review your claim. You'll be notified when they respond.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700"
        >
          Back to Browse
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Claim: {item.title}
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        {item.type === "lost" ? "🔴 Lost" : "🟢 Found"} · {item.category} · {item.ward}
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-amber-800">
          <strong>How verification works:</strong> Describe a detail that proves you're the real{" "}
          {item.type === "lost" ? "owner" : "finder"}. The original poster will compare your answer
          to their private verification detail.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Describe an identifying detail
          </label>
          <textarea
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder={
              item.type === "lost"
                ? "e.g. There's a small scratch near the camera, and a sticker of a cat on the back"
                : "e.g. I found it near the bench in Ratna Park, it has a blue strap"
            }
            rows={4}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            required
          />
          <p className="text-xs text-gray-400 mt-1">
            Be specific — only you and the poster will see this during verification.
          </p>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Claim"}
        </button>
      </form>
    </div>
  );
}
