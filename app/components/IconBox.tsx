import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp, ViewProps } from 'react-native';

interface IconBoxProps extends ViewProps {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function IconBox({ children, style, ...props }: IconBoxProps) {
  return (
    <View style={[styles.iconBox, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#E3A3A4",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 3,
  },
});
