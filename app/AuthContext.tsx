import * as SplashScreen from 'expo-splash-screen';
import { createContext, useContext, useEffect, useState } from "react";
import { AuthData } from "./Model";

interface AuthContextType {
    setAuthState: (token: string, email: string, name: string) => Promise<void>;
    isLoading: boolean;
    authData: AuthData | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [authData, setAuthData] = useState<AuthData | null>(null);
    const setAuthState = async (newToken: string, newEmail: string, newName: string) => {
        if (!newToken) {
            // await removeAuthTokeninPhone();
            setAuthData(null);
        } else {
            // await setAuthDatainPhone(newToken, newEmail, newName);
            setAuthData({ token: newToken, email: newEmail, name: newName });
        }
    };

    useEffect(() => {
        // Register the logout handler in ApiClient to handle global failures
        // setLogoutHandler(() => {
        //     setAuthState('', '', '');
        // });

        const checkAuthStatus = async () => {
            try {
                await SplashScreen.preventAutoHideAsync();
                // Give it a bit of time so user can see the splash screen
                await new Promise(resolve => setTimeout(resolve, 2000));

                // const data = await getAuthDatainPhone();
                // if (data) {
                //     setAuthState(data.token, data.email, data.name);
                // }
            } catch (error) {
                console.log('Initial auth check failed:', error);
            } finally {
                setIsLoading(false);
                await SplashScreen.hideAsync();
            }
        };

        checkAuthStatus();
    }, []);

    return (
        <AuthContext.Provider value={{ setAuthState, isLoading, authData }}>
            {children}
        </AuthContext.Provider>
    );

}

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
};