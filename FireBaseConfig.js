// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional


const firebaseConfig = {
  apiKey: "AIzaSyBrx6vunDMOTRdjQ_jJY2TbRTEp_ChtBCc",
  authDomain: "movieflix-aacd6.firebaseapp.com",
  projectId: "movieflix-aacd6",
  storageBucket: "movieflix-aacd6.firebasestorage.app",
  messagingSenderId: "807465606136",
  appId: "1:807465606136:web:2c9e312a798b63ce2cd40d",
  measurementId: "G-2RN8SF6YC1"
};

// Initialize Firebase
export const FIREBASE_APP = initializeApp(firebaseConfig);
const analytics = getAnalytics(FIREBASE_APP);