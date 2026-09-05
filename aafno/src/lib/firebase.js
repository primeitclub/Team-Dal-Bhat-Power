import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
const firebaseConfig = {
  apiKey: "AIzaSyDJzi_TAHuT9f3Ap8_Nj8qqJlGOWZlYWeY",
  authDomain: "aafno-5efd0.firebaseapp.com",
  projectId: "aafno-5efd0",
  storageBucket: "aafno-5efd0.firebasestorage.app",
  messagingSenderId: "704984283210",
  appId: "1:704984283210:web:5ee67cf6b289a4aed24eb3",
  measurementId: "G-SCEL09QRHP",
};
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
