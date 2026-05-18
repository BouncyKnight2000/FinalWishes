import { AppColors } from "@/app/color";
import { fonts } from "@/FontFamily/Fonts";
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, LayoutAnimation, Platform, UIManager } from 'react-native';

// Enable layout animations for Android
if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

interface BottomSaveActionsProps {
  onSave: () => void;
  onRevert?: () => void;
  isDirty: boolean;
  saveLabel: string;
}

export default function BottomSaveActions({
  onSave,
  onRevert,
  isDirty,
  saveLabel,
}: BottomSaveActionsProps) {
  
  // Smoothly animate transition when isDirty changes
  React.useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [isDirty]);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.saveButton} onPress={onSave} activeOpacity={0.8}>
        <LinearGradient
          colors={['#F5C7C8', '#E3A3A4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.saveGradient}
        >
          <Text style={styles.saveText} numberOfLines={1}>
            {saveLabel}
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {isDirty && onRevert && (
        <TouchableOpacity 
          style={styles.revertButton} 
          onPress={onRevert}
          activeOpacity={0.8}
        >
          <Ionicons name="return-up-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 45,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    marginTop: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FDF7F5',
  },
  saveButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  saveGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  saveText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: '#1A1A1A',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  revertButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F5EAE6',
    marginLeft: 12,
    shadowColor: '#F5C7C8',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1,
  },
});
