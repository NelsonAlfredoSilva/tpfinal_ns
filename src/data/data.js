/**
 * configuracion de Firebase
 */

import "dotenv/config"

import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: process.env.FIREBASE_APIKEY,
  authDomain: process.env.FIREBASE_AUTHDOMAIN,
  projectId: "backendc26225",
  storageBucket: process.env.FIREBASE_STORAGEBUKET,
  messagingSenderId: "870971727810",
  appId: process.env.FIREBASE_APPID,
  measurementId: "G-1XF0EM4BT2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inicialización de FireStore 
const db = getFirestore(app)

export {db}
