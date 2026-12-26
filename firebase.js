
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBc07GhFhqs_sc0kNtxoqud5zDOy9R-XvQ",
  authDomain: "rummy-chalenge.firebaseapp.com",
  projectId: "rummy-chalenge",
  storageBucket: "rummy-chalenge.firebasestorage.app",
  messagingSenderId: "1097458880185",
  appId: "1:1097458880185:web:6fb0f61eaedfdff3301568",
  measurementId: "G-EK3Z04BM41"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
