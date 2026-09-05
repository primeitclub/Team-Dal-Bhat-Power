import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { itemService } from "../services/items";
import { CATEGORIES, WARDS } from "../lib/constants";

export default function PostItem() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [type, setType] = useState("lost");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [ward, setWard] = useState("");
  const [description, setDescription] = useState("");
  const [verificationDetail, setVerificationDetail] = useState("");
  const [photo, setPhoto] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) return alert("Please log in to post an item.");
    if (!title || !category || !ward) return alert("Fill required fields");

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
        ward,
        description,
        verificationDetail,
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

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Post a {type === "lost" ? "Lost" : "Found"} Item
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type toggle */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          {["lost", "found"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition ${
                type === t
                  ? t === "lost"
                    ? "bg-red-500 text-white"
                    : "bg-emerald-500 text-white"
                  : "text-gray-500"
              }`}
            >
              {t === "lost" ? "🔴 Lost" : "🟢 Found"}
            </button>
          ))}
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Blue Samsung Galaxy S23"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
            required
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Ward */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ward / Area *
          </label>
          <select
            value={ward}
            onChange={(e) => setWard(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white"
            required
          >
            <option value="">Select ward</option>
            {WARDS.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Where did you lose/find it? Any distinguishing features?"
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        {/* Verification detail */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Verification Detail{" "}
            <span className="text-gray-400">(only you can see this)</span>
          </label>
          <input
            type="text"
            value={verificationDetail}
            onChange={(e) => setVerificationDetail(e.target.value)}
            placeholder="e.g. Secret scratch on back, sticker under case"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
          />
          <p className="text-xs text-gray-400 mt-1">
            A detail only the real owner/finder would know. Used to verify
            claims.
          </p>
        </div>

        {/* Photo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Photo
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition disabled:opacity-50"
        >
          {submitting ? "Posting..." : "Post Item"}
        </button>
      </form>
    </div>
  );
}
