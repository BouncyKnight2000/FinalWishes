import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';

// Your Firebase configuration
// (Replace these with your actual Firebase project credentials from the Firebase Console)
const firebaseConfig = {
    apiKey: "AIzaSyB1vdfWuRYS-OPHeXryrOCdvn7YFGyHshY",
    authDomain: "finalwishes-cfa66.firebaseapp.com",
    projectId: "finalwishes-cfa66",
    storageBucket: "finalwishes-cfa66.firebasestorage.app",
    messagingSenderId: "164090277430",
    appId: "1:164090277430:web:6d4f5115208a0cea97b297",
    measurementId: "G-M9GELCTC6B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage persistence to preserve user sessions
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
});

export { auth };
