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
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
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
  await uploadBytes(storageRef, rawFile);
  const url = await getDownloadURL(storageRef);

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
  if (status) filters.push(where("status", "==", status));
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

export async function updateItemStatus(itemId, status) {
  await updateDoc(doc(db, "items", itemId), { status });
}

export async function confirmHandoff(itemId, side) {
  const field = side === "lost" ? "lostConfirmed" : "foundConfirmed";
  await updateDoc(doc(db, "items", itemId), { [field]: true });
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
