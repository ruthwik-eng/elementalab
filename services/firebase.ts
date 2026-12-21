import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyC390dBJMuXTOIrKCURAxW9wfF_WN0Jvcw",
    authDomain: "elementalab-project.firebaseapp.com",
    projectId: "elementalab-project",
    storageBucket: "elementalab-project.firebasestorage.app",
    messagingSenderId: "656721551226",
    appId: "1:656721551226:web:cebe2220b205af65b1c0c3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

