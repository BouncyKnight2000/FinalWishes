import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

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

  const [savedState, setSavedState] = useState(DEFAULT_WISHES_STATE);

  // State values for all input fields
  const [livingWill, setLivingWill] = useState(DEFAULT_WISHES_STATE.livingWill);
  const [organDonation, setOrganDonation] = useState<string>(DEFAULT_WISHES_STATE.organDonation);
  const [selectedOrgans, setSelectedOrgans] = useState<string[]>(DEFAULT_WISHES_STATE.selectedOrgans);
  const [dnr, setDnr] = useState<string>(DEFAULT_WISHES_STATE.dnr);
  const [poaName, setPoaName] = useState(DEFAULT_WISHES_STATE.poaName);
  const [poaPhone, setPoaPhone] = useState(DEFAULT_WISHES_STATE.poaPhone);
  const [poaEmail, setPoaEmail] = useState(DEFAULT_WISHES_STATE.poaEmail);
  const [additionalPrefs, setAdditionalPrefs] = useState(DEFAULT_WISHES_STATE.additionalPrefs);

  // Load from Firestore
  useEffect(() => {
    const loadHealthcareWishes = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.healthcare) {
            const hc = data.healthcare;
            const loadedState = {
              livingWill: hc.livingWill || '',
              organDonation: hc.organDonation || 'yes',
              selectedOrgans: hc.selectedOrgans || [],
              dnr: hc.dnr || 'yes',
              poaName: hc.poaName || '',
              poaPhone: hc.poaPhone || '',
              poaEmail: hc.poaEmail || '',
              additionalPrefs: hc.additionalPrefs || '',
            };
            setLivingWill(loadedState.livingWill);
            setOrganDonation(loadedState.organDonation);
            setSelectedOrgans(loadedState.selectedOrgans);
            setDnr(loadedState.dnr);
            setPoaName(loadedState.poaName);
            setPoaPhone(loadedState.poaPhone);
            setPoaEmail(loadedState.poaEmail);
            setAdditionalPrefs(loadedState.additionalPrefs);
            setSavedState(loadedState);
          }
        }
      } catch (error) {
        console.error('Error loading healthcare wishes:', error);
      }
    };

    loadHealthcareWishes();
  }, []);

  // Determine if form state has been modified
  const isDirty = 
    livingWill !== savedState.livingWill ||
    organDonation !== savedState.organDonation ||
    JSON.stringify(selectedOrgans) !== JSON.stringify(savedState.selectedOrgans) ||
    dnr !== savedState.dnr ||
    poaName !== savedState.poaName ||
    poaPhone !== savedState.poaPhone ||
    poaEmail !== savedState.poaEmail ||
    additionalPrefs !== savedState.additionalPrefs;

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

  const handleSave = async () => {
    // Validation
    const missingFields: string[] = [];
    if (!livingWill.trim()) missingFields.push('Living Will');
    if (!organDonation) missingFields.push('Organ Donation Preference');
    if (organDonation === 'yes' && selectedOrgans.length === 0) missingFields.push('Selected Organs');
    if (!dnr) missingFields.push('DNR Preference');
    if (!poaName.trim()) missingFields.push('Power of Attorney Name');
    if (!poaPhone.trim()) missingFields.push('Power of Attorney Phone');
    if (!poaEmail.trim()) missingFields.push('Power of Attorney Email');
    if (!additionalPrefs.trim()) missingFields.push('Additional Preferences');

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
      const healthcareData = {
        livingWill: livingWill.trim(),
        organDonation,
        selectedOrgans,
        dnr,
        poaName: poaName.trim(),
        poaPhone: poaPhone.trim(),
        poaEmail: poaEmail.trim(),
        additionalPrefs: additionalPrefs.trim(),
      };

      await setDoc(userRef, { healthcare: healthcareData }, { merge: true });
      setSavedState(healthcareData);
      Alert.alert('Success', 'Healthcare Preferences saved successfully.');
    } catch (error) {
      console.error('Error saving healthcare preferences:', error);
      Alert.alert('Error', 'Failed to save healthcare preferences. Please try again.');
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
            setLivingWill(savedState.livingWill);
            setOrganDonation(savedState.organDonation);
            setSelectedOrgans(savedState.selectedOrgans);
            setDnr(savedState.dnr);
            setPoaName(savedState.poaName);
            setPoaPhone(savedState.poaPhone);
            setPoaEmail(savedState.poaEmail);
            setAdditionalPrefs(savedState.additionalPrefs);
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
