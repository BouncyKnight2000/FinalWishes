import { AppColors, AppSpacing } from "@/app/color";
import Header from "@/app/components/Header";
import { fonts } from "@/FontFamily/Fonts";
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Upgrade() {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);

  const handleUpgrade = () => {
    setModalVisible(true);
  };

  const handleConfirmPurchase = () => {
    setModalVisible(false);
    Alert.alert('Success', 'Thank you for upgrading to Premium! Full access unlocked.');
  };

  return (
    <View style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Header />

        <View style={styles.heroCard}>
          <View style={styles.heroShieldCircle}>
            <MaterialCommunityIcons name="shield-check" size={28} color="#1A1A1A" />
          </View>
          <Text style={styles.heroTitle}>Secure <Text style={styles.heroTitleBold}>Your Legacy</Text></Text>
          <Text style={styles.heroSubtitle}>Gain peace of mind knowing your wishes are protected and easily accessible to your loved ones.</Text>
        </View>

        <View style={styles.planCard}>
          <View style={styles.planHeaderRow}>
            <Text style={styles.planLabel}>BASIC</Text>
            <View style={styles.badgeCurrent}>
              <Text style={styles.badgeCurrentText}>Current</Text>
            </View>
          </View>
          <Text style={styles.planPrice}>Free</Text>

          <View style={styles.featureList}>
            <View style={styles.featureRow}>
              <Text style={styles.featureText}><Feather name="check" size={14} color="#E3A3A4" />{"   "}About Me section with photo upload</Text>
            </View>
            <View style={styles.featureRow}>
              <Text style={styles.featureText}><Feather name="check" size={14} color="#E3A3A4" />{"   "}Personal story and biography</Text>
            </View>
            <View style={styles.featureRow}>
              <Text style={styles.featureText}><Feather name="check" size={14} color="#E3A3A4" />{"   "}Auto-generated obituary builder</Text>
            </View>
            <View style={styles.featureRow}>
              <Text style={styles.featureText}><Feather name="check" size={14} color="#E3A3A4" />{"   "}Life story documentation</Text>
            </View>
          </View>
        </View>

        <View style={styles.planCard}>
          <View style={styles.planHeaderRow}>
            <Text style={styles.planLabel}>PREMIUM</Text>
            <MaterialCommunityIcons name="crown" size={20} color="#E3A3A4" />
          </View>
          <Text style={styles.planPrice}>$9.99 <Text style={styles.planPricePeriod}>/mo</Text></Text>
          <Text style={styles.planSubtitle}>Complete end-of-life planning</Text>

          <View style={styles.featureList}>
            <View style={styles.featureRow}>
              <Text style={styles.featureText}><Feather name="check" size={14} color="#E3A3A4" />{"   "}Everything in Free, plus:</Text>
            </View>
            <View style={styles.featureRow}>
              <Text style={styles.featureText}><Feather name="check" size={14} color="#E3A3A4" />{"   "}Healthcare directives & medical wishes</Text>
            </View>
            <View style={styles.featureRow}>
              <Text style={styles.featureText}><Feather name="check" size={14} color="#E3A3A4" />{"   "}Funeral planning with music & readings</Text>
            </View>
          </View>
        </View>

        <View style={styles.linksRow}>
          <TouchableOpacity onPress={() => Alert.alert('Terms & Conditions', 'Link to Terms & Conditions.')}>
            <Text style={styles.linkText}>Terms & Conditions</Text>
          </TouchableOpacity>
          <Text style={styles.dotSeparator}>•</Text>
          <TouchableOpacity onPress={() => Alert.alert('Privacy Policy', 'Link to Privacy Policy.')}>
            <Text style={styles.linkText}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.cancelText}>Cancel anytime. Secure payment processing.</Text>

        <View style={styles.buttonOuterCapsule}>
          <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade} activeOpacity={0.8}>
            <LinearGradient
              colors={['#F5C7C8', '#E3A3A4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.upgradeGradient}
            >
              <View style={styles.upgradeButtonContent}>
                <Text style={styles.upgradeButtonText}>Upgrade to Premium{"   "}<Feather name="arrow-right" size={14} color="#1A1A1A" /></Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <Text style={styles.trialFooterText}>7-day free trial included</Text>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContainer}>
            <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setModalVisible(false)}>
              <Feather name="x" size={16} color="#1A1A1A" />
            </TouchableOpacity>

            <View style={styles.modalCrownCircle}>
              <MaterialCommunityIcons name="crown" size={28} color="#1A1A1A" />
            </View>

            <Text style={styles.modalTitle}>Unlock <Text style={styles.modalTitleBold}>Full Access</Text></Text>
            <Text style={styles.modalSubtitle}>Upgrade to Premium to access all features and plan with complete peace of mind.</Text>

            <LinearGradient
              colors={['#FCD7D7', '#F7B4B5']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.modalPriceCard}
            >
              <Text style={styles.modalPriceText}>$0<Text style={styles.modalPricePeriod}> /mo</Text></Text>
              <View style={styles.modalCancelPill}>
                <Text style={styles.modalCancelPillText}>Cancel anytime</Text>
              </View>
            </LinearGradient>

            <TouchableOpacity style={styles.modalUpgradeBtn} onPress={handleConfirmPurchase} activeOpacity={0.8}>
              <LinearGradient
                colors={['#F5C7C8', '#E3A3A4']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.modalUpgradeGradient}
              >
                <Text style={styles.modalUpgradeBtnText}>Upgrade to Premium{"   "}<Feather name="arrow-right" size={14} color="#1A1A1A" /></Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalViewMoreBtn} onPress={() => setModalVisible(false)} activeOpacity={0.8}>
              <View style={styles.modalUpgradeGradient}>
                <Text style={styles.modalViewMoreText}>View More{"   "}<Feather name="arrow-right" size={14} color="#E3A3A4" /></Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
  },
  navBar: {
    height: 56,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "transparent",
  },
  navCircleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
  },
  navTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 18,
    color: "#1A1A1A",
  },
  container: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
  },
  scrollContent: {
    paddingHorizontal: AppSpacing.horizontal,
    paddingTop: AppSpacing.paddingTop,
    paddingBottom: 16,
  },
  heroCard: {
    backgroundColor: "#F9DFDF",
    borderRadius: 32,
    padding: 30,
    alignItems: "center",
    marginBottom: AppSpacing.cardMargin,
  },
  heroShieldCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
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
  planCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    marginBottom: AppSpacing.cardMargin,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
  },
  planHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  planLabel: {
    fontFamily: fonts.InterBold,
    fontSize: 12,
    color: "#444444",
    letterSpacing: 1,
  },
  badgeCurrent: {
    backgroundColor: "#F4EFEA",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  badgeCurrentText: {
    fontFamily: fonts.InterMedium,
    fontSize: 11,
    color: "#666666",
  },
  planPrice: {
    fontFamily: fonts.InterBold,
    fontSize: 24,
    color: "#1A1A1A",
    marginBottom: 4,
  },
  planPricePeriod: {
    fontFamily: fonts.InterRegular,
    fontSize: 14,
    color: "#666666",
  },
  planSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#666666",
    marginBottom: 16,
  },
  featureList: {
    marginTop: 8,
    gap: 12,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureText: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#444444",
    flex: 1,
  },
  linksRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 10,
  },
  linkText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: "#555555",
    textDecorationLine: "underline",
  },
  dotSeparator: {
    marginHorizontal: 10,
    color: "#CCCCCC",
  },
  cancelText: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#666666",
    textAlign: "center",
    marginBottom: 20,
  },
  buttonOuterCapsule: {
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
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FDF7F5',
  },
  upgradeButton: {
    flex: 1,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
  },
  upgradeGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  upgradeButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  upgradeButtonText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: '#1A1A1A',
  },
  trialFooterText: {
    fontFamily: fonts.InterMedium,
    fontSize: 12,
    color: "#E3A3A4",
    textAlign: "center",
    marginTop: 6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(30, 30, 30, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 36,
    padding: 30,
    width: "100%",
    maxWidth: 340,
    alignItems: "center",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalCloseBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  modalCrownCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#FCEBE9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  modalTitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 24,
    color: "#1A1A1A",
    textAlign: "center",
    marginBottom: 12,
  },
  modalTitleBold: {
    fontFamily: fonts.InterBold,
  },
  modalSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#555555",
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 24,
    paddingHorizontal: 5,
  },
  modalPriceCard: {
    width: "100%",
    borderRadius: 24,
    paddingVertical: 20,
    paddingHorizontal: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  modalPriceText: {
    fontFamily: fonts.InterBold,
    fontSize: 34,
    color: "#1A1A1A",
    marginBottom: 8,
  },
  modalPricePeriod: {
    fontFamily: fonts.InterRegular,
    fontSize: 16,
    color: "#444444",
  },
  modalCancelPill: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
  },
  modalCancelPillText: {
    fontFamily: fonts.InterMedium,
    fontSize: 11,
    color: "#666666",
  },
  modalUpgradeBtn: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    marginBottom: 12,
  },
  modalUpgradeGradient: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  modalUpgradeBtnText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: "#1A1A1A",
  },
  modalViewMoreBtn: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FCEBE9",
  },
  modalViewMoreText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: "#1A1A1A",
  },
});
