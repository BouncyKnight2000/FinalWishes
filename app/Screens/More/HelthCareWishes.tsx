import { AppColors } from "@/app/color";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import BottomSaveActions from "@/app/components/BottomSaveActions";
import { fonts } from "@/FontFamily/Fonts";
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const DEFAULT_WISHES_STATE = {
  livingWill: '',
  organDonation: 'yes',
  selectedOrgans: ['All organs'],
  dnr: 'yes',
  poaName: '',
  poaPhone: '',
  poaEmail: '',
  additionalPrefs: '',
};

export default function HelthCareWishes() {
  // Accordion Expand/Collapse states
  const [expanded, setExpanded] = useState({
    livingWill: true,
    organDonation: true,
    dnr: true,
    poa: true,
    additionalPrefs: true,
  });

  // State values for all input fields
  const [livingWill, setLivingWill] = useState(DEFAULT_WISHES_STATE.livingWill);
  const [organDonation, setOrganDonation] = useState<string | null>(DEFAULT_WISHES_STATE.organDonation);
  const [selectedOrgans, setSelectedOrgans] = useState<string[]>(DEFAULT_WISHES_STATE.selectedOrgans);
  const [dnr, setDnr] = useState<string | null>(DEFAULT_WISHES_STATE.dnr);
  const [poaName, setPoaName] = useState(DEFAULT_WISHES_STATE.poaName);
  const [poaPhone, setPoaPhone] = useState(DEFAULT_WISHES_STATE.poaPhone);
  const [poaEmail, setPoaEmail] = useState(DEFAULT_WISHES_STATE.poaEmail);
  const [additionalPrefs, setAdditionalPrefs] = useState(DEFAULT_WISHES_STATE.additionalPrefs);

  // Determine if form state has been modified
  const isDirty = 
    livingWill !== DEFAULT_WISHES_STATE.livingWill ||
    organDonation !== DEFAULT_WISHES_STATE.organDonation ||
    JSON.stringify(selectedOrgans) !== JSON.stringify(DEFAULT_WISHES_STATE.selectedOrgans) ||
    dnr !== DEFAULT_WISHES_STATE.dnr ||
    poaName !== DEFAULT_WISHES_STATE.poaName ||
    poaPhone !== DEFAULT_WISHES_STATE.poaPhone ||
    poaEmail !== DEFAULT_WISHES_STATE.poaEmail ||
    additionalPrefs !== DEFAULT_WISHES_STATE.additionalPrefs;

  const toggleSection = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleOrgan = (organ: string) => {
    if (selectedOrgans.includes(organ)) {
      setSelectedOrgans(selectedOrgans.filter(o => o !== organ));
    } else {
      setSelectedOrgans([...selectedOrgans, organ]);
    }
  };

  const handleSave = () => {
    Alert.alert('Success', 'Healthcare Preferences saved successfully.');
  };

  const handleRevert = () => {
    Alert.alert(
      'Revert Changes',
      'Are you sure you want to discard all your edits and restore the original state?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Restore', 
          style: 'destructive',
          onPress: () => {
            setLivingWill(DEFAULT_WISHES_STATE.livingWill);
            setOrganDonation(DEFAULT_WISHES_STATE.organDonation);
            setSelectedOrgans(DEFAULT_WISHES_STATE.selectedOrgans);
            setDnr(DEFAULT_WISHES_STATE.dnr);
            setPoaName(DEFAULT_WISHES_STATE.poaName);
            setPoaPhone(DEFAULT_WISHES_STATE.poaPhone);
            setPoaEmail(DEFAULT_WISHES_STATE.poaEmail);
            setAdditionalPrefs(DEFAULT_WISHES_STATE.additionalPrefs);
          }
        }
      ]
    );
  };

  const OrganPill = ({ label }: { label: string }) => {
    const isSelected = selectedOrgans.includes(label);
    return (
      <TouchableOpacity
        style={[styles.pill, isSelected && styles.pillSelected]}
        onPress={() => toggleOrgan(label)}
      >
        <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  const RadioButton = ({ label, selected, onPress, hasHeart }: any) => (
    <TouchableOpacity style={[styles.radioContainer, selected && styles.radioContainerSelected]} onPress={onPress}>
      <View style={[styles.radioCircle, selected && styles.radioCircleSelected]}>
        {selected && hasHeart ? (
          <MaterialCommunityIcons name="heart" size={12} color={AppColors.babyPink} />
        ) : selected ? (
          <View style={styles.radioInnerCircle} />
        ) : null}
      </View>
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Header />

          {/* Hero Banner */}
          <HeroBanner
            titleLight="Your Healthcare"
            titleBold="Wishes"
            subtitle="Ensure your medical care reflects your values and choices."
          />

          {/* LIVING WILL */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('livingWill')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>LIVING WILL</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.livingWill ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>
            {expanded.livingWill && (
              <View>
                <Text style={styles.sectionSubtitleText}>Living Will</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="Describe your wishes here for life sustaining treatments."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={livingWill}
                    onChangeText={setLivingWill}
                    maxLength={200}
                  />
                </View>
                <Text style={styles.wordCount}>{livingWill.length}/200 characters</Text>
              </View>
            )}
          </View>

          {/* ORGAN DONATION */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('organDonation')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>ORGAN DONATION</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.organDonation ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>
            {expanded.organDonation && (
              <View>
                <Text style={styles.questionText}>Would you like to donate your organs?</Text>

                <RadioButton
                  label="Yes, I wish to donate"
                  selected={organDonation === 'yes'}
                  onPress={() => setOrganDonation('yes')}
                  hasHeart
                />
                <RadioButton
                  label="No, I do not wish to donate"
                  selected={organDonation === 'no'}
                  onPress={() => setOrganDonation('no')}
                />
                <RadioButton
                  label="I'm not sure yet"
                  selected={organDonation === 'unsure'}
                  onPress={() => setOrganDonation('unsure')}
                />

                <Text style={styles.selectOrgansText}>Select organs <Text style={styles.optionalText}>(optional)</Text></Text>
                <View style={styles.pillsRow}>
                  <OrganPill label="All organs" />
                  <OrganPill label="Skin" />
                  <OrganPill label="Kidneys" />
                  <OrganPill label="Liver" />
                  <OrganPill label="Heart" />
                  <OrganPill label="Eyes" />
                  <OrganPill label="Lungs" />
                </View>
              </View>
            )}
          </View>

          {/* DO NOT RESUSCITATE */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('dnr')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>DO NOT RESUSCITATE (DNR)</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.dnr ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>
            {expanded.dnr && (
              <View>
                <Text style={styles.questionText}>Do you have a Do Not Resuscitate (DNR) order?</Text>

                <RadioButton
                  label="Yes, I have a DNR order"
                  selected={dnr === 'yes'}
                  onPress={() => setDnr('yes')}
                />
                <RadioButton
                  label="No, I do not have a DNR order"
                  selected={dnr === 'no'}
                  onPress={() => setDnr('no')}
                />
                <RadioButton
                  label="I'm not sure yet"
                  selected={dnr === 'unsure'}
                  onPress={() => setDnr('unsure')}
                />
              </View>
            )}
          </View>

          {/* POWER OF ATTORNEY */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('poa')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>POWER OF ATTORNEY FOR HEALTHCARE</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.poa ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>
            {expanded.poa && (
              <View>
                <Text style={styles.questionText}>Contact information for your primary healthcare agent</Text>

                <TextInput
                  style={styles.singleInput}
                  placeholder="Name"
                  placeholderTextColor="#A0A0A0"
                  value={poaName}
                  onChangeText={setPoaName}
                />
                <TextInput
                  style={styles.singleInput}
                  placeholder="Phone number"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="phone-pad"
                  value={poaPhone}
                  onChangeText={setPoaPhone}
                />
                <TextInput
                  style={styles.singleInput}
                  placeholder="Email address"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={poaEmail}
                  onChangeText={setPoaEmail}
                />
              </View>
            )}
          </View>

          {/* ADDITIONAL MEDICAL PREFERENCES */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('additionalPrefs')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>ADDITIONAL MEDICAL PREFERENCES</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.additionalPrefs ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>
            {expanded.additionalPrefs && (
              <View>
                <Text style={styles.questionText}>Any other medical wishes or preferences.</Text>

                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="Include any other medical preferences, allergies, current medications, etc."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={additionalPrefs}
                    onChangeText={setAdditionalPrefs}
                  />
                </View>
              </View>
            )}
          </View>

          {/* Reusable Bottom Capsule Save Actions Component! */}
          <BottomSaveActions
            saveLabel="Save Healthcare Preferences"
            onSave={handleSave}
            onRevert={handleRevert}
            isDirty={isDirty}
          />

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  container: {
    flex: 1,
    backgroundColor: AppColors.bgColor,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 12,
    color: AppColors.lightBlack,
    letterSpacing: 0.5,
    flex: 1,
    marginRight: 10,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionSubtitleText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 10,
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: "#F7F4F0",
    borderRadius: 16,
    padding: 15,
    backgroundColor: "#FFFFFF",
  },
  textArea: {
    fontFamily: fonts.InterLight,
    fontSize: 13,
    color: AppColors.lightBlack,
    height: 100,
    textAlignVertical: "top",
  },
  wordCount: {
    fontFamily: fonts.InterRegular,
    fontSize: 11,
    color: "#A0A0A0",
    textAlign: "right",
    marginTop: 6,
  },
  questionText: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 15,
    lineHeight: 18,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AppColors.color_F8F4ED,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  radioContainerSelected: {
    backgroundColor: "#F9EAE6",
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E0D7D3",
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  radioCircleSelected: {
    borderColor: AppColors.babyPink,
    backgroundColor: "#FFFFFF",
  },
  radioInnerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppColors.babyPink,
  },
  radioLabel: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
  },
  selectOrgansText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginTop: 15,
    marginBottom: 12,
  },
  optionalText: {
    color: AppColors.babyPink,
    fontFamily: fonts.InterRegular,
  },
  pillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    backgroundColor: AppColors.color_F8F4ED,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  pillSelected: {
    backgroundColor: "#F3DDD7",
  },
  pillText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
  },
  pillTextSelected: {
    color: AppColors.lightBlack,
  },
  singleInput: {
    borderWidth: 1,
    borderColor: "#F7F4F0",
    borderRadius: 16,
    padding: 15,
    backgroundColor: "#FFFFFF",
    fontFamily: fonts.InterLight,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 12,
  },
});