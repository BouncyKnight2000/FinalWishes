import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

export const useCreateTrustedContactViewModel = () => {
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

  // Dropdown state
  const [isRelationDropdownOpen, setIsRelationDropdownOpen] = useState(false);

  const relations = [
    'Spouse',
    'Partner',
    'Son',
    'Daughter',
    'Father',
    'Mother',
    'Brother',
    'Sister',
    'Grandchild',
    'Friend',
    'Executor',
    'Attorney',
    'Other'
  ];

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

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a contact name.');
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert('Error', 'No authenticated user found.');
      return;
    }

    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const docSnap = await getDoc(userRef);

      let contacts: any[] = [];
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (Array.isArray(data.trustedContacts)) {
          contacts = [...data.trustedContacts];
        }
      }

      const newContact = {
        id: Date.now().toString(),
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        relation: relation.trim(),
        selectedModules,
        isLegacy,
        notes: notes.trim(),
      };

      contacts.push(newContact);

      await setDoc(userRef, { trustedContacts: contacts }, { merge: true });

      Alert.alert('Success', 'Trusted contact created successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.error('Error saving trusted contact:', error);
      Alert.alert('Error', 'Failed to save trusted contact. Please try again.');
    }
  };

  const toggleModule = (mod: string) => {
    if (selectedModules.includes(mod)) {
      setSelectedModules(selectedModules.filter(m => m !== mod));
    } else {
      setSelectedModules([...selectedModules, mod]);
    }
  };

  return {
    navigation,
    name,
    setName,
    phone,
    setPhone,
    email,
    setEmail,
    relation,
    setRelation,
    selectedModules,
    setSelectedModules,
    isLegacy,
    setIsLegacy,
    notes,
    setNotes,
    infoExpanded,
    setInfoExpanded,
    accessExpanded,
    setAccessExpanded,
    notesExpanded,
    setNotesExpanded,
    isRelationDropdownOpen,
    setIsRelationDropdownOpen,
    relations,
    isDirty,
    handleRevert,
    handleSave,
    toggleModule
  };
};
