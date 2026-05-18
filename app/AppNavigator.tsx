import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from 'expo-font';
import { useAuthContext } from "./AuthContext";
import { AuthScreen } from "./Screens/AuthScreen";
import { ForgotPasswordScreen } from "./Screens/ForgotPasswordScreen";
import { OnboardingScreen } from "./Screens/OnboardingScreen";
import { SplashScreen } from "./Screens/SplashScreen";

// AUTH NAVIGATION CREATION
export type AuthStackParamList = {
    Onboarding: undefined;
    Auth: undefined;
    ForgotPassword: undefined;
};

const Auth = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => (
    <Auth.Navigator id="auth" screenOptions={{ headerShown: false }}>
        <Auth.Screen name="Onboarding" component={OnboardingScreen} />
        <Auth.Screen name="Auth" component={AuthScreen} />
        <Auth.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Auth.Navigator>
)

export function AppNavigator() {
    const { authData, isLoading } = useAuthContext();
    const [fontsLoaded] = useFonts({
        'BreeSerifRegular': require('../FontFamily/BreeSerifRegular.ttf'),
        'InterBlack': require('../FontFamily/InterBlack.ttf'),
        'InterBold': require('../FontFamily/InterBold.ttf'),
        'InterBoldItalic': require('../FontFamily/InterBoldItalic.ttf'),
        'InterLight': require('../FontFamily/InterLight.ttf'),
        'InterMedium': require('../FontFamily/InterMedium.ttf'),
        'InterRegular': require('../FontFamily/InterRegular.ttf'),
        'InterSemiBold': require('../FontFamily/InterSemiBold.ttf'),
    });

    if (!fontsLoaded) {
        return <SplashScreen /> // better UX
    }

    if (isLoading) {
        return (
            <SplashScreen />
        );
    }
    return <AuthStack />
}