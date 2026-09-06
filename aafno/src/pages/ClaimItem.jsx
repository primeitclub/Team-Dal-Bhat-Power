import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { itemService } from "../services/items";
import { createClaim } from "../services/claims";
import { verifyAnswers } from "../utils/verify";
import { isDocumentCategory } from "../lib/constants";
import Button from "../component/Button";

export default function ClaimItem() {
  const { id } = useParams();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [form, setForm] = useState({
    contact: "",
    answer: "",
  });
  const [error, setError] = useState("");
  const [wrong, setWrong] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Load item on mount
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    itemService.getById(id).then((data) => {
      if (!cancelled) {
        setItem(data);
        setLoading(false);
      }
    }).catch((err) => {
      if (!cancelled) {
        setError(err.message || "Could not load this listing.");
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  const isDoc = item && (
    isDocumentCategory(item.category) ||
    item.documentId != null ||
    item.documentName != null
  );

  // Determine the verification question to display
  const verificationQuestionDisplay = item
    ? item.verificationQuestion ||
      (isDoc ? `What is the ID number on this ${item.category.toLowerCase()}?` : "Describe a detail only the real owner would know.")
    : "";

  const canSubmit = form.contact.trim() && form.answer.trim();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setWrong(false); // Reset wrong state on each attempt
    if (!canSubmit) return;
    setSubmitting(true);
    try {
      if (!verifyAnswers(item, form)) {
        // Wrong answer — clear the private answers, never proceed.
        setWrong(true);
        setSubmitting(false);
        return;
      }

      const claimId = await createClaim({
        itemId: id,
        claimantId: user.uid,
        name: profile?.username || user.displayName || user.email || "Verified user",
        contact: form.contact.trim(),
        detail: form.answer.trim(),
        status: "verified",
      });
      sessionStorage.setItem(`aafno:verified:${id}`, "true");

      // Match confirmed: item moves to the waiting/handoff state, then show
      // the Verified Match page with shared contacts.
      const nextStatus =
        item.type === "lost" ? "waiting_for_claim" : "waiting_for_claimant";
      await itemService.updateStatus(id, nextStatus, { matchedClaimantId: user.uid });

      navigate(`/item/${id}/verified`, { replace: true });
    } catch (err) {
      setError(err.message || "Could not submit claim.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !item) {
    return <div className="flex h-[60vh] items-center justify-center">Loading…</div>;
  }

  const actionLabel = item.type === "lost" ? "I found this" : "Claim this item";

  return (
    <div className="mx-auto max-w-lg p-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-ink-900">Verify your claim</h1>
        <p className="mt-1 text-sm text-ink-500">
          Answer the question{" "}
          {verificationQuestionDisplay}
          to prove it's the right match. Contacts are shared only after you verify.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {item.photoURL && (
          <img src={item.photoURL} alt="Private listing" className="h-52 w-full rounded-2xl object-cover blur-xl" />
        )}
        {/* Verification question — unified for all item types */}
        <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
            Verification question
          </p>
          <p className="mt-1 text-sm text-ink-700">{verificationQuestionDisplay}</p>
        </div>
        <div>
          <label className="block text-sm font-bold text-ink-700 mb-1">
            Your answer *
          </label>
          <textarea
            rows={3}
            value={form.answer}
            onChange={(e) => setForm({ ...form, answer: e.target.value })}
            className="form-input w-full rounded-xl px-4 py-3 text-sm"
            placeholder={isDoc
              ? "Enter the ID number from the document"
              : "A detail only the real owner would know…"}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-ink-700 mb-1">Contact number *</label>
          <input
            type="tel"
            inputMode="tel"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            className="form-input w-full px-4 py-3 text-sm"
            placeholder="e.g. 98XXXXXXXX"
          />
          <p className="mt-1.5 text-xs text-ink-400">
            Shared with the matched party only after your answers verify.
          </p>
        </div>

        {wrong && (
          <div className="rounded-xl bg-lost-50 px-4 py-3 text-sm font-semibold text-lost-700">
            ✕ Wrong answer. The details you entered don't match this listing. Check and
            try again.
          </div>
        )}
        {error && (
          <div className="rounded-xl bg-lost-50 px-4 py-3 text-sm font-semibold text-lost-700">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <Button
            as={Link}
            to={`/item/${id}`}
            variant="outline"
            className="flex-none"
          >
            Cancel
          </Button>
          <Button type="submit" size="lg" block disabled={submitting || !canSubmit}>
            {submitting ? "Checking…" : actionLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}