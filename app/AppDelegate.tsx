import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "react-native";
import { AppNavigator } from "./AppNavigator";
import { AuthProvider } from "./AuthContext";

export default function AppDelegate() {
    return (
        <AuthProvider>
            <StatusBar
                barStyle="dark-content"
                backgroundColor="transparent"
            />
            <NavigationContainer>
                <AppNavigator />
            </NavigationContainer>
        </AuthProvider>
    );
}