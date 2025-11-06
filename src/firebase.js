import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC3cZ9blnoaJyCY54q5D4-9KriF3FfUTaI",
  authDomain: "restaurant-d0942.firebaseapp.com",
  projectId: "restaurant-d0942",
  storageBucket: "restaurant-d0942.firebasestorage.app",
  messagingSenderId: "169043132789",
  appId: "1:169043132789:web:ae9eb6083f1265430b533c",
  measurementId: "G-KF3DJ3ZDJS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;