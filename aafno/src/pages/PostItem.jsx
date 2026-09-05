import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { itemService } from "../services/items";
import { CATEGORIES, DISTRICTS, isDocumentCategory } from "../lib/constants";

export default function PostItem() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [type, setType] = useState("lost");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [district, setDistrict] = useState("");
  const [description, setDescription] = useState("");
  const [documentName, setDocumentName] = useState("");
  const [documentId, setDocumentId] = useState("");
  const [issuedDate, setIssuedDate] = useState("");
  const [verificationQuestion, setVerificationQuestion] = useState("");
  const [verificationAnswer, setVerificationAnswer] = useState("");
  const [contact, setContact] = useState("");
  const [photo, setPhoto] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const isDoc = isDocumentCategory(category);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) return alert("Please log in to post an item.");
    if (!title || !category || !district) return alert("Fill required fields");
    if (!isDoc && (!verificationQuestion || !verificationAnswer))
      return alert("Add a verification question and its answer.");
    if (isDoc && !documentId.trim())
      return alert("Document ID is required for document listings.");
    if (!contact) return alert("Add a contact number so the matched party can reach you.");

    setSubmitting(true);
    try {
      let photoURL = "";
      if (photo) {
        const formData = new FormData();
        formData.append("photo", photo);
        const uploadResponse = await itemService.uploadPhoto(formData);
        photoURL = uploadResponse.data.url;
      }

      const itemId = await itemService.create({
        type,
        title,
        category,
        district,
        ward: district,
        description,
        documentName: isDoc ? documentName.trim() : "",
        documentId: isDoc ? documentId.trim() : "",
        issuedDate: isDoc && issuedDate
          ? `${issuedDate.slice(8, 10)}/${issuedDate.slice(5, 7)}/${issuedDate.slice(0, 4)}`
          : "",
        verificationQuestion: isDoc
          ? `What is the ID number on this ${category.toLowerCase()}?`
          : verificationQuestion.trim(),
        verificationAnswer: isDoc ? documentId.trim() : verificationAnswer.trim(),
        contact: contact.trim(),
        photoURL,
        postedBy: user.uid,
        posterName: user.displayName || user.email,
      });

      navigate(`/item/${itemId}`);
    } catch (err) {
      alert("Error posting: " + err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const fieldClass =
    "w-full rounded-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-800 focus:outline-none focus:border-brand-600";

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">
        Post a {type === "lost" ? "lost" : "found"} item
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        Report something you lost or found in your area.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* Type toggle */}
        <div className="flex gap-1 rounded-full bg-ink-100 p-1">
          {["lost", "found"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`flex-1 rounded-full py-2.5 text-sm font-bold transition ${
                type === t
                  ? t === "lost"
                    ? "bg-lost-600 text-white shadow-[0_6px_15px_rgba(225,29,72,0.25)]"
                    : "bg-success-600 text-white shadow-[0_6px_15px_rgba(22,163,74,0.25)]"
                  : "text-ink-500"
              }`}
            >
              {t === "lost" ? "Lost" : "Found"}
            </button>
          ))}
        </div>

        {/* Title */}
        <div>
          <label className="mb-1 block text-xs font-bold text-ink-700">Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Blue Samsung Galaxy S23"
            className={fieldClass}
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="mb-1 block text-xs font-bold text-ink-700">Category *</label>
          <select
            value={category}
            onChange={(e) => {
              const nextCategory = e.target.value;
              setCategory(nextCategory);
              if (!isDocumentCategory(nextCategory)) setIssuedDate("");
            }}
            className={fieldClass}
            required
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* District */}
        <div>
          <label className="mb-1 block text-xs font-bold text-ink-700">District *</label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className={fieldClass}
            required
          >
            <option value="">Select district</option>
            {DISTRICTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="mb-1 block text-xs font-bold text-ink-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Navy blue, small tear on the left strap…"
            rows={3}
            className={`${fieldClass} rounded-2xl`}
          />
        </div>

        {/* Document fields — only for document categories */}
        {isDoc && (
          <>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink-700">Document Name *</label>
              <input type="text" value={documentName} onChange={(e) => setDocumentName(e.target.value)} className={fieldClass} required />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink-700">Issue date <span className="font-normal text-ink-400">(optional)</span></label>
              <p className="mb-1 text-xs font-semibold text-brand-700">DD/MM/YYYY</p>
              <input
                type="date"
                value={issuedDate}
                onChange={(e) => setIssuedDate(e.target.value)}
                className={fieldClass}
              />
            </div>
          </>
        )}

        {/* Verification question — shown to claimers, answer kept private */}
        {isDoc ? (
          <>
            <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Document verification question *</p>
              <p className="mt-1 text-sm text-ink-700">
                What is the ID number on this {category.toLowerCase()}?
              </p>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink-700">Document ID *</label>
              <input
                type="text"
                value={documentId}
                onChange={(e) => setDocumentId(e.target.value)}
                placeholder="Enter the ID printed on the document"
                className={fieldClass}
                required
              />
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink-700">
                Verification question *{" "}
                <span className="font-semibold text-ink-400">(shown to claimers)</span>
              </label>
              <input
                type="text"
                value={verificationQuestion}
                onChange={(e) => setVerificationQuestion(e.target.value)}
                placeholder="e.g. What's inside the side pocket?"
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink-700">
                Expected answer{" "}
                <span className="font-semibold text-ink-400">(private — only you can see this)</span>
              </label>
              <input
                type="text"
                value={verificationAnswer}
                onChange={(e) => setVerificationAnswer(e.target.value)}
                placeholder="e.g. Green steel water bottle and a bus pass"
                className={fieldClass}
                required
              />
              <div className="mt-2 flex gap-2 rounded-xl bg-brand-50 px-3 py-2.5 text-xs text-brand-700">
                <svg className="h-4 w-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l7 3v6c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>
                <span>
                  The claimer earns the Verified Match — and contact sharing — only by matching
                  this answer. Never shared publicly.
                </span>
              </div>
            </div>
          </>
        )}
        {/* Contact — revealed to the matched party after verification */}
        <div>
          <label className="mb-1 block text-xs font-bold text-ink-700">Contact number *</label>
          <input
            type="tel"
            inputMode="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g. 98XXXXXXXX"
            className={fieldClass}
          />
          <p className="mt-1.5 text-xs text-ink-400">
            Shown only to the verified match for arranging the handoff.
          </p>
        </div>

        {/* Photo */}
        <div>
          <label className="mb-1 block text-xs font-bold text-ink-700">
            Photo <span className="font-semibold text-ink-400">(optional)</span>
          </label>
          <label className="block cursor-pointer rounded-2xl border-[1.5px] border-dashed border-ink-300 bg-ink-50 px-4 py-6 text-center text-sm text-ink-500">
            <svg className="mx-auto h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.2"/></svg>
            <div className="mt-1.5 font-bold text-ink-600">Add a photo</div>
            <div className="text-xs">Tap to upload · max 5MB</div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files[0])}
              className="hidden"
            />
          </label>
          {photo && (
            <p className="mt-1.5 text-xs font-semibold text-success-600">
              ✓ {photo.name}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-brand-700 py-3.5 text-sm font-bold text-white shadow-[0_6px_15px_rgba(98,70,234,0.22)] transition hover:bg-brand-800 disabled:opacity-50"
        >
          {submitting ? "Posting..." : "Submit post"}
        </button>
      </form>
    </div>
  );
}