// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyAMDUYjrGwFkCQb0IxmkbxU660bqjJG4-M",
  authDomain: "taskmanagerr-6bfa0.firebaseapp.com",
  projectId: "taskmanagerr-6bfa0",
  storageBucket: "taskmanagerr-6bfa0.appspot.com", // ✅ corrected
  messagingSenderId: "439393345718",
  appId: "1:439393345718:web:a37dfef2ff1fe20a824617"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth
export const auth = getAuth(app);

