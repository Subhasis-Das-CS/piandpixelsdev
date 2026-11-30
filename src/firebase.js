import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCGcJHGz70s6lfvX44KTxpworsMCqB-GdQ",
  authDomain: "piandpixels-369a5.firebaseapp.com",
  projectId: "piandpixels-369a5",
  storageBucket: "piandpixels-369a5.firebasestorage.app",
  messagingSenderId: "757829479523",
  appId: "1:757829479523:web:e3978010ef16f588689c56",
  measurementId: "G-03GKDQT6YM"
};

let app = null;
let db = null;
let auth = null;

try {
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY") {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
  }
} catch (error) {
  console.error("Firebase initialization error:", error);
}

export { app, db, auth };