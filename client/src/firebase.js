// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "gencascade.firebaseapp.com",
  projectId: "gencascade",
  storageBucket: "gencascade.firebasestorage.app",
  messagingSenderId: "686809793783",
  appId: "1:686809793783:web:c145f435abdfb157583ff2",
  measurementId: "G-WYRW9NPW2G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app)
const provider =new GoogleAuthProvider()
export {auth,provider}
// export default app;