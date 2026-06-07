import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔥 Firebase Config (YOUR REAL PROJECT)
const firebaseConfig = {
  apiKey: "AIzaSyCAX6tX8cqDhVKnz0dzjyaz9LESkFV_jng",
  authDomain: "staxtup-2f112.firebaseapp.com",
  projectId: "staxtup-2f112",
  storageBucket: "staxtup-2f112.firebasestorage.app",
  messagingSenderId: "339219622231",
  appId: "1:339219622231:web:f46704eb90ae0f8120f612"
};

// 🚀 Init Firebase
const app = initializeApp(firebaseConfig);



// 🔐 Export services
export const auth = getAuth(app);
export const db = getFirestore(app);