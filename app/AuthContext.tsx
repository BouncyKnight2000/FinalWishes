import * as SplashScreen from 'expo-splash-screen';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { AuthData } from "./Model";
import { auth, db } from "./firebaseConfig";

interface AuthContextType {
    setAuthState: (token: string, email: string, name: string) => Promise<void>;
    isLoading: boolean;
    authData: AuthData | null;
    logout: () => Promise<void>;
    showConfirmation: boolean;
    setShowConfirmation: (val: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [authData, setAuthData] = useState<AuthData | null>(null);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const setAuthState = async (newToken: string, newEmail: string, newName: string) => {
        if (!newToken) {
            setAuthData(null);
        } else {
            setAuthData({ token: newToken, email: newEmail, name: newName });
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            setAuthData(null);
        } catch (error) {
            console.error("Sign out failed: ", error);
        }
    };

    useEffect(() => {
        // Hide native splash screen immediately to show our custom one
        SplashScreen.hideAsync().catch(console.error);

        // Safety fallback: force hide splash screen after 2.5s if Firebase auth listener hangs
        const safetyTimer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        // Listen for Firebase Auth state changes
        let profileUnsubscribe: (() => void) | undefined;
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            try {
                if (user) {
                    const token = await user.getIdToken();
                    setAuthData({
                        token,
                        email: user.email || '',
                        name: user.displayName || '',
                        profilePic: null,
                    });

                    // Listen to real-time profile picture changes in Firestore
                    const userRef = doc(db, 'users', user.uid);
                    profileUnsubscribe = onSnapshot(userRef, (docSnap) => {
                        if (docSnap.exists() && docSnap.data().profilePic) {
                            setAuthData(prev => prev ? { ...prev, profilePic: docSnap.data().profilePic } : prev);
                        }
                    });
                } else {
                    setAuthData(null);
                    if (profileUnsubscribe) profileUnsubscribe();
                }
            } catch (error) {
                console.error("Error retrieving user token: ", error);
                setAuthData(null);
                if (profileUnsubscribe) profileUnsubscribe();
            } finally {
                // Ensure the custom splash screen is displayed for a minimum of 2 seconds
                setTimeout(() => {
                    clearTimeout(safetyTimer);
                    setIsLoading(false);
                }, 1000);
            }
        });

        return () => {
            clearTimeout(safetyTimer);
            unsubscribe();
            if (profileUnsubscribe) profileUnsubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{
            setAuthState,
            isLoading,
            authData,
            logout,
            showConfirmation,
            setShowConfirmation
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
};