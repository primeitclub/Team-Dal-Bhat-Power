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
import { collection, doc, setDoc, getDoc, getDocs, query, where, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

export async function signup(email, password, username) {
  const normalizedUsername = username.trim().toLowerCase();
  if (!normalizedUsername) throw new Error("Username is required.");
  const existing = await getDocs(query(collection(db, "users"), where("username", "==", normalizedUsername)));
  if (!existing.empty) throw new Error("That username is already taken.");
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: username.trim() });
  await setDoc(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    email,
    displayName: username.trim(),
    username: normalizedUsername,
    phone: "",
    points: 0,
    confirmedReturns: 0,
    createdAt: serverTimestamp(),
  });
  return cred.user;
}

export async function login(emailOrUsername, password) {
  let email = emailOrUsername;
  if (!emailOrUsername.includes("@")) {
    const snapshot = await getDocs(query(collection(db, "users"), where("username", "==", emailOrUsername.trim().toLowerCase())));
    email = snapshot.docs[0]?.data()?.email;
    if (!email) throw new Error("Incorrect email/username or password.");
  }
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  } catch (error) {
    if (error.code === "auth/invalid-credential" || error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
      throw new Error("Incorrect email/username or password.");
    }
    throw error;
  }
}

export async function loginWithGoogle() {
  const cred = await signInWithPopup(auth, new GoogleAuthProvider());
  const existing = await getUserProfile(cred.user.uid);
  if (!existing) {
    await setDoc(doc(db, "users", cred.user.uid), {
      uid: cred.user.uid,
      email: cred.user.email || "",
      displayName: cred.user.displayName || "",
      username: (cred.user.displayName || "user").toLowerCase().replace(/\s+/g, ""),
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

export async function savePhoneProfile(user, username) {
  const normalizedUsername = username?.trim().toLowerCase();
  if (!normalizedUsername) throw new Error("Username is required.");
  const existing = await getDocs(query(collection(db, "users"), where("username", "==", normalizedUsername)));
  if (!existing.empty && existing.docs[0].id !== user.uid) throw new Error("That username is already taken.");
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: user.email || "",
    displayName: username.trim(),
    username: normalizedUsername,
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
