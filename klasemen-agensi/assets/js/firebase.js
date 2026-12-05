import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

export * from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
export * from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Ganti dengan config dari Firebase Console > Project settings > Your apps (Web)
const app = initializeApp({
  apiKey: "AIzaSyA8GxAwr5aVuXbAmE7zMmtp-iUr1166FXg",
  authDomain: "klasement-9c0e7.firebaseapp.com",
  projectId: "klasement-9c0e7",
  appId: "1:840489617723:web:2273f6d4109c32fe690f1e",
});

export const db = getFirestore(app);
export const auth = getAuth(app);
