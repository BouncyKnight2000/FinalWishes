import { AppColors, AppSpacing } from "@/app/color";
import BottomSaveActions from "@/app/components/BottomSaveActions";
import { fonts } from "@/FontFamily/Fonts";
import { Feather, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, SafeAreaView } from 'react-native';

const MODULES = ['About Me', 'Healthcare', 'Funeral', 'Legal/Financial', 'Messages'];

export default function CreateTrustedContact() {
  const navigation = useNavigation();

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [relation, setRelation] = useState('');
  const [selectedModules, setSelectedModules] = useState<string[]>(['About Me']);
  const [isLegacy, setIsLegacy] = useState(true);
  const [notes, setNotes] = useState('');

  // Expand/Collapse states
  const [infoExpanded, setInfoExpanded] = useState(true);
  const [accessExpanded, setAccessExpanded] = useState(true);
  const [notesExpanded, setNotesExpanded] = useState(true);

  // Helper check for dirty state
  const isDirty =
    name !== '' ||
    phone !== '' ||
    email !== '' ||
    relation !== '' ||
    selectedModules.length !== 1 ||
    selectedModules[0] !== 'About Me' ||
    !isLegacy ||
    notes !== '';

  const handleRevert = () => {
    setName('');
    setPhone('');
    setEmail('');
    setRelation('');
    setSelectedModules(['About Me']);
    setIsLegacy(true);
    setNotes('');
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a contact name.');
      return;
    }
    Alert.alert('Success', 'Trusted contact created successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  const toggleModule = (mod: string) => {
    if (selectedModules.includes(mod)) {
      setSelectedModules(selectedModules.filter(m => m !== mod));
    } else {
      setSelectedModules([...selectedModules, mod]);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* 1. TOP NAV BAR */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navCircleBtn} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={20} color="#E3A3A4" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Create Trusted Contact</Text>
        <TouchableOpacity style={styles.navInfoBtn} onPress={() => Alert.alert('Information', 'Create a designated contact to hold and view your directives.')}>
          <Feather name="info" size={16} color="#E3A3A4" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* 2. HERO CARD */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Add New <Text style={styles.heroTitleBold}>Trusted Contact</Text></Text>
          <Text style={styles.heroSubtitle}>Enter the contact's information and specify what they can access.</Text>
        </View>

        {/* 3. CONTACT INFO ACCORDION */}
        <View style={styles.sectionCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.sectionTitle}>CONTACT INFO</Text>
            <TouchableOpacity style={styles.collapseBtn} onPress={() => setInfoExpanded(!infoExpanded)}>
              <Feather name={infoExpanded ? "minus" : "plus"} size={16} color="#E3A3A4" />
            </TouchableOpacity>
          </View>
          
          {infoExpanded && (
            <View style={styles.cardContent}>
              <Text style={styles.cardSubtitle}>Enter details about this contact.</Text>
              
              <TextInput
                style={styles.textInput}
                placeholder="Name"
                placeholderTextColor="#AAAAAA"
                value={name}
                onChangeText={setName}
              />
              
              <TextInput
                style={styles.textInput}
                placeholder="Phone number"
                placeholderTextColor="#AAAAAA"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
              
              <TextInput
                style={styles.textInput}
                placeholder="Email address"
                placeholderTextColor="#AAAAAA"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />

              {/* Relation selector mock dropdown */}
              <TouchableOpacity 
                style={styles.dropdownInput} 
                onPress={() => {
                  Alert.alert(
                    'Select Relation',
                    'Choose connection type',
                    [
                      { text: 'Son', onPress: () => setRelation('Son') },
                      { text: 'Daughter', onPress: () => setRelation('Daughter') },
                      { text: 'Spouse', onPress: () => setRelation('Spouse') },
                      { text: 'Executor', onPress: () => setRelation('Executor') },
                      { text: 'Attorney', onPress: () => setRelation('Attorney') },
                      { text: 'Other', onPress: () => setRelation('Other') },
                    ]
                  );
                }}
              >
                <Text style={[styles.dropdownText, relation ? styles.dropdownSelectedText : null]}>
                  {relation || "Relation"}
                </Text>
                <Feather name="chevron-down" size={16} color="#E3A3A4" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* 4. MODULE CONTACT CAN ACCESS */}
        <View style={styles.sectionCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.sectionTitle}>MODULE CONTACT CAN ACCESS</Text>
            <TouchableOpacity style={styles.collapseBtn} onPress={() => setAccessExpanded(!accessExpanded)}>
              <Feather name={accessExpanded ? "minus" : "plus"} size={16} color="#E3A3A4" />
            </TouchableOpacity>
          </View>

          {accessExpanded && (
            <View style={styles.cardContent}>
              <Text style={styles.cardSubtitle}>Select module</Text>
              <View style={styles.chipRow}>
                {MODULES.map((mod) => {
                  const isActive = selectedModules.includes(mod);
                  return (
                    <TouchableOpacity
                      key={mod}
                      style={[styles.chip, isActive ? styles.chipActive : styles.chipInactive]}
                      onPress={() => toggleModule(mod)}
                    >
                      <Text style={[styles.chipText, isActive ? styles.chipTextActive : styles.chipTextInactive]}>
                        {mod}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </View>

        {/* 5. LEGACY CONTACT TOGGLE */}
        <View style={styles.toggleCard}>
          <View style={styles.toggleLeft}>
            <Text style={styles.toggleTitle}>Legacy Contact</Text>
            <Text style={styles.toggleSubtitle}>Automatically receives access upon your passing</Text>
          </View>
          <TouchableOpacity 
            style={[styles.switchContainer, isLegacy ? styles.switchActive : styles.switchInactive]}
            onPress={() => setIsLegacy(!isLegacy)}
            activeOpacity={0.8}
          >
            <View style={[styles.switchCircle, isLegacy ? styles.switchCircleActive : styles.switchCircleInactive]} />
          </TouchableOpacity>
        </View>

        {/* 6. NOTES */}
        <View style={styles.sectionCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.sectionTitle}>NOTES</Text>
            <TouchableOpacity style={styles.collapseBtn} onPress={() => setNotesExpanded(!notesExpanded)}>
              <Feather name={notesExpanded ? "minus" : "plus"} size={16} color="#E3A3A4" />
            </TouchableOpacity>
          </View>

          {notesExpanded && (
            <View style={styles.cardContent}>
              <Text style={styles.cardSubtitle}>Enter your notes.</Text>
              <TextInput
                style={styles.notesArea}
                placeholder="Any special instructions or information for this contact.."
                placeholderTextColor="#AAAAAA"
                multiline={true}
                numberOfLines={4}
                value={notes}
                onChangeText={setNotes}
              />
            </View>
          )}
        </View>

        {/* 7. BOTTOM ALERT BOX */}
        <View style={styles.alertBlock}>
          <View style={styles.alertIconCircle}>
            <Feather name="info" size={16} color="#E3A3A4" />
          </View>
          <Text style={styles.alertBody}>
            Lorem ipsum dolor sit amet consectetur. In nec nisl fringilla egestas. Massa ac non quam elit tellus consequat tempus et.
          </Text>
        </View>

        {/* 8. SAVE ACTION footer */}
        <BottomSaveActions
          onSave={handleSave}
          onRevert={handleRevert}
          isDirty={isDirty}
          saveLabel="Continue"
        />

      </ScrollView>
    </SafeAreaView>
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
    marginTop: 10,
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
  navInfoBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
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
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    marginBottom: AppSpacing.cardMargin,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FAF7F4",
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontFamily: fonts.InterBold,
    fontSize: 13,
    color: "#444444",
    letterSpacing: 1,
    flex: 1,
  },
  collapseBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFF5F2",
    justifyContent: "center",
    alignItems: "center",
  },
  cardContent: {
    marginTop: 14,
  },
  cardSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#666666",
    marginBottom: 16,
  },
  textInput: {
    height: 52,
    borderWidth: 1,
    borderColor: "#F3EBE6",
    borderRadius: 16,
    paddingHorizontal: 16,
    fontFamily: fonts.InterRegular,
    fontSize: 14,
    color: "#1A1A1A",
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  dropdownInput: {
    height: 52,
    borderWidth: 1,
    borderColor: "#F3EBE6",
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  dropdownText: {
    fontFamily: fonts.InterRegular,
    fontSize: 14,
    color: "#AAAAAA",
  },
  dropdownSelectedText: {
    color: "#1A1A1A",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: "#FCEBEB",
    borderColor: "#FBD4D4",
  },
  chipInactive: {
    backgroundColor: "#F8F3EE",
    borderColor: "#F3EBE6",
  },
  chipText: {
    fontFamily: fonts.InterMedium,
    fontSize: 13,
  },
  chipTextActive: {
    color: "#1A1A1A",
    fontFamily: fonts.InterSemiBold,
  },
  chipTextInactive: {
    color: "#444444",
  },
  toggleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: AppSpacing.cardMargin,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.02,
    shadowRadius: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FAF7F4",
  },
  toggleLeft: {
    flex: 1,
    paddingRight: 10,
  },
  toggleTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 14,
    color: "#1A1A1A",
    marginBottom: 4,
  },
  toggleSubtitle: {
    fontFamily: fonts.InterRegular,
    fontSize: 12,
    color: "#666666",
    lineHeight: 16,
  },
  switchContainer: {
    width: 52,
    height: 32,
    borderRadius: 16,
    padding: 4,
    justifyContent: "center",
  },
  switchActive: {
    backgroundColor: "#1A1A1A",
  },
  switchInactive: {
    backgroundColor: "#E2D7CF",
  },
  switchCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  switchCircleActive: {
    alignSelf: "flex-end",
  },
  switchCircleInactive: {
    alignSelf: "flex-start",
  },
  notesArea: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: "#F3EBE6",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontFamily: fonts.InterRegular,
    fontSize: 14,
    color: "#1A1A1A",
    textAlignVertical: "top",
    backgroundColor: "#FFFFFF",
  },
  alertBlock: {
    backgroundColor: "#FCF8F5",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: AppSpacing.cardMargin,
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
  alertBody: {
    fontFamily: fonts.InterRegular,
    fontSize: 11,
    color: "#666666",
    lineHeight: 16,
    flex: 1,
  },
});
