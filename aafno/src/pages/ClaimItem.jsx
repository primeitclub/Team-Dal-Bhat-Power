import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { itemService } from "../services/items";
import { createClaim } from "../services/claims";
import { verifyAnswers } from "../utils/verify";
import Button from "../component/Button";

export default function ClaimItem() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    documentName: "",
    issuedDate: "",
    answer: "",
  });
  const [error, setError] = useState("");
  const [wrong, setWrong] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    itemService.getById(id).then((data) => {
      setItem(data);
      setLoading(false);
    });
  }, [id]);

  const isDoc = item && (item.documentName != null || item.issuedDate != null);

  const canSubmit = form.name.trim() && form.contact.trim() &&
    (isDoc
      ? form.documentName.trim() && form.issuedDate.trim()
      : form.answer.trim());

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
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
        name: form.name.trim(),
        contact: form.contact.trim(),
        detail: isDoc
          ? `${form.documentName.trim()} · ${form.issuedDate}`
          : form.answer.trim(),
        status: "verified",
      });

      // Match confirmed: item moves to the waiting/handoff state, then show
      // the Verified Match page with shared contacts.
      const nextStatus =
        item.type === "lost" ? "waiting_for_claim" : "waiting_for_claimant";
      await itemService.updateStatus(id, nextStatus);

      navigate(`/item/${id}/verified`, { replace: true });
    } catch (err) {
      setError(err.message || "Could not submit claim.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !item) {
    return <div className="flex h-[60vh] items-center justify-center text-ink-400">Loading…</div>;
  }

  const actionLabel = item.type === "lost" ? "I found this" : "Claim this item";

  return (
    <div className="mx-auto max-w-lg p-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-ink-900">Verify your claim</h1>
        <p className="mt-1 text-sm text-ink-500">
          Answer the question{" "}
          {isDoc
            ? "against the document listed"
            : "about this item"}{" "}
          to prove it's the right match. Contacts are shared only after you verify.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-ink-700 mb-1">Your name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800 focus:outline-none focus:border-brand-600"
            placeholder="e.g. Sumit Shrestha"
          />
        </div>

        {/* Document verification — the document name & issue date questions */}
        {isDoc && (
          <>
            <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
                Document verification
              </p>
            </div>
            <div>
              <label className="block text-sm font-bold text-ink-700 mb-1">
                Document name *
              </label>
              <input
                type="text"
                value={form.documentName}
                onChange={(e) => setForm({ ...form, documentName: e.target.value })}
                className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800 focus:outline-none focus:border-brand-600"
                placeholder="Exact name / number on the document"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-ink-700 mb-1">
                Issue date *
              </label>
              <input
                type="date"
                value={form.issuedDate}
                onChange={(e) => setForm({ ...form, issuedDate: e.target.value })}
                className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800 focus:outline-none focus:border-brand-600"
              />
            </div>
          </>
        )}

        {/* Non-document verification — the posted private question */}
        {!isDoc && (
          <>
            <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
                Verification question
              </p>
              <p className="mt-1 text-sm text-ink-700">
                {item.verificationQuestion || "Describe a detail only the real owner would know."}
              </p>
            </div>
            <div>
              <label className="block text-sm font-bold text-ink-700 mb-1">
                Your answer *
              </label>
              <textarea
                rows={3}
                value={form.answer}
                onChange={(e) => setForm({ ...form, answer: e.target.value })}
                className="w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800 focus:outline-none focus:border-brand-600"
                placeholder="A detail only the real owner would know…"
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-sm font-bold text-ink-700 mb-1">Contact number *</label>
          <input
            type="tel"
            inputMode="tel"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            className="w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800 focus:outline-none focus:border-brand-600"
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