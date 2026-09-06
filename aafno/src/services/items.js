import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  updateDoc,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export async function postItem(data) {
  const refDoc = await addDoc(collection(db, "items"), {
    ...data,
    status: "open",
    lostConfirmed: false,
    foundConfirmed: false,
    createdAt: serverTimestamp(),
  });
  return refDoc.id;
}

export async function getItem(id) {
  const snap = await getDoc(doc(db, "items", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function getItems({ category, ward, status } = {}) {
  let q = collection(db, "items");
  const filters = [];
  if (category) filters.push(where("category", "==", category));
  if (ward) filters.push(where("ward", "==", ward));
  if (status === "active") {
    filters.push(where("status", "in", ["open", "waiting_for_claim", "waiting_for_claimant"]));
  } else if (status) {
    filters.push(where("status", "==", status));
  }
  if (filters.length) q = query(q, ...filters, orderBy("createdAt", "desc"));
  else q = query(q, orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getMyItems(uid) {
  const q = query(
    collection(db, "items"),
    where("postedBy", "==", uid),
    orderBy("createdAt", "desc"),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateItemStatus(itemId, status, extra = {}) {
  await updateDoc(doc(db, "items", itemId), { status, ...extra });
}

export async function confirmHandoff(itemId, side) {
  const itemRef = doc(db, "items", itemId);
  let updatedItem;
  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(itemRef);
    if (!snapshot.exists()) throw new Error("This listing no longer exists.");
    const current = snapshot.data();
    const field = side === "lost" ? "lostConfirmed" : "foundConfirmed";
    const next = { ...current, [field]: true };
    const bothConfirmed = Boolean(next.lostConfirmed && next.foundConfirmed);
    transaction.update(itemRef, {
      [field]: true,
      ...(bothConfirmed
        ? {
            status: "completed",
            completedAt: serverTimestamp(),
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
          }
        : {}),
    });
    updatedItem = { id: snapshot.id, ...next, ...(bothConfirmed ? { status: "completed" } : {}) };
  });
  return updatedItem;
}

export async function markCompleted(itemId) {
  await updateDoc(doc(db, "items", itemId), {
    status: "completed",
    completedAt: serverTimestamp(),
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
  });
}

export const itemService = {
  create: postItem,
  getById: getItem,
  getItems,
  getMyItems,
  updateStatus: updateItemStatus,
  confirmHandoff,
  markCompleted,
};
