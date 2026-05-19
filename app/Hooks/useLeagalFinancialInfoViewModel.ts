import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export const INITIAL_STATE = {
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
