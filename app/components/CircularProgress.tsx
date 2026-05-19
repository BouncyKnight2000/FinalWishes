import { AppColors } from "@/app/color";
import { fonts } from "@/FontFamily/Fonts";
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface CircularProgressProps {
    percentage: number;
    size?: number;
    strokeWidth?: number;
}

export default function CircularProgress({ percentage, size = 72, strokeWidth = 6 }: CircularProgressProps) {
    const center = size / 2;
    const radius = (size / 2) - (strokeWidth / 2);
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const textFontSize = size * 0.3;
    const percentFontSize = size * 0.16;

    return (
        <View style={[styles.progressWrapper, { width: size, height: size }]}>
            <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={styles.svgTransform}>
                {/* Inner fill circle for text background */}
                <Circle
                    cx={center}
                    cy={center}
                    r={radius - strokeWidth - 2} // 2px gap
                    fill={AppColors.bgColor}
                    stroke={AppColors.lightPink}
                    strokeWidth={1}
                />
                {/* Outer Background Circle */}
                <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke={AppColors.bgColor}
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                {/* Progress Arc */}
                <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke={AppColors.lightPink}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${center} ${center})`}
                />
            </Svg>
            <View style={styles.progressInnerAbsolute}>
                <Text style={[styles.progressText, { fontSize: textFontSize }]}>
                    {percentage}<Text style={[styles.progressPercent, { fontSize: percentFontSize }]}>%</Text>
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    progressWrapper: {
        marginRight: 16,
        position: 'relative',
    },
    svgTransform: {
        transform: [{ scaleX: -1 }],
    },
    progressInnerAbsolute: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressText: {
        color: AppColors.color_342F43,
        fontFamily: fonts.InterMedium,
    },
    progressPercent: {
        color: AppColors.color_342F43,
        fontFamily: fonts.InterMedium,
    },
});
