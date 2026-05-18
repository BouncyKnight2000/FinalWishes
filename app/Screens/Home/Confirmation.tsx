import { useAuthContext } from "@/app/AuthContext";
import { Images } from "@/app/image";
import { Image } from "expo-image";
import React, { useEffect } from "react";
import { View } from "react-native";

export const ConfirmationScreen = () => {
    const { setShowConfirmation } = useAuthContext();

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowConfirmation(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Image source={Images.confirmationBG} style={{ width: '100%', height: '100%' }} contentFit="cover" />
        </View>
    );
};