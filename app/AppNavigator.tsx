import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from 'expo-font';
import { useAuthContext } from "./AuthContext";
import { AuthScreen } from "./Screens/AuthScreen";
import { ForgotPasswordScreen } from "./Screens/ForgotPasswordScreen";
import MainTabBar from "./Screens/Home/MainTabBar";
import { OnboardingScreen } from "./Screens/OnboardingScreen";
import { ResetPasswordScreen } from "./Screens/ResetPasswordScreen";
import { SplashScreen } from "./Screens/SplashScreen";
import { VerifyOTPScreen } from "./Screens/VerifyOTPScreen";

// AUTH NAVIGATION CREATION
export type AuthStackParamList = {
    Onboarding: undefined;
    Auth: undefined;
    ForgotPassword: undefined;
    VerifyOTP: undefined;
    ResetPassword: undefined;
};

export type AppStackParamList = {
    MainTabBar: undefined;
   
};

const Auth = createNativeStackNavigator<AuthStackParamList>();
const App = createNativeStackNavigator<AppStackParamList>();

const AuthStack = () => (
    <Auth.Navigator id="auth" screenOptions={{ headerShown: false }}>
        <Auth.Screen name="Onboarding" component={OnboardingScreen} />
        <Auth.Screen name="Auth" component={AuthScreen} />
        <Auth.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Auth.Screen name="VerifyOTP" component={VerifyOTPScreen} />
        <Auth.Screen name="ResetPassword" component={ResetPasswordScreen} />
    </Auth.Navigator>
)

const AppStack = () => (
    <App.Navigator id="app" screenOptions={{ headerShown: false }}>
        <App.Screen name="MainTabBar" component={MainTabBar} />
        <Auth.Screen name="ResetPassword" component={ResetPasswordScreen} />
    </App.Navigator>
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
    return <AppStack />
    // return (!!authData?.token) ? <AppStack /> : <AuthStack />;
}