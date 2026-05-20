import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || ""
};

let app = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let isMock = true;

// Initialize Firebase only if config is provided and looks valid
if (firebaseConfig.apiKey && firebaseConfig.apiKey.length > 5) {
  try {
    app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    isMock = false;
    console.log("🔥 Cloud Firestore Service initialized successfully.");
  } catch (error) {
    console.warn("⚠️ Firebase failed to initialize. Falling back to Live Demo Mode.", error);
  }
} else {
  console.warn("⚠️ Firebase credentials not configured. Running Dashboard in Live Demo Mode.");
}

export { auth, db, isMock };
export default app;
