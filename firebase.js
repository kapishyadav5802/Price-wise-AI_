// firebase.js — Firebase initialization
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCqqyQmR56JIDy_T1E2HpHJkFro1IczJ1w",
  authDomain: "pricewise-ai-ce657.firebaseapp.com",
  projectId: "pricewise-ai-ce657",
  storageBucket: "pricewise-ai-ce657.firebasestorage.app",
  messagingSenderId: "211406429594",
  appId: "1:211406429594:web:daa8d8da904ac1c187ee23",
  measurementId: "G-MCDCWLXJ0V",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Request account selection every time so user can pick a saved Gmail
googleProvider.setCustomParameters({ prompt: "select_account" });

// Analytics (optional — safe to remove if not needed)
export const analytics = getAnalytics(app);

export default app;
