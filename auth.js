import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


// FIREBASE CONFIG
const firebaseConfig = {

  apiKey: "AIzaSyCAX6tX8cqDhVKnz0dzjyaz9LESkFV_jng",

  authDomain: "staxtup-2f112.firebaseapp.com",

  projectId: "staxtup-2f112",

  storageBucket: "staxtup-2f112.firebasestorage.app",

  messagingSenderId: "339219622231",

  appId: "1:339219622231:web:f46704eb90ae0f8120f612"

};


// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


// SIGNUP FUNCTION
window.signup = function(){

  let email =
  document.getElementById("email").value;

  let password =
  document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)

    .then(() => {

      alert("Account Created Successfully 🚀");

    })

    .catch((error) => {

      alert(error.message);

    });

};


// LOGIN FUNCTION
window.login = function(){

  let email =
  document.getElementById("email").value;

  let password =
  document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)

    .then(() => {

      alert("Login Successful 🚀");

      window.location.href = "dashboard.html";

    })

    .catch((error) => {

      alert(error.message);

    });

};