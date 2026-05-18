import { AppColors } from "@/app/color";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import { fonts } from "@/FontFamily/Fonts";
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HelthCareWishes() {
  const [livingWill, setLivingWill] = useState('');
  const [organDonation, setOrganDonation] = useState<string | null>('yes');
  const [selectedOrgans, setSelectedOrgans] = useState<string[]>(['All organs']);
  const [dnr, setDnr] = useState<string | null>('yes');
  const [poaName, setPoaName] = useState('');
  const [poaPhone, setPoaPhone] = useState('');
  const [poaEmail, setPoaEmail] = useState('');
  const [additionalPrefs, setAdditionalPrefs] = useState('');

  const [expanded, setExpanded] = useState({
    livingWill: true,
    organDonation: true,
    dnr: true,
    poa: true,
    additionalPrefs: true,
  });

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
                <Text style={styles.sectionSubtitle}>Living Will</Text>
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
                <Text style={styles.wordCount}>{livingWill.length}/200 words</Text>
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
              <Text style={styles.sectionTitle}>DO NOT RESUSCITATE</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.dnr ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>
            {expanded.dnr && (
              <View>
                <Text style={styles.questionText}>Specify your wishes regarding resuscitation</Text>

                <RadioButton
                  label="Yes, I have a DNR order."
                  selected={dnr === 'yes'}
                  onPress={() => setDnr('yes')}
                />
                <RadioButton
                  label="No, I wish to be resuscitated."
                  selected={dnr === 'no'}
                  onPress={() => setDnr('no')}
                />
                <RadioButton
                  label="hasn't decided yet."
                  selected={dnr === 'unsure'}
                  onPress={() => setDnr('unsure')}
                />
              </View>
            )}
          </View>

          {/* POWER OF ATTORNEY */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('poa')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>POWER OF ATTORNEY</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.poa ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>
            {expanded.poa && (
              <View>
                <Text style={styles.questionText}>Name the person who should make medical decisions on your behalf.</Text>

                <TextInput style={styles.singleInput} placeholder="Name" placeholderTextColor="#A0A0A0" value={poaName} onChangeText={setPoaName} />
                <TextInput style={styles.singleInput} placeholder="Phone number" placeholderTextColor="#A0A0A0" value={poaPhone} onChangeText={setPoaPhone} keyboardType="phone-pad" />
                <TextInput style={styles.singleInput} placeholder="email" placeholderTextColor="#A0A0A0" value={poaEmail} onChangeText={setPoaEmail} keyboardType="email-address" autoCapitalize="none" />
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

          {/* Bottom Actions */}
          <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.saveButton}>
              <Text style={styles.saveButtonText}>Save Healthcare Preferences</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.undoButton}>
              <Ionicons name="return-up-back" size={24} color={AppColors.lightBlack} />
            </TouchableOpacity>
          </View>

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
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: AppColors.color_F8F4ED,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionSubtitle: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 12,
  },
  questionText: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 15,
    lineHeight: 18,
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
    height: 80,
    textAlignVertical: "top",
  },
  wordCount: {
    fontFamily: fonts.InterRegular,
    fontSize: 11,
    color: "#A0A0A0",
    marginTop: 8,
    textAlign: "left",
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
  bottomActions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  saveButton: {
    flex: 1,
    backgroundColor: AppColors.lightPink,
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  saveButtonText: {
    fontFamily: fonts.InterMedium,
    fontSize: 14,
    color: AppColors.lightBlack,
  },
  undoButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0EBE6",
  },
});