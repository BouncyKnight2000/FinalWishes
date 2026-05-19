import { AppColors } from "@/app/color";
import { homeImages } from "@/app/image";
import { fonts } from "@/FontFamily/Fonts";
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useAuthContext } from '../AuthContext';

export default function Header() {
    const { authData } = useAuthContext();
    return (
        <View style={styles.header}>
            <View>
                <Text style={styles.welcome}>Welcome back</Text>
                <Text style={styles.name}>Hi, {authData?.name || 'Eleanor'}</Text>
            </View>
            <Image
                source={authData?.profilePic ? { uri: authData.profilePic } : homeImages.single_person}
                style={styles.profileImage}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        height: 44,
        marginBottom: 15,
    },
    welcome: {
        fontSize: 13,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterRegular,
    },
    name: {
        fontSize: 20,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
        marginTop: 4,
    },
    profileImage: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: AppColors.lightPink,
    },
});
