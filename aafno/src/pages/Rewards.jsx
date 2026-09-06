import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useAuth } from "../context/AuthContext";
import { subscribeToVouchers } from "../services/rewards";
import { purchaseVoucher } from "../services/rewards";
import { PARTNERS } from "../lib/constants";

export default function Rewards() {
  const { user, profile } = useAuth();
  const [rewards, setRewards] = useState([]);
  const [buying, setBuying] = useState("");
  const points = profile?.points || 0;
  useEffect(() => user ? subscribeToVouchers(user.uid, setRewards) : undefined, [user]);
  async function buy(partner) {
    if (!user || buying) return;
    setBuying(partner.name);
    try {
      await purchaseVoucher(user.uid, partner);
    } catch (error) {
      alert(error.message);
    } finally {
      setBuying("");
    }
  }
  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <h1 className="text-xl font-extrabold text-ink-900">Your rewards</h1>
      <p className="mt-1 text-sm text-ink-500">
        Vouchers earned for confirmed returns. Show the QR code in-store to redeem.
      </p>
      <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Your balance</p>
        <p className="mt-1 text-3xl font-extrabold text-brand-800">{profile?.points || 0} points</p>
      </div>
      <div className="mt-5">
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-ink-500">Buy a voucher</h2>
        <div className="mt-3 grid gap-2">
          {PARTNERS.map((partner) => (
            <button key={partner.name} type="button" onClick={() => buy(partner)} disabled={Boolean(buying) || points < (partner.cost || 10)} className="flex items-center justify-between rounded-xl border border-ink-200 bg-white px-4 py-3 text-left text-sm transition hover:border-brand-200 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-50">
              <span><span className="mr-2">{partner.emoji}</span><strong>{partner.name}</strong><span className="ml-2 text-ink-500">{partner.voucher}</span></span>
              <span className="font-bold text-brand-700">{partner.cost || 10} pts</span>
            </button>
          ))}
        </div>
      </div>

      {rewards.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-ink-300 bg-ink-50 p-6 text-center text-sm text-ink-500">
          No rewards yet — return a found item to earn your first voucher.
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-4">
          {rewards.map((r) => (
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
