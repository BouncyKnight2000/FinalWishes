import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from 'expo-font';
import { useAuthContext } from "./AuthContext";
import { AuthScreen } from "./Screens/AuthScreen";
import { ForgotPasswordScreen } from "./Screens/ForgotPasswordScreen";
import AVMessage from "./Screens/Home/AVMessage";
import Access from "./Screens/Home/Access";
import AllMessage from "./Screens/Home/AllMessage";
import Calendar from "./Screens/Home/Calendar";
import { ConfirmationScreen } from "./Screens/Home/Confirmation";
import MainTabBar from "./Screens/Home/MainTabBar";
import MessageDetails from "./Screens/Home/MessageDetails";
import { RecordScreen } from "./Screens/Home/Record";
import { WrittenLetterScreen } from "./Screens/Home/WrittenLetterScreen";
import SelectMusic from "./Screens/More/SelectMusic";
import SelectReading from "./Screens/More/SelectReading";
import Upgrade from "./Screens/More/Upgrade";
import CreateTrustedContact from "./Screens/More/CreateTrustedContact";
import { OnboardingScreen } from "./Screens/OnboardingScreen";
import { SplashScreen } from "./Screens/SplashScreen";

// AUTH NAVIGATION CREATION
export type AuthStackParamList = {
    Onboarding: undefined;
    Auth: undefined;
    ForgotPassword: undefined;
};

export type AppStackParamList = {
    MainTabBar: { screen?: 'Home' | 'About' | 'Messages' | 'More' } | undefined;
    WrittenLetter: undefined;
    Calendar: { pendingMessage: any } | undefined;
    AVMessage: undefined;
    Record: undefined;
    AllMessage: undefined;
    MessageDetails: { message: any };
    SelectMusic: { currentSongs?: any[] } | undefined;
    SelectReading: { currentReadings?: any[] } | undefined;
    Access: undefined;
    Upgrade: undefined;
    CreateTrustedContact: undefined;
};

const Auth = createNativeStackNavigator<AuthStackParamList>();
const App = createNativeStackNavigator<AppStackParamList>();

const AuthStack = () => (
    <Auth.Navigator id="auth" screenOptions={{ headerShown: false }}>
        <Auth.Screen name="Onboarding" component={OnboardingScreen} />
        <Auth.Screen name="Auth" component={AuthScreen} />
        <Auth.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Auth.Navigator>
)

const AppStack = () => (
    <App.Navigator id="app" screenOptions={{ headerShown: false }}>
        <App.Screen name="MainTabBar" component={MainTabBar} />
        <App.Screen name="WrittenLetter" component={WrittenLetterScreen} />
        <App.Screen name="Calendar" component={Calendar} />
        <App.Screen name="AVMessage" component={AVMessage} />
        <App.Screen name="Record" component={RecordScreen} />
        <App.Screen name="AllMessage" component={AllMessage} />
        <App.Screen name="MessageDetails" component={MessageDetails} />
        <App.Screen name="SelectMusic" component={SelectMusic} />
        <App.Screen name="SelectReading" component={SelectReading} />
        <App.Screen name="Access" component={Access} />
        <App.Screen name="Upgrade" component={Upgrade} />
        <App.Screen name="CreateTrustedContact" component={CreateTrustedContact} />
    </App.Navigator>
)

export function AppNavigator() {
    const { authData, isLoading, showConfirmation } = useAuthContext();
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

    if (showConfirmation) {
        return <ConfirmationScreen />;
    }
    return (!!authData?.token) ? <AppStack /> : <AuthStack />;

    // return <AppStack />;
}