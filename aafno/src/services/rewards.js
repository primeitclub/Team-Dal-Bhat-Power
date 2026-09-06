import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export const pointsForItem = (item) =>
  ["Certificate", "Government Document", "Regular Document", "Documents"].includes(item?.category)
    ? 20
    : 10;

export function subscribeToProfile(uid, callback) {
  return onSnapshot(doc(db, "users", uid), (snap) => {
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
  });
}

export async function awardCompletionPoints(uid, item) {
  const userRef = doc(db, "users", uid);
  const eventRef = doc(db, "rewardEvents", `${item.id}_${uid}`);
  await runTransaction(db, async (transaction) => {
    const event = await transaction.get(eventRef);
    if (event.exists()) return;
    const user = await transaction.get(userRef);
    const data = user.exists() ? user.data() : {};
    const points = pointsForItem(item);
    transaction.set(userRef, {
      points: (data.points || 0) + points,
      confirmedReturns: (data.confirmedReturns || 0) + 1,
      completedItems: [...(data.completedItems || []), item.id],
    }, { merge: true });
    transaction.set(eventRef, { uid, itemId: item.id, points, createdAt: serverTimestamp() });
  });
}

export function subscribeToVouchers(uid, callback) {
  return onSnapshot(
    query(collection(db, "rewards"), orderBy("createdAt", "desc")),
    (snap) => callback(snap.docs
      .map((entry) => ({ id: entry.id, ...entry.data() }))
      .filter((reward) => reward.userId === uid)),
  );
}

export async function purchaseVoucher(uid, partner) {
  const userRef = doc(db, "users", uid);
  const rewardRef = doc(collection(db, "rewards"));
  const cost = partner.cost || 10;
  await runTransaction(db, async (transaction) => {
    const user = await transaction.get(userRef);
    const balance = user.exists() ? user.data().points || 0 : 0;
    if (balance < cost) throw new Error("You do not have enough points.");
    transaction.update(userRef, { points: balance - cost });
    transaction.set(rewardRef, {
      userId: uid,
      partnerName: partner.name,
      partnerEmoji: partner.emoji,
      voucherDescription: partner.voucher,
      voucherCode: `${partner.name.slice(0, 2).toUpperCase()}-${rewardRef.id.slice(0, 6).toUpperCase()}`,
      cost,
      createdAt: serverTimestamp(),
    });
  });
}

export function subscribeToLeaderboard(callback) {
  return onSnapshot(query(collection(db, "users"), orderBy("points", "desc")), (snap) => {
    callback(snap.docs
      .map((entry) => ({ id: entry.id, ...entry.data() }))
      .filter((user) => (user.points || 0) > 0)
      .slice(0, 10));
  });
}

export function subscribeToFinderOfMonth(callback) {
  return onSnapshot(query(collection(db, "rewardEvents"), orderBy("createdAt", "desc")), (snap) => {
    const now = new Date();
    const totals = new Map();
    snap.docs.forEach((entry) => {
      const event = entry.data();
      const date = event.createdAt?.toDate?.();
      if (!date || date.getFullYear() !== now.getFullYear() || date.getMonth() !== now.getMonth()) return;
      const current = totals.get(event.uid) || { uid: event.uid, points: 0, confirmedReturns: 0 };
      current.points += event.points || 0;
      current.confirmedReturns += 1;
      totals.set(event.uid, current);
    });
    getDocs(collection(db, "users")).then((users) => {
      const profiles = new Map(users.docs.map((entry) => [entry.id, entry.data()]));
      callback([...totals.values()]
        .map((entry) => {
          const profile = profiles.get(entry.uid) || {};
          return { ...entry, displayName: profile.displayName, username: profile.username };
        })
        .sort((a, b) => b.points - a.points)
        .slice(0, 10));
    });
  });
}
