import { AppColors, AppSpacing } from "@/app/color";
import Header from "@/app/components/Header";
import PrimaryButton from "@/app/components/PrimaryButton";
import { fonts } from "@/FontFamily/Fonts";
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useTrustedContactsViewModel } from "@/app/Hooks/useTrustedContactsViewModel";

export default function TrustedContacts() {
  const { navigation, contacts, isLoading } = useTrustedContactsViewModel();

  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <View style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Header />

        {/* 1. HERO BANNER */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Trusted Contacts & <Text style={styles.heroTitleBold}>Legacy Access</Text></Text>
          <Text style={styles.heroSubtitle}>Designate people who can access your final wishes when needed, and specify how legacy access works.</Text>
        </View>

        {/* 2. CREATE BUTTON */}
        <View style={styles.buttonOuterCapsule}>
          <PrimaryButton
            title="Create Trusted Contact"
            onPress={() => navigation.navigate('CreateTrustedContact' as never)}
            icon={<Feather name="arrow-right" size={14} color="#1A1A1A" />}
            iconPosition="right"
            style={{ flex: 1 }}
          />
        </View>

        {/* 3. LIST HEADER */}
        <Text style={styles.listHeaderTitle}>TRUSTED CONTACTS</Text>

        {isLoading ? (
          <ActivityIndicator size="large" color={AppColors.babyPink} style={{ marginVertical: 20 }} />
        ) : contacts.length === 0 ? (
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 24 }}>
            <Text style={{ fontFamily: fonts.InterRegular, fontSize: 14, color: '#888888', textAlign: 'center' }}>
              No trusted contacts added yet.
            </Text>
          </View>
        ) : (
          contacts.map((contact) => (
            <View key={contact.id} style={styles.contactCard}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{getInitials(contact.name)}</Text>
              </View>
              <View style={styles.contactDetails}>
                <Text style={styles.contactAccessType}>{contact.isLegacy ? 'Legacy' : 'Partial'}</Text>
                <Text style={styles.contactName}>{contact.name}</Text>
              </View>
              {contact.relation ? (
                <View style={styles.relationBadge}>
                  <Text style={styles.relationText}>{contact.relation}</Text>
                </View>
              ) : null}
            </View>
          ))
        )}

        {/* 4. HOW IT WORKS CARD */}
        <View style={styles.howItWorksCard}>
          <View style={styles.howItWorksHeader}>
            <Feather name="info" size={16} color="#E3A3A4" style={{ marginRight: 8 }} />
            <Text style={styles.howItWorksTitle}>HOW LEGACY ACCESS WORKS</Text>
          </View>

          {/* INNER BLUEPRINT COMPARISON CARD */}
          <View style={styles.comparisonBox}>
            <Text style={styles.comparisonHeading}>Legacy Contacts vs. Trusted Contacts:</Text>

            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonText}>
                <Feather name="check" size={12} color="#E3A3A4" />{"  "}Legacy Contacts automatically receive access upon your passing, after verification by family or executor.
              </Text>
            </View>

            <View style={styles.comparisonRow}>
              <Text style={styles.comparisonText}>
                <Feather name="check" size={12} color="#E3A3A4" />{"  "}Trusted Contacts can be granted immediate or scheduled access based on the settings you choose.
              </Text>
            </View>
          </View>

          {/* DETAILED STEPS */}
          <Text style={styles.stepsHeading}>To activate legacy access after your passing:</Text>

          <View style={styles.stepRow}>
            <Text style={styles.stepText}><Text style={styles.stepNumber}>1. </Text>Your executor or family member contacts Final Wish support.</Text>
          </View>

          <View style={styles.stepRow}>
            <Text style={styles.stepText}><Text style={styles.stepNumber}>2. </Text>They provide required verification, such as a death certificate or legal documentation.</Text>
          </View>

          <View style={styles.stepRow}>
            <Text style={styles.stepText}><Text style={styles.stepNumber}>3. </Text>We notify all designated legacy contacts using their registered email.</Text>
          </View>

          <View style={styles.stepRow}>
            <Text style={styles.stepText}><Text style={styles.stepNumber}>4. </Text>Legacy contacts receive secure access only to the sections you authorized.</Text>
          </View>

          {/* IMPORTANT ALERT BLOCK */}
          <View style={styles.alertBlock}>
            <View style={styles.alertIconCircle}>
              <Feather name="info" size={16} color="#E3A3A4" />
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>Important</Text>
              <Text style={styles.alertBody}>This message will be securely stored and delivered to your loved one at the time you specify.</Text>
            </View>
          </View>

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
  },
  heroCard: {
    backgroundColor: "#F9DFDF",
    borderRadius: 32,
    padding: 30,
    alignItems: "center",
    marginBottom: AppSpacing.cardMargin,
  },
  heroTitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 26,
    color: "#1A1A1A",
    textAlign: "center",
    marginBottom: 10,
  },
  heroTitleBold: {
    fontFamily: fonts.InterSemiBold,
  },
  heroSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#444444",
    textAlign: "center",
    lineHeight: 18,
    paddingHorizontal: 10,
  },
  buttonOuterCapsule: {
    backgroundColor: '#FFFFFF',
    borderRadius: 45,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#FDF7F5',
    height: 86,
  },
  createButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  createGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  createButtonText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: '#1A1A1A',
  },
  listHeaderTitle: {
    fontFamily: fonts.InterBold,
    fontSize: 13,
    color: "#444444",
    letterSpacing: 1,
    marginBottom: 16,
  },
  contactCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: AppSpacing.cardMargin,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FAF3EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 14,
    color: "#ED9A9C",
  },
  contactDetails: {
    flex: 1,
  },
  contactAccessType: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#888888",
    marginBottom: 2,
  },
  contactName: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 14,
    color: "#1A1A1A",
  },
  relationBadge: {
    backgroundColor: "#F8F3EE",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
  },
  relationText: {
    fontFamily: fonts.InterMedium,
    fontSize: 12,
    color: "#444444",
  },
  howItWorksCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    marginTop: 8,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FAF7F4",
  },
  howItWorksHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  howItWorksTitle: {
    fontFamily: fonts.InterBold,
    fontSize: 13,
    color: "#444444",
    letterSpacing: 1,
  },
  comparisonBox: {
    backgroundColor: "#FBF7F3",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  comparisonHeading: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 13,
    color: "#1A1A1A",
    marginBottom: 14,
  },
  comparisonRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  comparisonText: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#444444",
    lineHeight: 18,
    flex: 1,
  },
  stepsHeading: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 13,
    color: "#1A1A1A",
    marginBottom: 16,
  },
  stepRow: {
    flexDirection: "row",
    marginBottom: 14,
    paddingRight: 10,
  },
  stepText: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#444444",
    lineHeight: 18,
    flex: 1,
  },
  stepNumber: {
    fontFamily: fonts.InterSemiBold,
    color: "#C07274",
  },
  alertBlock: {
    backgroundColor: "#FCF8F5",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#FCEBE5",
  },
  alertIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 13,
    color: "#1A1A1A",
    marginBottom: 4,
  },
  alertBody: {
    fontFamily: fonts.InterRegular,
    fontSize: 11,
    color: "#666666",
    lineHeight: 16,
  },
});
