import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthContext } from "./AuthContext";
// import { ForgotPasswordScreen } from "./screens/ForgotPassword";
// import { HomeScreen } from "./screens/HomeScreen";
// import { OnboardingScreen } from "./screens/Onboarding";
// import { RegisterScreen } from "./screens/Register";
import { OnboardingScreen } from "./Screens/OnboardingScreen";
import { SplashScreen } from "./Screens/SplashScreen";

// AUTH NAVIGATION CREATION
export type AuthStackParamList = {
    Onboarding: undefined;
    // Login: undefined;
    //     Register: undefined;
    //     ForgotPassword: undefined;
    //     VerifyOTP: undefined;
};

const Auth = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => (
    <Auth.Navigator id="auth" screenOptions={{ headerShown: false }}>
        <Auth.Screen name="Onboarding" component={OnboardingScreen} />
        {/* //         <Auth.Screen name="Login" component={LoginScreen} /> */}
        {/* //         <Auth.Screen name="Register" component={RegisterScreen} /> */}
        {/* //         <Auth.Screen name="ForgotPassword" component={ForgotPasswordScreen} /> */}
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