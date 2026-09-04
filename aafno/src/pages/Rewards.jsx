import { QRCodeSVG } from "qrcode.react";

// TODO: replace with getRewardsForUser(currentUser.uid) from src/services/rewards.js
const MOCK_REWARDS = [
  { id: "r1", partnerName: "Himalayan Java", partnerEmoji: "☕", voucherDescription: "10% off any drink", voucherCode: "HJ7X2KQ9", createdAt: Date.now() - 86400000 },
  { id: "r2", partnerName: "City Stationery", partnerEmoji: "📓", voucherDescription: "Free notebook", voucherCode: "CS4M1PLZ", createdAt: Date.now() - 3 * 86400000 },
];

export default function Rewards() {
  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <h1 className="text-xl font-extrabold text-ink-900">Your rewards</h1>
      <p className="mt-1 text-sm text-ink-500">
        Vouchers earned for confirmed returns. Show the QR code in-store to redeem.
      </p>

      {MOCK_REWARDS.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-ink-300 bg-ink-50 p-6 text-center text-sm text-ink-500">
          No rewards yet — return a found item to earn your first voucher.
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-4">
          {MOCK_REWARDS.map((r) => (
            <div key={r.id} className="flex items-center gap-4 rounded-xl border border-ink-200 bg-white p-4 shadow-[var(--shadow-soft)]">
              <div className="rounded-xl border border-ink-200 bg-white p-2.5">
                <QRCodeSVG value={r.voucherCode} size={92} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-sm font-extrabold text-ink-900">
                  <span>{r.partnerEmoji}</span>
                  <span>{r.partnerName}</span>
                </div>
                <p className="mt-1 text-sm text-ink-600">{r.voucherDescription}</p>
                <p className="mt-2 font-mono text-xs tracking-wider text-ink-400">{r.voucherCode}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
