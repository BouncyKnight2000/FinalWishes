import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle, StyleProp, TouchableOpacityProps, ViewProps } from 'react-native';

interface CardProps extends Omit<TouchableOpacityProps, 'style'> {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

export default function Card({ children, style, onPress, activeOpacity = 0.7, ...props }: CardProps) {
  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.card, style]}
        onPress={onPress}
        activeOpacity={activeOpacity}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.card, style as StyleProp<ViewStyle>]} {...(props as ViewProps)}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    shadowColor: "#E3A3A4",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
});
