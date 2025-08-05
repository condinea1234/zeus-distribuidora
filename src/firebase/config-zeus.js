// src/firebase/config-zeus.js - Configuración Firebase para SISTEMA ZEUS
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: "AIzaSyAX2imj1AT9Sny7MQiokgRKT03B1KEKAqQ",
  authDomain: "zeus-distribuidora.firebaseapp.com",
  projectId: "zeus-distribuidora",
  storageBucket: "zeus-distribuidora.firebasestorage.app",
  messagingSenderId: "1027670402753",
  appId: "1:1027670402753:web:759f80cfda4db3421e9640",
  measurementId: "G-YNNJZBK75X"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app, 'us-central1');

export default app; 