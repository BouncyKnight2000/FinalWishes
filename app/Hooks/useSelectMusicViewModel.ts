import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export interface Song {
  id: string;
  title: string;
  artist: string;
}

export const MOCK_MUSIC_LIST: Song[] = [
  { id: 'm1', title: 'My Way', artist: 'Frank Sinatra' },
  { id: 'm2', title: 'Time to Say Goodbye', artist: 'Andrea Bocelli' },
  { id: 'm3', title: 'You Raise Me Up', artist: 'Josh Groban' },
  { id: 'm4', title: 'Amazing Grace', artist: 'Artist Name' }
];

export const useSelectMusicViewModel = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  // State for currently selected songs (inside hero banner card)
  const [selectedSongs, setSelectedSongs] = useState<Song[]>([
    { id: 'm1', title: 'My Way', artist: 'Frank Sinatra' },
    { id: 'm3', title: 'You Raise Me Up', artist: 'Josh Groban' }
  ]);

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

  const handleAddNewSong = () => {
    if (!newTitle.trim()) {
      Alert.alert('Error', 'Please enter a song name.');
      return;
    }
    const createdSong: Song = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      artist: newArtist.trim() || 'Unknown Artist'
    };
    handleSelectSong(createdSong);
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
