import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApps, initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth, getAuth, Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB1vdfWuRYS-OPHeXryrOCdvn7YFGyHshY",
    authDomain: "finalwishes-cfa66.firebaseapp.com",
    projectId: "finalwishes-cfa66",
    storageBucket: "finalwishes-cfa66.firebasestorage.app",
    messagingSenderId: "164090277430",
    appId: "1:164090277430:web:6d4f5115208a0cea97b297",
    measurementId: "G-M9GELCTC6B"
};

// Initialize Firebase App safely (reuse if already loaded during hot-reload)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firebase Auth safely with explicit typing
let auth: Auth;
try {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage)
    });
} catch (error) {
    // If auth was already initialized, retrieve the existing active instance
    auth = getAuth(app);
}

// Initialize Firestore
const db = getFirestore(app);

export { auth, db, firebaseConfig };
