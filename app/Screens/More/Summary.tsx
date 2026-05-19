import { AppColors, AppSpacing } from "@/app/color";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import PrimaryButton from "@/app/components/PrimaryButton";
import { homeImages } from "@/app/image";
import { fonts } from "@/FontFamily/Fonts";
import { Feather } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import React, { useCallback, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '@/app/firebaseConfig';

const NA = 'N/A';

const hasText = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
const textOrNA = (value: unknown) => hasText(value) ? String(value).trim() : NA;
const titleCase = (value: unknown) => hasText(value)
  ? String(value).trim().replace(/\b\w/g, char => char.toUpperCase())
  : NA;

const listOrNA = <T,>(items: T[] | undefined, getLabel: (item: T) => string) => {
  if (!Array.isArray(items) || items.length === 0) return NA;
  const labels = items.map(getLabel).filter(hasText);
  return labels.length > 0 ? labels.join(', ') : NA;
};

const countOrNA = (items: unknown[] | undefined, singular: string, plural: string) => {
  if (!Array.isArray(items) || items.length === 0) return NA;
  return `${items.length} ${items.length === 1 ? singular : plural}`;
};

export default function Summary() {
  const navigation = useNavigation();
  const [userData, setUserData] = useState<any>({});
  const [messages, setMessages] = useState<any[]>([]);

  const fetchSummary = useCallback(async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      setUserData({});
      setMessages([]);
      return;
    }

    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const userSnap = await getDoc(userRef);
      setUserData(userSnap.exists() ? userSnap.data() : {});

      const messagesQuery = query(
        collection(db, 'messages'),
        where('ownerId', '==', currentUser.uid)
      );
      const messagesSnap = await getDocs(messagesQuery);
      setMessages(messagesSnap.docs.map(messageDoc => ({
        id: messageDoc.id,
        ...messageDoc.data(),
      })));
    } catch (error) {
      console.error('Error loading summary data:', error);
      Alert.alert('Error', 'Failed to load summary data. Please try again.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchSummary();
    }, [fetchSummary])
  );

  const healthcare = userData.healthcare || {};
  const funeral = userData.funeral || {};
  const legalFinancial = userData.legalFinancial || {};
  const trustedContacts = Array.isArray(userData.trustedContacts) ? userData.trustedContacts : [];

  const uniqueRecipients = Array.from(new Set(
    messages
      .map(message => message.recipient)
      .filter(hasText)
      .map(recipient => String(recipient).trim())
  ));
  const funeralRequiredFields = [
    funeral.disposition,
    funeral.serviceType,
    funeral.headstoneDetails,
    funeral.inscriptionDetails,
    funeral.specialRequestsDetails,
  ];
  const isFuneralComplete = funeralRequiredFields.every(hasText)
    && Array.isArray(funeral.songs)
    && funeral.songs.length > 0
    && Array.isArray(funeral.speakers)
    && funeral.speakers.length > 0;

  return (
    <View style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Welcome Header */}
        <Header />

        {/* 1. HERO BANNER */}
        <HeroBanner
            titleLight="Summary of Your"
            titleBold="Final Wishes"
            subtitle="A complete overview of all your documented wishes."
        />

        {/* 2. ACTIONS LIST CONTAINER */}
        <View style={styles.actionsContainer}>
          {/* Download PDF Row */}
          <TouchableOpacity style={styles.actionRow} onPress={() => Alert.alert('Download Summary', 'Generating your complete PDF blueprint...')} activeOpacity={0.7}>
            <View style={styles.actionLeft}>
              <View style={styles.actionIconCard}>
                <Image source={homeImages.DocumentDownload} style={{ width: 18, height: 18, tintColor: '#ED9A9C' }} resizeMode="contain" />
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
            <Text style={styles.dataValue}>{textOrNA(userData.name)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Location</Text>
            <Text style={styles.dataValue}>{textOrNA(userData.location)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>DOB</Text>
            <Text style={styles.dataValue}>{textOrNA(userData.dob)}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Bio</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(userData.lifeStory)}</Text>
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
            <Text style={styles.dataValue}>{countOrNA(messages, 'message created', 'messages created')}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Recipients</Text>
            <Text style={styles.dataValue}>{uniqueRecipients.length > 0 ? uniqueRecipients.join(', ') : NA}</Text>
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
            <Text style={styles.dataValue}>{textOrNA(healthcare.livingWill)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Organ Donation</Text>
            <Text style={styles.dataValue}>{titleCase(healthcare.organDonation)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Selected Organs</Text>
            <Text style={styles.dataValue}>{Array.isArray(healthcare.selectedOrgans) && healthcare.selectedOrgans.length > 0 ? healthcare.selectedOrgans.join(', ') : NA}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>DNR</Text>
            <Text style={styles.dataValue}>{titleCase(healthcare.dnr)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Healthcare Agent</Text>
            <Text style={styles.dataValue}>{textOrNA(healthcare.poaName)}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Medical Preferences</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(healthcare.additionalPrefs)}</Text>
          </View>
        </View>

        {/* FUNERAL */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.cardTitleWithBadge}>
              <Text style={styles.cardTitle}>FUNERAL</Text>
              {!isFuneralComplete && (
                <View style={styles.incompleteBadge}>
                  <Feather name="clock" size={11} color="#C07274" />
                  <Text style={styles.incompleteText}>{" "}Incomplete</Text>
                </View>
              )}
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('FuneralPreferences' as never)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Burial / Cremation</Text>
            <Text style={styles.dataValue}>{titleCase(funeral.disposition)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Service Type</Text>
            <Text style={styles.dataValue}>{titleCase(funeral.serviceType)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Music</Text>
            <Text style={styles.dataValue}>{countOrNA(funeral.songs, 'song selected', 'songs selected')}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Readings / Speakers</Text>
            <Text style={styles.dataValue}>{countOrNA(funeral.speakers, 'item selected', 'items selected')}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Headstone</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(funeral.headstoneDetails)}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Inscription</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(funeral.inscriptionDetails)}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Special Requests</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(funeral.specialRequestsDetails)}</Text>
          </View>

          {!isFuneralComplete && (
            <PrimaryButton 
              title="Complete Your Data"
              onPress={() => navigation.navigate('FuneralPreferences' as never)}
              style={{ marginTop: 10 }}
            />
          )}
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
            <Text style={styles.dataLabel}>Will Location</Text>
            <Text style={styles.dataValue}>{textOrNA(legalFinancial.willLocation)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Executor</Text>
            <Text style={styles.dataValue}>{textOrNA(legalFinancial.executorName)}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Attorney</Text>
            <Text style={styles.dataValue}>{textOrNA(legalFinancial.attorneyName)}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Insurance</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(legalFinancial.insurancePolicies)}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Bank Accounts</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(legalFinancial.bankAccounts)}</Text>
          </View>
          <View style={[styles.dataRow, { alignItems: 'flex-start' }]}>
            <Text style={styles.dataLabel}>Investments & Assets</Text>
            <Text style={[styles.dataValue, styles.bioText]}>{textOrNA(legalFinancial.investmentsAssets)}</Text>
          </View>
        </View>

        {/* TRUSTED CONTACTS */}
        <View style={styles.detailCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>TRUSTED CONTACTS</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('TrustedContacts' as never)}>
              <Text style={styles.editBtnText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Status</Text>
            <Text style={styles.dataValue}>{countOrNA(trustedContacts, 'contact added', 'contacts added')}</Text>
          </View>
          <View style={styles.dataRow}>
            <Text style={styles.dataLabel}>Contacts</Text>
            <Text style={styles.dataValue}>{listOrNA(trustedContacts, (contact: any) => contact.name)}</Text>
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
    flex: 1,
    marginRight: 12,
  },
  dataValue: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: "#1A1A1A",
    flexShrink: 1,
    maxWidth: "62%",
    textAlign: "right",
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
