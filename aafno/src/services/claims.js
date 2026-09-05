import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export async function createClaim({ itemId, claimantId, name, contact, detail, status = "pending" }) {
  const ref = await addDoc(collection(db, "claims"), {
    itemId,
    claimantId,
    name,
    contact,
    detail,
    status,
    verifiedAt: status === "verified" ? serverTimestamp() : null,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getClaimsForItem(itemId) {
  const q = query(collection(db, "claims"), where("itemId", "==", itemId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getMyClaims(claimantId) {
  const q = query(
    collection(db, "claims"),
    where("claimantId", "==", claimantId),
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getClaim(claimId) {
  const snap = await getDoc(doc(db, "claims", claimId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function verifyClaim(claimId) {
  await updateDoc(doc(db, "claims", claimId), { status: "verified" });
}

export async function rejectClaim(claimId) {
  await updateDoc(doc(db, "claims", claimId), { status: "rejected" });
}
