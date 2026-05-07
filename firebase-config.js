// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCdBaLC3Y4hTFlZ177olucuxmkLLzhK0gI",
    authDomain: "theatreorders-d4aa6.firebaseapp.com",
    projectId: "theatreorders-d4aa6",
    storageBucket: "theatreorders-d4aa6.firebasestorage.app",
    messagingSenderId: "775937930440",
    appId: "1:775937930440:web:5fe90966b6e4319b1261fd",
    measurementId: "G-TVDB33R3E8"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);