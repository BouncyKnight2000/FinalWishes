import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { AppColors } from "@/app/color";
import { homeImages } from "@/app/image";
import { fonts } from "@/FontFamily/Fonts";

export default function Header() {
    return (
        <View style={styles.header}>
            <View>
                <Text style={styles.welcome}>Welcome back</Text>
                <Text style={styles.name}>Hi, Eleanor</Text>
            </View>
            <Image
                source={homeImages.single_person}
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
    },
});
