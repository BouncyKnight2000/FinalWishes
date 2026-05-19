import { AppColors, AppSpacing } from "@/app/color";
import Header from "@/app/components/Header";
import { fonts } from "@/FontFamily/Fonts";
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function TermsAndConditions() {
  return (
    <View style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Header />

        <View style={styles.contentCard}>
          <Text style={styles.mainHeading}>LOREM IPSUM DOLOR SIT AMET CONSECTETUR.</Text>

          <Text style={styles.paragraph}>
            Lorem ipsum dolor sit amet consectetur. Facilisi in morbi mi ut. Montes amet venenatis morbi eget pulvinar nisi. Eget aliquam in turpis elit. Orci tempus leo sit leo rhoncus nisl id facilisis. Dictum fames convallis sit ac massa cras pharetra. Sem in porttitor lacus sit scelerisque ullamcorper et ut mi. Varius enim mollis fusce sed gravida. Ac scelerisque donec est aliquet pharetra tempus. Pharetra auctor arcu cras dui est varius phasellus.
          </Text>

          <Text style={styles.subHeading}>Lorem ipsum dolor sit</Text>

          <View style={styles.listItem}>
            <Text style={styles.listNumber}>1.</Text>
            <Text style={styles.listText}>
              Legacy Contacts automatically receive access upon your passing, after verification by family or executor.
            </Text>
          </View>

          <View style={styles.listItem}>
            <Text style={styles.listNumber}>2.</Text>
            <Text style={styles.listText}>
              Trusted Contacts can be granted immediate or scheduled access based on the settings you choose.
            </Text>
          </View>

          <Text style={styles.subHeading}>Lorem ipsum dolor sit</Text>

          <Text style={styles.paragraph}>
            Lorem ipsum dolor sit amet consectetur. Facilisi in morbi mi ut. Montes amet venenatis morbi eget pulvinar nisi. Eget aliquam in turpis elit. Orci tempus leo sit leo rhoncus nisl id facilisis. Dictum fames convallis sit ac massa cras pharetra. Sem in porttitor lacus sit scelerisque ullamcorper et ut mi. Varius enim mollis fusce sed gravida. Ac scelerisque donec est aliquet pharetra tempus. Pharetra auctor arcu cras dui est varius phasellus.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
  },
  container: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
  },
  scrollContent: {
    paddingHorizontal: AppSpacing.horizontal,
    paddingTop: AppSpacing.paddingTop,
    paddingBottom: 24,
  },
  contentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 2,
    marginTop: 10,
  },
  mainHeading: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 16,
    color: "#1A1A1A",
    letterSpacing: 0.5,
    marginBottom: 20,
    lineHeight: 24,
  },
  paragraph: {
    fontFamily: fonts.InterRegular,
    fontSize: 14,
    color: "#444444",
    lineHeight: 22,
    marginBottom: 24,
  },
  subHeading: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 15,
    color: "#1A1A1A",
    marginBottom: 16,
  },
  listItem: {
    flexDirection: "row",
    marginBottom: 16,
  },
  listNumber: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 14,
    color: "#1A1A1A",
    marginRight: 8,
    width: 16,
  },
  listText: {
    fontFamily: fonts.InterRegular,
    fontSize: 14,
    color: "#444444",
    lineHeight: 22,
    flex: 1,
  },
});
