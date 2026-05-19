import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { doc, getDoc, setDoc, arrayUnion } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

export interface Reading {
  id: string;
  title: string;
  artist: string;
}

export const useSelectReadingViewModel = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // State for currently selected readings (inside hero banner card)
  const [selectedReadings, setSelectedReadings] = useState<Reading[]>([]);

  // State for custom reading list pool loaded from DB
  const [readingList, setReadingList] = useState<Reading[]>([]);

  // Load readingPool from Firestore
  useEffect(() => {
    const loadReadingPool = async () => {
      const user = auth.currentUser;
      if (!user) return;
      try {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (Array.isArray(data.readingPool)) {
            setReadingList(data.readingPool);
          }
        }
      } catch (error) {
        console.error('Error loading reading pool:', error);
      }
    };
    loadReadingPool();
  }, []);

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

  const handleAddNewReading = async () => {
    if (!newTitle.trim()) {
      Alert.alert('Error', 'Please enter a name.');
      return;
    }
    const createdReading: Reading = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      artist: newArtist.trim() || 'Unknown Author'
    };
    
    // Select the reading
    handleSelectReading(createdReading);

    // Save to user's readingPool in Firestore
    const user = auth.currentUser;
    if (user) {
      try {
        const userRef = doc(db, 'users', user.uid);
        await setDoc(userRef, { readingPool: arrayUnion(createdReading) }, { merge: true });
        setReadingList(prev => [...prev, createdReading]);
      } catch (error) {
        console.error('Error saving reading to pool:', error);
      }
    }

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
    readingList,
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
