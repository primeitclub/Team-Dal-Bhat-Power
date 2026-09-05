import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export async function signup(email, password, displayName) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName });
  await setDoc(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    email,
    displayName,
    phone: "",
    points: 0,
    confirmedReturns: 0,
    createdAt: serverTimestamp(),
  });
  return cred.user;
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function loginWithGoogle() {
  const cred = await signInWithPopup(auth, new GoogleAuthProvider());
  const existing = await getUserProfile(cred.user.uid);
  if (!existing) {
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      email: cred.user.email || "",
      displayName: cred.user.displayName || "",
      phone: cred.user.phoneNumber || "",
      points: 0,
      confirmedReturns: 0,
      createdAt: serverTimestamp(),
    });
  }
  return cred.user;
}

export function createPhoneVerifier(containerId) {
  return new RecaptchaVerifier(auth, containerId, { size: "invisible" });
}

export async function loginWithPhone(phone, verifier) {
  return signInWithPhoneNumber(auth, phone, verifier);
}

export async function savePhoneProfile(user, displayName) {
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: user.email || "",
    displayName: displayName || "",
    phone: user.phoneNumber || "",
    points: 0,
    confirmedReturns: 0,
    createdAt: serverTimestamp(),
  }, { merge: true });
}

export async function logout() {
  await signOut(auth);
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}
