// src/firebase/config-muebleria.js - Configuración Firebase para MUEBLERÍA POSADAS
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: "AIzaSyAPvayaHTXr8Tim5EhZ0Y9BXSGGeyFJOFY",
  authDomain: "muebleriaposadas-01.firebaseapp.com",
  projectId: "muebleriaposadas-01",
  storageBucket: "muebleriaposadas-01.firebasestorage.app",
  messagingSenderId: "297003224872",
  appId: "1:297003224872:web:5158b8df2c22b1dbbc8a1d",
  measurementId: "G-NTVLYC1TLH"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app, 'us-central1');

export default app; 