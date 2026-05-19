import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export interface Reading {
  id: string;
  title: string;
  artist: string;
}

export const MOCK_READINGS_LIST: Reading[] = [
  { id: 'r1', title: 'Do Not Stand at My Grave and Weep', artist: 'Mary Elizabeth Frye' },
  { id: 'r2', title: 'Remember Me', artist: 'Christina Rossetti' },
  { id: 'r3', title: 'Time to Say Goodbye', artist: 'Andrea Bocelli' },
  { id: 'r4', title: 'Amazing Grace', artist: 'Artist Name' }
];

export const useSelectReadingViewModel = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // State for currently selected readings (inside hero banner card)
  const [selectedReadings, setSelectedReadings] = useState<Reading[]>([
    { id: 'r1', title: 'Do Not Stand at My Grave...', artist: 'Mary Elizabeth Frye' },
    { id: 'r2', title: 'Remember Me', artist: 'Mary Elizabeth Frye' }
  ]);

  // If there are pre-selected readings passed from parent, use them
  useEffect(() => {
    if (route.params?.currentReadings) {
      setSelectedReadings(route.params.currentReadings);
    }
  }, [route.params?.currentReadings]);

  // State for collapsible manual input block
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArtist, setNewArtist] = useState('');

  const handleSelectReading = (reading: Reading) => {
    if (selectedReadings.some(r => r.id === reading.id)) {
      Alert.alert('Info', 'This reading is already selected.');
      return;
    }
    if (selectedReadings.length >= 5) {
      Alert.alert('Limit Reached', 'You can select up to 5 readings.');
      return;
    }
    setSelectedReadings([...selectedReadings, reading]);
  };

  const handleDeselectReading = (id: string) => {
    setSelectedReadings(selectedReadings.filter(r => r.id !== id));
  };

  const handleAddNewReading = () => {
    if (!newTitle.trim()) {
      Alert.alert('Error', 'Please enter a name.');
      return;
    }
    const createdReading: Reading = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      artist: newArtist.trim() || 'Unknown Author'
    };
    handleSelectReading(createdReading);
    setNewTitle('');
    setNewArtist('');
    setShowAddForm(false);
  };

  const handleContinue = () => {
    // Navigate back to FuneralPreferences and merge the selected readings list
    navigation.navigate({
      name: 'FuneralPreferences',
      params: {
        selectedReadings: selectedReadings
      },
      merge: true,
    });
  };

  return {
    navigation,
    selectedReadings,
    showAddForm,
    setShowAddForm,
    newTitle,
    setNewTitle,
    newArtist,
    setNewArtist,
    handleSelectReading,
    handleDeselectReading,
    handleAddNewReading,
    handleContinue
  };
};
