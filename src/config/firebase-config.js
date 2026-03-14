import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCu8_ObGo8e2zaqHPtJXxsQ-uRHOhvCzYA",
  authDomain: "fir-course-54197.firebaseapp.com",
  projectId: "fir-course-54197",
  storageBucket: "fir-course-54197.firebasestorage.app",
  messagingSenderId: "948856046882",
  appId: "1:948856046882:web:5288fe4204a358f019d17b",
  measurementId: "G-ELE1YFXRJ6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider();
