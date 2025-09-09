import React, { useContext, useState, createContext, useEffect } from 'react';
import { auth, db } from './firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';


const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  function signup(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function signInWithGoogle() {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
  }

  async function toggleFavorite(listingId) {
    if (!currentUser) return;
    const userDocRef = doc(db, 'users', currentUser.uid);
    const isFavorited = favorites.includes(listingId);

    if (isFavorited) {
      await updateDoc(userDocRef, { favorites: arrayRemove(listingId) });
      setFavorites(prev => prev.filter(id => id !== listingId));
    } else {
      await updateDoc(userDocRef, { favorites: arrayUnion(listingId) });
      setFavorites(prev => [...prev, listingId]);
    }
  }

  // Function to manually reload user data from Firestore
  async function reloadUser() {
    if (auth.currentUser) {
      const user = auth.currentUser;
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        setCurrentUser({ ...user, ...userDocSnap.data() });
      }
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async user => {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        const userDocSnap = await getDoc(userDocRef);
        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          setCurrentUser({ ...user, ...userData }); // Combine auth user with firestore data (like role)
          setFavorites(userData.favorites || []);
        } else {
          // Create a new document for a new user
          const newUser = { email: user.email, favorites: [], role: 'user' };
          await setDoc(userDocRef, newUser);
          setCurrentUser({ ...user, ...newUser });
          setFavorites([]);
        }
      } else {
        setCurrentUser(null);
        setFavorites([]);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    favorites,
    login,
    logout,
    signup,
    signInWithGoogle,
    reloadUser,
    toggleFavorite,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}