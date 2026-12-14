
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCku5Vfy5lMJ9y1Y1susICM_0er3xZ4Rc8",
    authDomain: "pingpulse-8230e.firebaseapp.com",
    projectId: "pingpulse-8230e",
    storageBucket: "pingpulse-8230e.firebasestorage.app",
    messagingSenderId: "232164225179",
    appId: "1:232164225179:web:92214b7070c0b55315d63e",
    measurementId: "G-D6MPY1BS9H"

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
