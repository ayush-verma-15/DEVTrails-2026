import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAK_eQrCoIEjSKXe1NMlkyVCB9eS4YNpYA",
  authDomain: "dev-trails2026.firebaseapp.com",
  projectId: "dev-trails2026",
  storageBucket: "dev-trails2026.firebasestorage.app",
  messagingSenderId: "624527674070",
  appId: "1:624527674070:web:d22f0aa47c3348975e1777",
  measurementId: "G-CDXYY61ERJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

// Enable emulator for development (optional)
// Uncomment below to use Firebase emulator
// if (process.env.NODE_ENV === 'development' && window.location.hostname === 'localhost') {
//   try {
//     connectAuthEmulator(auth, 'http://localhost:9099');
//   } catch (error) {
//     // Emulator already initialized
//   }
// }

export default app;
