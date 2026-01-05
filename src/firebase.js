// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8s5mVUy7v4fzg1BZbbdTVQEfhg2HKBX0",
  authDomain: "gerenwangye.firebaseapp.com",
  projectId: "gerenwangye",
  storageBucket: "gerenwangye.firebasestorage.app",
  messagingSenderId: "778896866342",
  appId: "1:778896866342:web:3f93cc5910042098ccbae7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db };