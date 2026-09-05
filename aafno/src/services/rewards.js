import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit as fbLimit,
  doc,
  updateDoc,
  increment,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { PARTNERS } from "../lib/constants";

function generateVoucherCode() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

export async function generateReward(userId, itemId) {
  const partner = PARTNERS[Math.floor(Math.random() * PARTNERS.length)];
  const code = generateVoucherCode();
  const ref = await addDoc(collection(db, "rewards"), {
    userId,
    itemId,
    partnerName: partner.name,
    partnerEmoji: partner.emoji,
    voucherDescription: partner.voucher,
    voucherCode: code,
    createdAt: serverTimestamp(),
  });
  await updateDoc(doc(db, "users", userId), {
    confirmedReturns: increment(1),
  });
  return {
    id: ref.id,
    partnerName: partner.name,
    voucherCode: code,
    voucherDescription: partner.voucher,
    partnerEmoji: partner.emoji,
  };
}

export async function getRewardsForUser(userId) {
  const q = query(
    collection(db, "rewards"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getLeaderboard() {
  const q = query(
    collection(db, "users"),
    orderBy("confirmedReturns", "desc"),
    fbLimit(10),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
