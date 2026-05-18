import { Images } from "@/app/image";
import { Image } from "expo-image";
import { View } from "react-native";

export const SplashScreen = () => {
    return (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Image source={Images.splashBG} style={{ width: '100%', height: '100%' }} contentFit="cover" />
        </View>
    )
}