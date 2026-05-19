import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { doc, getDoc, setDoc, arrayUnion } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

export interface Song {
  id: string;
  title: string;
  artist: string;
}

export const useSelectMusicViewModel = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // State for currently selected songs (inside hero banner card)
  const [selectedSongs, setSelectedSongs] = useState<Song[]>([]);

  // State for custom music list pool loaded from DB
  const [musicList, setMusicList] = useState<Song[]>([]);

  // Load musicPool from Firestore
  useEffect(() => {
    const loadMusicPool = async () => {
      const user = auth.currentUser;
      if (!user) return;
      try {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (Array.isArray(data.musicPool)) {
            setMusicList(data.musicPool);
          }
        }
      } catch (error) {
        console.error('Error loading music pool:', error);
      }
    };
    loadMusicPool();
  }, []);

  // If there are pre-selected songs passed from parent, use them
  useEffect(() => {
    if (route.params?.currentSongs) {
      setSelectedSongs(route.params.currentSongs);
    }
  }, [route.params?.currentSongs]);

  // State for collapsible manual input block
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArtist, setNewArtist] = useState('');

  const handleSelectSong = (song: Song) => {
    if (selectedSongs.some(s => s.id === song.id)) {
      Alert.alert('Info', 'This song is already selected.');
      return;
    }
    if (selectedSongs.length >= 5) {
      Alert.alert('Limit Reached', 'You can select up to 5 songs.');
      return;
    }
    setSelectedSongs([...selectedSongs, song]);
  };

  const handleDeselectSong = (id: string) => {
    setSelectedSongs(selectedSongs.filter(s => s.id !== id));
  };

  const handleAddNewSong = async () => {
    if (!newTitle.trim()) {
      Alert.alert('Error', 'Please enter a song name.');
      return;
    }
    const createdSong: Song = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      artist: newArtist.trim() || 'Unknown Artist'
    };
    
    // Select the song
    handleSelectSong(createdSong);

    // Save to user's musicPool in Firestore
    const user = auth.currentUser;
    if (user) {
      try {
        const userRef = doc(db, 'users', user.uid);
        await setDoc(userRef, { musicPool: arrayUnion(createdSong) }, { merge: true });
        setMusicList(prev => [...prev, createdSong]);
      } catch (error) {
        console.error('Error saving song to pool:', error);
      }
    }

    setNewTitle('');
    setNewArtist('');
    setShowAddForm(false);
  };

  const handleContinue = () => {
    // Navigate back to FuneralPreferences and merge the selected songs list
    navigation.navigate({
      name: 'FuneralPreferences',
      params: {
        selectedSongs: selectedSongs
      },
      merge: true,
    });
  };

  return {
    navigation,
    selectedSongs,
    musicList,
    showAddForm,
    setShowAddForm,
    newTitle,
    setNewTitle,
    newArtist,
    setNewArtist,
    handleSelectSong,
    handleDeselectSong,
    handleAddNewSong,
    handleContinue
  };
};
