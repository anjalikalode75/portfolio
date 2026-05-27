/* =========================================================
   AUTH LOGIC — Login / Signup / Logout / Session
   Uses Firebase v9 Modular SDK
   ========================================================= */

import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* ---------- Friendly error messages ---------- */
function prettyError(code) {
  const map = {
    "auth/invalid-email":        "Please enter a valid email.",
    "auth/missing-password":     "Please enter your password.",
    "auth/weak-password":        "Password should be at least 6 characters.",
    "auth/email-already-in-use": "This email is already registered.",
    "auth/invalid-credential":   "Incorrect email or password.",
    "auth/user-not-found":       "No account found with this email.",
    "auth/wrong-password":       "Incorrect password.",
    "auth/too-many-requests":    "Too many attempts. Try again later.",
    "auth/network-request-failed":"Network error. Check your connection."
  };
  return map[code] || "Something went wrong. Please try again.";
}

/* ---------- Toast (matches portfolio style) ---------- */
function toast(msg) {
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const t = document.createElement("div");
  t.className = "toast";
  t.innerText = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("show-toast"), 100);
  setTimeout(() => {
    t.classList.remove("show-toast");
    setTimeout(() => t.remove(), 400);
  }, 3000);
}

/* ---------- SIGNUP ---------- */
const signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email    = signupForm.email.value.trim();
    const password = signupForm.password.value;

    if (!email || !password) {
      toast("Please fill in all fields");
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast("Account created successfully 💜");
      setTimeout(() => (window.location.href = "index.html"), 900);
    } catch (err) {
      console.error(err);
      toast(prettyError(err.code));
    }
  });
}

/* ---------- LOGIN ---------- */
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email    = loginForm.email.value.trim();
    const password = loginForm.password.value;

    if (!email || !password) {
      toast("Please fill in all fields");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast("Login successful 💜");
      setTimeout(() => (window.location.href = "index.html"), 900);
    } catch (err) {
      console.error(err);
      toast(prettyError(err.code));
    }
  });
}

/* ---------- LOGOUT ---------- */
const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      toast("Logged out");
      setTimeout(() => (window.location.href = "login.html"), 700);
    } catch (err) {
      console.error(err);
      toast("Logout failed");
    }
  });
}

/* ---------- PERSISTENT SESSION ---------- */
onAuthStateChanged(auth, (user) => {
  const status = document.getElementById("user-status");
  if (status) {
    status.textContent = user
      ? `Signed in as ${user.email}`
      : "Not signed in";
  }
});
