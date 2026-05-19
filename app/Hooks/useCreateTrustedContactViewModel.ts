import { useState } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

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
    isDirty,
    handleRevert,
    handleSave,
    toggleModule
  };
};
