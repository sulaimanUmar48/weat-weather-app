import { initializeApp } from "firebase/app";
import { collection, getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage"

const firebaseConfig = {
  apiKey: "AIzaSyAWzYjzxteOUosIyB5_19Tzj39A91-Uszw",
  authDomain: "weat-weather-app.firebaseapp.com",
  projectId: "weat-weather-app",
  storageBucket: "weat-weather-app.firebasestorage.app",
  messagingSenderId: "1267802957",
  appId: "1:1267802957:web:38b5710ec6397d75254d04",
  measurementId: "G-J7HT7WL5ZQ"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app)
export const auth = getAuth(app)
export const storage = getStorage(app)


// Collections

export const usersCollection = collection(db, "users")