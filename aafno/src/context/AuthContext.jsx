import { createContext, useContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";
import { getUserProfile } from "../services/auth";
import { subscribeToProfile } from "../services/rewards";

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let profileUnsub = () => {};
    const unsub = onAuthStateChanged(auth, async (user) => {
      profileUnsub();
      setCurrentUser(user);
      if (user) {
        const p = await getUserProfile(user.uid);
        setProfile(p);
        profileUnsub = subscribeToProfile(user.uid, setProfile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => {
      profileUnsub();
      unsub();
    };
  }, []);

  const value = {
    user: currentUser,
    currentUser,
    profile,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
