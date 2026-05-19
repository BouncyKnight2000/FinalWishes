import { useState } from 'react';
import { Alert } from 'react-native';

export const DEFAULT_WISHES_STATE = {
  livingWill: '',
  organDonation: 'yes',
  selectedOrgans: ['All organs'],
  dnr: 'yes',
  poaName: '',
  poaPhone: '',
  poaEmail: '',
  additionalPrefs: '',
};

export const useHelthCareWishesViewModel = () => {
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

  return {
    expanded,
    setExpanded,
    livingWill,
    setLivingWill,
    organDonation,
    setOrganDonation,
    selectedOrgans,
    setSelectedOrgans,
    dnr,
    setDnr,
    poaName,
    setPoaName,
    poaPhone,
    setPoaPhone,
    poaEmail,
    setPoaEmail,
    additionalPrefs,
    setAdditionalPrefs,
    isDirty,
    toggleSection,
    toggleOrgan,
    handleSave,
    handleRevert
  };
};
