import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

export const DEFAULT_LEGAL_FINANCIAL_STATE = {
  willLocation: '',
  executorName: '',
  executorPhone: '',
  executorEmail: '',
  executorRelation: '',
  attorneyName: '',
  attorneyPhone: '',
  attorneyEmail: '',
  attorneyFirm: '',
  insurancePolicies: '',
  bankAccounts: '',
  investmentsAssets: '',
};

export const useLeagalFinancialInfoViewModel = () => {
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

  const [savedState, setSavedState] = useState(DEFAULT_LEGAL_FINANCIAL_STATE);

  // State values for all input fields
  const [willLocation, setWillLocation] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.willLocation);
  const [executorName, setExecutorName] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.executorName);
  const [executorPhone, setExecutorPhone] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.executorPhone);
  const [executorEmail, setExecutorEmail] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.executorEmail);
  const [executorRelation, setExecutorRelation] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.executorRelation);
  const [attorneyName, setAttorneyName] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.attorneyName);
  const [attorneyPhone, setAttorneyPhone] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.attorneyPhone);
  const [attorneyEmail, setAttorneyEmail] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.attorneyEmail);
  const [attorneyFirm, setAttorneyFirm] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.attorneyFirm);
  const [insurancePolicies, setInsurancePolicies] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.insurancePolicies);
  const [bankAccounts, setBankAccounts] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.bankAccounts);
  const [investmentsAssets, setInvestmentsAssets] = useState(DEFAULT_LEGAL_FINANCIAL_STATE.investmentsAssets);

  // Load from Firestore
  useEffect(() => {
    const loadLegalFinancialInfo = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.legalFinancial) {
            const lf = data.legalFinancial;
            const loadedState = {
              willLocation: lf.willLocation || '',
              executorName: lf.executorName || '',
              executorPhone: lf.executorPhone || '',
              executorEmail: lf.executorEmail || '',
              executorRelation: lf.executorRelation || '',
              attorneyName: lf.attorneyName || '',
              attorneyPhone: lf.attorneyPhone || '',
              attorneyEmail: lf.attorneyEmail || '',
              attorneyFirm: lf.attorneyFirm || '',
              insurancePolicies: lf.insurancePolicies || '',
              bankAccounts: lf.bankAccounts || '',
              investmentsAssets: lf.investmentsAssets || '',
            };
            setWillLocation(loadedState.willLocation);
            setExecutorName(loadedState.executorName);
            setExecutorPhone(loadedState.executorPhone);
            setExecutorEmail(loadedState.executorEmail);
            setExecutorRelation(loadedState.executorRelation);
            setAttorneyName(loadedState.attorneyName);
            setAttorneyPhone(loadedState.attorneyPhone);
            setAttorneyEmail(loadedState.attorneyEmail);
            setAttorneyFirm(loadedState.attorneyFirm);
            setInsurancePolicies(loadedState.insurancePolicies);
            setBankAccounts(loadedState.bankAccounts);
            setInvestmentsAssets(loadedState.investmentsAssets);
            setSavedState(loadedState);
          }
        }
      } catch (error) {
        console.error('Error loading legal and financial information:', error);
      }
    };

    loadLegalFinancialInfo();
  }, []);

  // Determine if form state has been modified
  const isDirty = 
    willLocation !== savedState.willLocation ||
    executorName !== savedState.executorName ||
    executorPhone !== savedState.executorPhone ||
    executorEmail !== savedState.executorEmail ||
    executorRelation !== savedState.executorRelation ||
    attorneyName !== savedState.attorneyName ||
    attorneyPhone !== savedState.attorneyPhone ||
    attorneyEmail !== savedState.attorneyEmail ||
    attorneyFirm !== savedState.attorneyFirm ||
    insurancePolicies !== savedState.insurancePolicies ||
    bankAccounts !== savedState.bankAccounts ||
    investmentsAssets !== savedState.investmentsAssets;

  const toggleSection = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSave = async () => {
    // Validation
    const missingFields: string[] = [];
    if (!willLocation.trim()) missingFields.push('Will Location');
    if (!executorName.trim()) missingFields.push('Executor Name');
    if (!executorPhone.trim()) missingFields.push('Executor Phone');
    if (!executorEmail.trim()) missingFields.push('Executor Email');
    if (!executorRelation.trim()) missingFields.push('Executor Relation');
    if (!attorneyName.trim()) missingFields.push('Attorney Name');
    if (!attorneyPhone.trim()) missingFields.push('Attorney Phone');
    if (!attorneyEmail.trim()) missingFields.push('Attorney Email');
    if (!attorneyFirm.trim()) missingFields.push('Attorney Firm');
    if (!insurancePolicies.trim()) missingFields.push('Insurance Policies');
    if (!bankAccounts.trim()) missingFields.push('Bank Accounts');
    if (!investmentsAssets.trim()) missingFields.push('Investments & Assets');

    if (missingFields.length > 0) {
      Alert.alert('Missing Information', `Please fill out the following fields:\n- ${missingFields.join('\n- ')}`);
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert('Error', 'No authenticated user found.');
      return;
    }

    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const legalFinancialData = {
        willLocation: willLocation.trim(),
        executorName: executorName.trim(),
        executorPhone: executorPhone.trim(),
        executorEmail: executorEmail.trim(),
        executorRelation: executorRelation.trim(),
        attorneyName: attorneyName.trim(),
        attorneyPhone: attorneyPhone.trim(),
        attorneyEmail: attorneyEmail.trim(),
        attorneyFirm: attorneyFirm.trim(),
        insurancePolicies: insurancePolicies.trim(),
        bankAccounts: bankAccounts.trim(),
        investmentsAssets: investmentsAssets.trim(),
      };

      await setDoc(userRef, { legalFinancial: legalFinancialData }, { merge: true });
      setSavedState(legalFinancialData);
      Alert.alert('Success', 'Legal & Financial Preferences saved successfully.');
    } catch (error) {
      console.error('Error saving legal and financial information:', error);
      Alert.alert('Error', 'Failed to save legal and financial information. Please try again.');
    }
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
            setWillLocation(savedState.willLocation);
            setExecutorName(savedState.executorName);
            setExecutorPhone(savedState.executorPhone);
            setExecutorEmail(savedState.executorEmail);
            setExecutorRelation(savedState.executorRelation);
            setAttorneyName(savedState.attorneyName);
            setAttorneyPhone(savedState.attorneyPhone);
            setAttorneyEmail(savedState.attorneyEmail);
            setAttorneyFirm(savedState.attorneyFirm);
            setInsurancePolicies(savedState.insurancePolicies);
            setBankAccounts(savedState.bankAccounts);
            setInvestmentsAssets(savedState.investmentsAssets);
          }
        }
      ]
    );
  };

  return {
    navigation,
    expanded,
    setExpanded,
    willLocation,
    setWillLocation,
    executorName,
    setExecutorName,
    executorPhone,
    setExecutorPhone,
    executorEmail,
    setExecutorEmail,
    executorRelation,
    setExecutorRelation,
    attorneyName,
    setAttorneyName,
    attorneyPhone,
    setAttorneyPhone,
    attorneyEmail,
    setAttorneyEmail,
    attorneyFirm,
    setAttorneyFirm,
    insurancePolicies,
    setInsurancePolicies,
    bankAccounts,
    setBankAccounts,
    investmentsAssets,
    setInvestmentsAssets,
    isDirty,
    toggleSection,
    handleSave,
    handleRevert
  };
};
