import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

const STORAGE_KEY = "aafno_privacy_notice_seen";

export default function PrivacyNoticeDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) setOpen(true);
  }, []);

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-[var(--shadow-lg)]">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" />
            <path d="M9.5 11l1.7 1.7 3.3-3.4" />
          </svg>
        </div>
        <h2 className="mt-3 text-base font-extrabold text-ink-900">Before you browse</h2>
        <p className="mt-1.5 text-sm text-ink-500">
          Aafno only shows what's needed to identify an item. Contact details and private
          verification notes stay hidden until a claim is verified, and everything from a
          completed handoff is deleted after 24 hours.
        </p>
        <p className="mt-2 text-xs text-ink-400">
          Read the full{" "}
          <Link to="/privacy" onClick={dismiss} className="font-semibold text-brand-700">
            Privacy Policy
          </Link>
          .
        </p>
        <Button onClick={dismiss} block size="md" className="mt-4">
          Got it
        </Button>
      </div>
    </div>
  );
}
