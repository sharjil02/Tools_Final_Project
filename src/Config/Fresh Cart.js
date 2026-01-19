// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD3XhR2yStIV2fImhsA9z3AfiwSyX9-Nig",
  authDomain: "fresh-cart-38e66.firebaseapp.com",
  projectId: "fresh-cart-38e66",
  storageBucket: "fresh-cart-38e66.firebasestorage.app",
  messagingSenderId: "671999250098",
  appId: "1:671999250098:web:8119c29b2bc7d2eae943ab",
  measurementId: "G-G4Q9VSLS5L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);