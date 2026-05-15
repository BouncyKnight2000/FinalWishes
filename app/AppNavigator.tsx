import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthContext } from "./AuthContext";
import { OnboardingScreen } from "./Screens/OnboardingScreen";
import { SplashScreen } from "./Screens/SplashScreen";
import { AuthScreen } from "./Screens/AuthScreen";
import { ForgotPasswordScreen } from "./Screens/ForgotPasswordScreen";
import { VerifyOTPScreen } from "./Screens/VerifyOTPScreen";
import { ResetPasswordScreen } from "./Screens/ResetPasswordScreen";

// AUTH NAVIGATION CREATION
export type AuthStackParamList = {
    Onboarding: undefined;
    Auth: undefined;
    ForgotPassword: undefined;
    VerifyOTP: undefined;
    ResetPassword: undefined;
};

const Auth = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => (
    <Auth.Navigator id="auth" screenOptions={{ headerShown: false }}>
        <Auth.Screen name="Onboarding" component={OnboardingScreen} />
        <Auth.Screen name="Auth" component={AuthScreen} />
        <Auth.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Auth.Screen name="VerifyOTP" component={VerifyOTPScreen} />
        <Auth.Screen name="ResetPassword" component={ResetPasswordScreen} />
    </Auth.Navigator>
)

// //HOME NAVIGATION CREATION
// export type AppStackParamList = {
//     HomeScreen: undefined;
// };

// const App = createNativeStackNavigator<AppStackParamList>();

// const AppStack = () => (
//     <App.Navigator id="app" screenOptions={{ headerShown: false }}>
//         <App.Screen name="HomeScreen" component={HomeScreen} />
//     </App.Navigator>
// )

export function AppNavigator() {
    const { authData, isLoading } = useAuthContext();
    if (isLoading) {
        return (
            <SplashScreen />
        );
    }
    return <AuthStack />
    // return (!!authData?.token) ? <AppStack /> : <AuthStack />;
}