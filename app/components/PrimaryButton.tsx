import { fonts } from "@/FontFamily/Fonts";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle, TextStyle, StyleProp } from "react-native";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
}

export default function PrimaryButton({
  title,
  onPress,
  icon,
  iconPosition = "left",
  style,
  textStyle,
  disabled = false,
}: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.buttonOuterCapsule, style]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <LinearGradient
        colors={['#F2BBBD', '#F3DDD7']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.contentRow}>
          {icon && iconPosition === "left" && <View style={styles.iconContainerLeft}>{icon}</View>}
          <Text style={[styles.title, textStyle]}>{title}</Text>
          {icon && iconPosition === "right" && <View style={styles.iconContainerRight}>{icon}</View>}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonOuterCapsule: {
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    // Base shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  gradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  contentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainerLeft: {
    marginRight: 8,
  },
  iconContainerRight: {
    marginLeft: 8,
  },
  title: {
    fontSize: 15,
    fontFamily: fonts.InterSemiBold,
    color: "#1A1A1A",
    letterSpacing: 0.3,
  },
});
