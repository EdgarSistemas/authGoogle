import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDKc_Nhu_uDTTD_mD5mllzVZPZe7Sv9Akg",
  authDomain: "auth-dcdb7.firebaseapp.com",
  projectId: "auth-dcdb7",
  storageBucket: "auth-dcdb7.firebasestorage.app",
  messagingSenderId: "268276108112",
  appId: "1:268276108112:web:e2201ce0e0a008b1533a55"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();