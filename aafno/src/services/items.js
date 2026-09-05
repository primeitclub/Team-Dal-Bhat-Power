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
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from "../lib/firebase";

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

export async function uploadPhoto(fileOrFormData) {
  const rawFile =
    fileOrFormData instanceof FormData
      ? fileOrFormData.get("photo")
      : fileOrFormData;
  if (!rawFile) {
    return { data: { url: "" } };
  }

  const fileName = `${Date.now()}-${rawFile.name?.replace(/\s+/g, "_") ?? "photo"}`;
  const storageRef = ref(storage, `items/${fileName}`);

  console.log("[uploadPhoto] starting", rawFile.name, rawFile.type, (rawFile.size / 1024).toFixed(0) + "KB");

  const task = uploadBytesResumable(storageRef, rawFile, {
    contentType: rawFile.type || "image/jpeg",
  });

  const snap = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Upload timed out after 30s — check Network tab: is firebasestorage.googleapis.com pending/blocked?")), 30_000);
    task.on(
      "state_changed",
      (s) => console.log(`[uploadPhoto] ${((s.bytesTransferred / s.totalBytes) * 100).toFixed(0)}%`),
      (err) => { clearTimeout(timer); console.error("[uploadPhoto] error", err.code, err.message); reject(err); },
      () => { clearTimeout(timer); resolve(task.snapshot); },
    );
  });

  console.log("[uploadPhoto] uploaded, fetching download URL");
  const url = await getDownloadURL(snap.ref);
  console.log("[uploadPhoto] url", url);
  return { data: { url } };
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
  uploadPhoto,
  getItems,
  getMyItems,
  updateStatus: updateItemStatus,
  confirmHandoff,
  markCompleted,
};
