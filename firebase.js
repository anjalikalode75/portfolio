/* =========================================================
   FIREBASE CONFIGURATION (v9 Modular SDK via CDN)
   ---------------------------------------------------------
   👉 STEP 1: Go to https://console.firebase.google.com/
   👉 STEP 2: Create a project → Add a Web App
   👉 STEP 3: Enable Authentication → Sign-in method →
             "Email/Password" → Enable → Save
   👉 STEP 4: Copy your config values from Project Settings
             and PASTE them below (replace the placeholders).
   ========================================================= */

import { initializeApp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ⬇️ PASTE YOUR FIREBASE CONFIG HERE ⬇️
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDxW47U6mzKUvGjYNCj5mzE1LNx_Pvknm4",
  authDomain: "portfolio-c0381.firebaseapp.com",
  projectId: "portfolio-c0381",
  storageBucket: "portfolio-c0381.firebasestorage.app",
  messagingSenderId: "686198642810",
  appId: "1:686198642810:web:c6663199cedb17659c43c3",
  measurementId: "G-THVSR6GKKV"
};

// Initialize
const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Keep user logged-in across refreshes / tabs
setPersistence(auth, browserLocalPersistence)
  .catch((err) => console.error("Persistence error:", err));

export { auth };
