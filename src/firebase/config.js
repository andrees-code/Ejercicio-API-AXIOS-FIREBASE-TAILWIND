import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
//Esto no esta como variables de entorno para su correcto funcionamiento (fortu)
const firebaseConfig = {
  apiKey: "AIzaSyDv4PotVGNCoJI8a0D_6ixIu0q9mMOHUaU",
  authDomain: "project-3867844937875757923.firebaseapp.com",
  projectId: "project-3867844937875757923",
  storageBucket: "project-3867844937875757923.firebasestorage.app",
  messagingSenderId: "841831165686",
  appId: "1:841831165686:web:0125df35432aaeb0f6c6d7"
};

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
