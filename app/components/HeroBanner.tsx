import { AppColors } from "@/app/color";
import { fonts } from "@/FontFamily/Fonts";
import { LinearGradient } from "expo-linear-gradient";
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type HeroBannerProps = {
    titleLight: string;
    titleBold?: string;
    subtitle: string;
    children?: React.ReactNode;
};

export default function HeroBanner({ titleLight, titleBold, subtitle, children }: HeroBannerProps) {
    return (
        <LinearGradient
            colors={['#F2BBBD', '#F3DDD7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
        >
            <View>
                <Text style={styles.heroTitleLight}>
                    {titleLight}
                </Text>
                {titleBold && (
                    <Text style={styles.heroTitleBold}>
                        {titleBold}
                    </Text>
                )}
            </View>

            <Text style={styles.heroSubtitle}>
                {subtitle}
            </Text>

            {children}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    heroCard: {
        borderRadius: 20,
        paddingHorizontal: 24,
        paddingVertical: 30,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 16,
        elevation: 4,
        overflow: "hidden",
        marginBottom: 20,
    },
    heroTitleLight: {
        fontSize: 30,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterRegular,
        letterSpacing: -1,
    },
    heroTitleBold: {
        fontSize: 30,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterSemiBold,
        letterSpacing: -1,
        marginTop: -4,
    },
    heroSubtitle: {
        fontSize: 14,
        lineHeight: 22,
        marginTop: 10,
        color: AppColors.lightBlack,
        fontFamily: fonts.InterRegular,
        maxWidth: "95%",
    },
});
