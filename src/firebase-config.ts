// src/firebase-config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Firebase config directly in the file (replace with your actual values)
const firebaseConfig = {
  apiKey: "AIzaSyAxOey7kS8EKJfRg9F8BiLS5SdM1ijbT4I",
  authDomain: "tejsharma-f2eae.firebaseapp.com",
  databaseURL: "https://tejsharma-f2eae-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tejsharma-f2eae",
  storageBucket: "tejsharma-f2eae.firebasestorage.app",
  messagingSenderId: "697754450381",
  appId: "1:697754450381:web:8c654424fa2b99893b6c84",
  measurementId: "G-RKTZXD5FR3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export { auth, database };
