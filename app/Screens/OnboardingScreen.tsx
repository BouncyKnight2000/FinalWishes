import { BreeSerif_400Regular } from "@expo-google-fonts/bree-serif";
import { Inter_400Regular, Inter_600SemiBold, useFonts } from "@expo-google-fonts/inter";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const OnboardingScreen = () => {
    const [fontsLoaded] = useFonts({
        BreeSerif_400Regular,
        Inter_400Regular,
        Inter_600SemiBold,
    })

    if (!fontsLoaded) {
        return null;
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#EAFFF4' }} edges={['top']}>
            <View style={{ marginTop: 30, alignItems: 'center' }}>
                <Text style={{ fontSize: 42, color: '#ED9A9C', fontFamily: 'BreeSerif_400Regular' }}>Final Wishes</Text>
            </View>
            {/* <View style={{ height: screenHeight * 0.5 }} /> */}
            <View style={{ marginTop: 30, alignItems: "center" }}>
                <Text style={{ fontSize: 24, color: '#000000ff', fontFamily: 'Inter_400Regular' }}>Get started with</Text>
                <Text style={{ fontSize: 24, color: '#000000ff', fontFamily: 'Inter_600SemiBold' }}>Final Wishes</Text>
            </View>
        </SafeAreaView>
    )
}