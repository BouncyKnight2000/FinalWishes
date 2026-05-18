import { AppColors } from "@/app/color";
import Header from "@/app/components/Header";
import HeroBanner from "@/app/components/HeroBanner";
import BottomSaveActions from "@/app/components/BottomSaveActions";
import { fonts } from "@/FontFamily/Fonts";
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const INITIAL_STATE = {
  willLocation: 'Safe deposit box at Chase Bank, Branch 42',
  executorName: 'Eleanor Vance',
  executorPhone: '+1 (555) 019-2834',
  executorEmail: 'eleanor.vance@example.com',
  executorRelation: 'Spouse',
  attorneyName: 'John Smith',
  attorneyPhone: '+1 (555) 014-9988',
  attorneyEmail: 'john.smith@smithlaw.com',
  attorneyFirm: 'Smith & Associates',
  insurancePolicies: 'MetLife Term Life - Policy #99283-A\nBeneficiary: Eleanor Vance',
  bankAccounts: 'Chase Checking & Savings accounts',
  investmentsAssets: 'Vanguard 401k, primary residence in Seattle',
};

export default function LeagalFinancialInfo() {
  const navigation = useNavigation();

  // Accordion Expand/Collapse States
  const [expanded, setExpanded] = useState({
    willLocation: true,
    executor: true,
    attorney: true,
    insurance: true,
    bankAccounts: true,
    investments: true,
  });

  // State values for all input fields
  const [willLocation, setWillLocation] = useState(INITIAL_STATE.willLocation);
  const [executorName, setExecutorName] = useState(INITIAL_STATE.executorName);
  const [executorPhone, setExecutorPhone] = useState(INITIAL_STATE.executorPhone);
  const [executorEmail, setExecutorEmail] = useState(INITIAL_STATE.executorEmail);
  const [executorRelation, setExecutorRelation] = useState(INITIAL_STATE.executorRelation);
  const [attorneyName, setAttorneyName] = useState(INITIAL_STATE.attorneyName);
  const [attorneyPhone, setAttorneyPhone] = useState(INITIAL_STATE.attorneyPhone);
  const [attorneyEmail, setAttorneyEmail] = useState(INITIAL_STATE.attorneyEmail);
  const [attorneyFirm, setAttorneyFirm] = useState(INITIAL_STATE.attorneyFirm);
  const [insurancePolicies, setInsurancePolicies] = useState(INITIAL_STATE.insurancePolicies);
  const [bankAccounts, setBankAccounts] = useState(INITIAL_STATE.bankAccounts);
  const [investmentsAssets, setInvestmentsAssets] = useState(INITIAL_STATE.investmentsAssets);

  // Determine if form state has been modified
  const isDirty = 
    willLocation !== INITIAL_STATE.willLocation ||
    executorName !== INITIAL_STATE.executorName ||
    executorPhone !== INITIAL_STATE.executorPhone ||
    executorEmail !== INITIAL_STATE.executorEmail ||
    executorRelation !== INITIAL_STATE.executorRelation ||
    attorneyName !== INITIAL_STATE.attorneyName ||
    attorneyPhone !== INITIAL_STATE.attorneyPhone ||
    attorneyEmail !== INITIAL_STATE.attorneyEmail ||
    attorneyFirm !== INITIAL_STATE.attorneyFirm ||
    insurancePolicies !== INITIAL_STATE.insurancePolicies ||
    bankAccounts !== INITIAL_STATE.bankAccounts ||
    investmentsAssets !== INITIAL_STATE.investmentsAssets;

  const toggleSection = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSave = () => {
    Alert.alert('Success', 'Legal & Financial Preferences saved successfully.');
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
            setWillLocation(INITIAL_STATE.willLocation);
            setExecutorName(INITIAL_STATE.executorName);
            setExecutorPhone(INITIAL_STATE.executorPhone);
            setExecutorEmail(INITIAL_STATE.executorEmail);
            setExecutorRelation(INITIAL_STATE.executorRelation);
            setAttorneyName(INITIAL_STATE.attorneyName);
            setAttorneyPhone(INITIAL_STATE.attorneyPhone);
            setAttorneyEmail(INITIAL_STATE.attorneyEmail);
            setAttorneyFirm(INITIAL_STATE.attorneyFirm);
            setInsurancePolicies(INITIAL_STATE.insurancePolicies);
            setBankAccounts(INITIAL_STATE.bankAccounts);
            setInvestmentsAssets(INITIAL_STATE.investmentsAssets);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Navigation Header bar with Back Arrow */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navCircleBtn} onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={20} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Legal & Financial</Text>
        <TouchableOpacity style={styles.navCircleBtn} onPress={() => Alert.alert('Info', 'Manage your legal records and estate planners securely.')}>
          <Feather name="info" size={16} color="#E3A3A4" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Header />

          {/* Hero Banner */}
          <HeroBanner
            titleLight="Legal & Financial"
            titleBold="Information"
            subtitle="Document important legal and financial details to help your loved ones."
          />

          {/* 1. WILL LOCATION */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('willLocation')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>WILL LOCATION</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.willLocation ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.willLocation && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Where is your will located?</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="e.g., Safe deposit box at Chase Bank, Branch 42..."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={willLocation}
                    onChangeText={setWillLocation}
                  />
                </View>
              </View>
            )}
          </View>

          {/* 2. EXECUTOR */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('executor')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>EXECUTOR</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.executor ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.executor && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Who is the executor of your estate?</Text>
                <TextInput
                  style={styles.singleInput}
                  placeholder="Name"
                  placeholderTextColor="#A0A0A0"
                  value={executorName}
                  onChangeText={setExecutorName}
                />
                <TextInput
                  style={styles.singleInput}
                  placeholder="Phone number"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="phone-pad"
                  value={executorPhone}
                  onChangeText={setExecutorPhone}
                />
                <TextInput
                  style={styles.singleInput}
                  placeholder="Email address"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={executorEmail}
                  onChangeText={setExecutorEmail}
                />
                
                {/* Selector block with Chevron down */}
                <TouchableOpacity 
                  style={styles.selectorContainer} 
                  onPress={() => {
                    Alert.alert('Select Relation', 'Choose relation to executor', [
                      { text: 'Spouse', onPress: () => setExecutorRelation('Spouse') },
                      { text: 'Child', onPress: () => setExecutorRelation('Child') },
                      { text: 'Sibling', onPress: () => setExecutorRelation('Sibling') },
                      { text: 'Friend', onPress: () => setExecutorRelation('Friend') },
                      { text: 'Other', onPress: () => setExecutorRelation('Other') },
                    ]);
                  }}
                >
                  <Text style={[styles.selectorText, !executorRelation && { color: '#A0A0A0' }]}>
                    {executorRelation || 'Relation'}
                  </Text>
                  <Feather name="chevron-down" size={16} color="#A0A0A0" />
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* 3. ATTORNEY INFORMATION */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('attorney')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>ATTORNEY INFORMATION</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.attorney ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.attorney && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Contact information for your attorney</Text>
                <TextInput
                  style={styles.singleInput}
                  placeholder="Name"
                  placeholderTextColor="#A0A0A0"
                  value={attorneyName}
                  onChangeText={setAttorneyName}
                />
                <TextInput
                  style={styles.singleInput}
                  placeholder="Phone number"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="phone-pad"
                  value={attorneyPhone}
                  onChangeText={setAttorneyPhone}
                />
                <TextInput
                  style={styles.singleInput}
                  placeholder="Email address"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={attorneyEmail}
                  onChangeText={setAttorneyEmail}
                />
                <TextInput
                  style={styles.singleInput}
                  placeholder="Firm name"
                  placeholderTextColor="#A0A0A0"
                  value={attorneyFirm}
                  onChangeText={setAttorneyFirm}
                />
              </View>
            )}
          </View>

          {/* 4. INSURANCE POLICIES */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('insurance')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>INSURANCE POLICIES</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.insurance ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.insurance && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>List your insurance policies & beneficiaries</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="Life insurance, health insurance, policy numbers, company contacts, beneficiaries..."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={insurancePolicies}
                    onChangeText={setInsurancePolicies}
                  />
                </View>
              </View>
            )}
          </View>

          {/* 5. BANK ACCOUNTS */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('bankAccounts')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>BANK ACCOUNTS</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.bankAccounts ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.bankAccounts && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Information about your bank accounts</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="Bank names, account types, approximate balances (avoid specific account numbers for security)..."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={bankAccounts}
                    onChangeText={setBankAccounts}
                  />
                </View>
              </View>
            )}
          </View>

          {/* 6. INVESTMENTS & ASSETS */}
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.sectionHeaderRow} onPress={() => toggleSection('investments')} activeOpacity={0.7}>
              <Text style={styles.sectionTitle}>INVESTMENTS & ASSETS</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name={expanded.investments ? "minus" : "plus"} size={16} color={AppColors.babyPink} />
              </View>
            </TouchableOpacity>

            {expanded.investments && (
              <View style={styles.contentBody}>
                <Text style={styles.questionText}>Info about your investment accounts, real estate, etc.</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    style={styles.textArea}
                    placeholder="Stocks, bonds, retirement accounts, real estate, valuable possessions..."
                    placeholderTextColor="#A0A0A0"
                    multiline
                    value={investmentsAssets}
                    onChangeText={setInvestmentsAssets}
                  />
                </View>
              </View>
            )}
          </View>

          {/* Reusable Bottom Capsule Save Actions Component! */}
          <BottomSaveActions
            saveLabel="Save Legal & Financial Preferences"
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
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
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
  },
  sectionTitle: {
    fontFamily: fonts.InterSemiBold,
    fontSize: 14,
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
  contentBody: {
    marginTop: 15,
  },
  questionText: {
    fontFamily: fonts.InterRegular,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 15,
    lineHeight: 18,
  },
  singleInput: {
    borderWidth: 1,
    borderColor: "#FDF0EC",
    borderRadius: 16,
    padding: 15,
    backgroundColor: "#FFFFFF",
    fontFamily: fonts.InterLight,
    fontSize: 13,
    color: AppColors.lightBlack,
    marginBottom: 12,
  },
  selectorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FDF0EC',
    borderRadius: 16,
    padding: 15,
    backgroundColor: '#FFFFFF',
  },
  selectorText: {
    fontFamily: fonts.InterLight,
    fontSize: 13,
    color: AppColors.lightBlack,
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: "#FDF0EC",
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
});
