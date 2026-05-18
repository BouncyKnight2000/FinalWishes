import { AppColors, AppSpacing } from "@/app/color";
import Header from "@/app/components/Header";
import { fonts } from "@/FontFamily/Fonts";
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Summary() {
  const navigation = useNavigation();

  return (
    <View style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Welcome Header */}
        <Header />

        {/* 1. HERO BANNER */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Summary of Your <Text style={styles.heroTitleBold}>Final Wishes</Text></Text>
          <Text style={styles.heroSubtitle}>A complete overview of all your documented wishes.</Text>
        </View>

        {/* 2. ACTIONS LIST CONTAINER */}
        <View style={styles.actionsContainer}>
          {/* Download PDF Row */}
          <TouchableOpacity style={styles.actionRow} onPress={() => Alert.alert('Download Summary', 'Generating your complete PDF blueprint...')} activeOpacity={0.7}>
            <View style={styles.actionLeft}>
              <View style={styles.actionIconCard}>
                <Feather name="file-text" size={18} color="#ED9A9C" />
              </View>
              <Text style={styles.actionTitleText}>Download Summary (PDF)</Text>
            </View>
            <Feather name="chevron-right" size={16} color="#D3B0B0" />
          </TouchableOpacity>

          <View style={styles.actionDivider} />

          {/* Share with Trusted Contact Row */}
          <TouchableOpacity style={styles.actionRow} onPress={() => Alert.alert('Share with Trusted Contact', 'Select a primary contact to share your secure dashboard with.')} activeOpacity={0.7}>
            <View style={styles.actionLeft}>
              <View style={styles.actionIconCard}>
                <Feather name="users" size={18} color="#ED9A9C" />
              </View>
              <Text style={styles.actionTitleText}>Share with Trusted Contact</Text>
            </View>
            <Feather name="chevron-right" size={16} color="#D3B0B0" />
          </TouchableOpacity>
        </View>

        {/* 3. DETAILS CARDS CATEGORIES */}

        {/* ABOUT ME */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>ABOUT ME</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('About' as never)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Name</Text>
            <Text style={styles.dataValue}>Sarah Jenkins</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Bio</Text>
            <Text style={[styles.dataValue, styles.bioText]}>A life full of love, laughter, and cherishing every moment.</Text>
          </View>
        </View>

        {/* PERSONAL MESSAGES */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>PERSONAL MESSAGES</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('Messages' as never)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Status</Text>
            <Text style={styles.dataValue}>3 messages created</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Recipients</Text>
            <Text style={styles.dataValue}>Emma, Mark, General</Text>
          </View>
        </View>

        {/* HEALTHCARE */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>HEALTHCARE</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('HelthCareWishes' as never)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Living Will</Text>
            <Text style={styles.dataValue}>Completed</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Organ Donation</Text>
            <Text style={styles.dataValue}>Yes</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Medical Preferences</Text>
            <Text style={styles.dataValue}>Partial</Text>
          </View>
        </View>

        {/* FUNERAL (INCOMPLETE) */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardTitleWithBadge}>
              <Text style={styles.cardTitle}>FUNERAL</Text>
              <View style={styles.incompleteBadge}>
                <Feather name="clock" size={11} color="#C07274" />
                <Text style={styles.incompleteText}>{" "}Incomplete</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('FuneralPreferences' as never)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Burial / Cremation</Text>
            <Text style={styles.dataValue}>Cremation</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Music</Text>
            <Text style={styles.dataValue}>5 songs selected</Text>
          </View>

          <TouchableOpacity style={styles.cardActionsRowBtn} onPress={() => navigation.navigate('FuneralPreferences' as never)} activeOpacity={0.8}>
            <LinearGradient
              colors={['#F5C7C8', '#E3A3A4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientBtn}
            >
              <Text style={styles.gradientBtnText}>Complete Your Data</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* LEGAL & FINANCIAL */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>LEGAL & FINANCIAL</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('LeagalFinancialInfo' as never)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Will</Text>
            <Text style={styles.dataValue}>Added</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Executor</Text>
            <Text style={styles.dataValue}>Assigned</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Documents</Text>
            <Text style={styles.dataValue}>2 uploaded</Text>
          </View>
        </View>

        {/* TRUSTED CONTACTS */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>TRUSTED CONTACTS</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => Alert.alert('Trusted Contacts', 'Assign primary beneficiaries and key guardians.')}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Status</Text>
            <Text style={styles.dataValue}>2 contacts added</Text>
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
  },
  heroCard: {
    backgroundColor: "#F9DFDF",
    borderRadius: 32,
    padding: 30,
    alignItems: "flex-start",
    marginBottom: AppSpacing.cardMargin,
  },
  heroTitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 26,
    color: "#1A1A1A",
    textAlign: "left",
    marginBottom: 10,
  },
  heroTitleBold: {
    fontFamily: fonts.InterSemiBold,
  },
  heroSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#444444",
    textAlign: "left",
    lineHeight: 18,
  },
  actionsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 16,
    marginBottom: AppSpacing.cardMargin,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionIconCard: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  actionTitleText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: "#1A1A1A",
  },
  actionDivider: {
    height: 1,
    backgroundColor: "#FAF6F3",
    marginHorizontal: 8,
  },
  detailCard: {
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
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  cardTitleWithBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardTitle: {
    fontFamily: fonts.InterBold,
    fontSize: 13,
    color: "#444444",
    letterSpacing: 1,
  },
  editBtn: {
    backgroundColor: "#F8F3EE",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 14,
  },
  editBtnText: {
    fontFamily: fonts.InterMedium,
    fontSize: 12,
    color: "#666666",
  },
  incompleteBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FCEBEB",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 6,
  },
  incompleteText: {
    fontFamily: fonts.InterMedium,
    fontSize: 10,
    color: "#C07274",
  },
  dataRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  dataLabel: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: "#666666",
  },
  dataValue: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: "#1A1A1A",
  },
  bioText: {
    maxWidth: "70%",
    textAlign: "right",
    lineHeight: 18,
  },
  cardActionsRowBtn: {
    marginTop: 10,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
  },
  gradientBtn: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  gradientBtnText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: "#1A1A1A",
  },
});
