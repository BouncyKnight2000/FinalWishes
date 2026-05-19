import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { funeralSelectStore } from './funeralSelectStore';

export interface MusicItem {
  id: string;
  title: string;
  artist: string;
}

export interface SpeakerItem {
  id: string;
  title: string;
  artist: string;
}

type FuneralDisposition = 'cremation' | 'burial' | 'natural' | 'other';

export const DEFAULT_FUNERAL_STATE = {
  disposition: 'cremation' as FuneralDisposition,
  cemeteryName: '',
  ashesDestination: '',
  serviceType: 'traditional',
  songs: [] as MusicItem[],
  speakers: [] as SpeakerItem[],
  headstoneDetails: '',
  inscriptionDetails: '',
  specialRequestsDetails: '',
};

const asArray = <T,>(value: unknown): T[] => Array.isArray(value) ? value : [];

export const useFuneralPreferencesViewModel = () => {
  const navigation = useNavigation<any>();

  // Expanded Accordion Card states
  const [expanded, setExpanded] = useState({
    disposition: true,
    serviceType: true,
    music: true,
    readings: true,
    headstoneDesign: true,
    inscription: true,
    specialRequests: true,
  });

  const [savedState, setSavedState] = useState(DEFAULT_FUNERAL_STATE);

  // 1. Burial or Cremation States
  const [disposition, setDisposition] = useState(DEFAULT_FUNERAL_STATE.disposition);
  const [cemeteryName, setCemeteryName] = useState(DEFAULT_FUNERAL_STATE.cemeteryName);
  const [ashesDestination, setAshesDestination] = useState(DEFAULT_FUNERAL_STATE.ashesDestination);

  // 2. Service Type States
  const [serviceType, setServiceType] = useState<string>(DEFAULT_FUNERAL_STATE.serviceType);

  // 3. Music Selections States
  const [songs, setSongs] = useState<MusicItem[]>(DEFAULT_FUNERAL_STATE.songs);

  // 4. Readings and Speakers States (Selected Readings)
  const [speakers, setSpeakers] = useState<SpeakerItem[]>(DEFAULT_FUNERAL_STATE.speakers);

  // When the screen comes back into focus (after goBack from SelectMusic/SelectReading),
  // read from the module store. Each consume() call clears the value so they
  // are completely independent - songs and speakers never interfere.
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      const pendingSongs = funeralSelectStore.consumeSongs();
      if (pendingSongs !== null) {
        setSongs(pendingSongs);
      }

      const pendingReadings = funeralSelectStore.consumeReadings();
      if (pendingReadings !== null) {
        setSpeakers(pendingReadings);
      }
    });
    return unsubscribe;
  }, [navigation]);

  // 5. Headstone or Memorial Marker States
  const [headstoneDetails, setHeadstoneDetails] = useState(DEFAULT_FUNERAL_STATE.headstoneDetails);

  // 6. Headstone Inscription States
  const [inscriptionDetails, setInscriptionDetails] = useState(DEFAULT_FUNERAL_STATE.inscriptionDetails);

  // 7. Special Requests States
  const [specialRequestsDetails, setSpecialRequestsDetails] = useState(DEFAULT_FUNERAL_STATE.specialRequestsDetails);

  // Load from Firestore
  useEffect(() => {
    const loadFuneralPreferences = async () => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.funeral) {
            const f = data.funeral;
            const loadedState = {
              disposition: (f.disposition || 'cremation') as FuneralDisposition,
              cemeteryName: f.cemeteryName || '',
              ashesDestination: f.ashesDestination || '',
              serviceType: f.serviceType || 'traditional',
              songs: asArray<MusicItem>(f.songs),
              speakers: asArray<SpeakerItem>(f.speakers),
              headstoneDetails: f.headstoneDetails || '',
              inscriptionDetails: f.inscriptionDetails || '',
              specialRequestsDetails: f.specialRequestsDetails || '',
            };
            setDisposition(loadedState.disposition);
            setCemeteryName(loadedState.cemeteryName);
            setAshesDestination(loadedState.ashesDestination);
            setServiceType(loadedState.serviceType);
            setSongs(loadedState.songs);
            setSpeakers(loadedState.speakers);
            setHeadstoneDetails(loadedState.headstoneDetails);
            setInscriptionDetails(loadedState.inscriptionDetails);
            setSpecialRequestsDetails(loadedState.specialRequestsDetails);
            setSavedState(loadedState);
          }
        }
      } catch (error) {
        console.error('Error loading funeral preferences:', error);
      }
    };

    loadFuneralPreferences();
  }, []);

  // Determine if form state has been modified
  const isDirty = 
    disposition !== savedState.disposition ||
    cemeteryName !== savedState.cemeteryName ||
    ashesDestination !== savedState.ashesDestination ||
    serviceType !== savedState.serviceType ||
    JSON.stringify(songs) !== JSON.stringify(savedState.songs) ||
    JSON.stringify(speakers) !== JSON.stringify(savedState.speakers) ||
    headstoneDetails !== savedState.headstoneDetails ||
    inscriptionDetails !== savedState.inscriptionDetails ||
    specialRequestsDetails !== savedState.specialRequestsDetails;

  const toggleSection = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleDeleteSong = (id: string) => {
    setSongs(songs.filter(song => song.id !== id));
  };

  const handleDeleteSpeaker = (id: string) => {
    setSpeakers(speakers.filter(sp => sp.id !== id));
  };

  const handleSaveAll = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert('Error', 'No authenticated user found.');
      return;
    }

    let existingFuneral: Record<string, any> = {};

    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const docSnap = await getDoc(userRef);
      const currentData = docSnap.exists() ? docSnap.data() : {};
      existingFuneral = currentData.funeral && typeof currentData.funeral === 'object'
        ? currentData.funeral
        : {};
    } catch (error) {
      console.error('Error loading existing funeral preferences before save:', error);
    }

    const effectiveSongs = songs.length > 0
      ? songs
      : asArray<MusicItem>(existingFuneral.songs);
    const effectiveSpeakers = speakers.length > 0
      ? speakers
      : asArray<SpeakerItem>(existingFuneral.speakers);

    // Validation
    const missingFields: string[] = [];
    if (!disposition) missingFields.push('Disposition preference');
    if (disposition === 'cremation' && !cemeteryName.trim()) missingFields.push('Cemetery Name');
    if (disposition === 'burial' && !ashesDestination.trim()) missingFields.push('Ashes Destination');
    if (!serviceType) missingFields.push('Service Type');
    if (!headstoneDetails.trim()) missingFields.push('Headstone/Marker Details');
    if (!inscriptionDetails.trim()) missingFields.push('Headstone Inscription');
    if (!specialRequestsDetails.trim()) missingFields.push('Special Requests');
    if (effectiveSongs.length === 0) missingFields.push('Songs (Please select at least one song)');
    if (effectiveSpeakers.length === 0) missingFields.push('Readings/Speakers (Please select at least one reading or speaker)');

    if (missingFields.length > 0) {
      Alert.alert('Missing Information', `Please fill out the following fields:\n- ${missingFields.join('\n- ')}`);
      return;
    }

    try {
      const userRef = doc(db, 'users', currentUser.uid);
      const funeralData = {
        ...existingFuneral,
        disposition,
        cemeteryName: cemeteryName.trim(),
        ashesDestination: ashesDestination.trim(),
        serviceType,
        songs: effectiveSongs,
        speakers: effectiveSpeakers,
        headstoneDetails: headstoneDetails.trim(),
        inscriptionDetails: inscriptionDetails.trim(),
        specialRequestsDetails: specialRequestsDetails.trim(),
      };

      await setDoc(userRef, { funeral: funeralData }, { merge: true });
      setSavedState(funeralData);
      setSongs(effectiveSongs);
      setSpeakers(effectiveSpeakers);
      Alert.alert('Success', 'Your funeral preferences have been saved successfully.');
    } catch (error) {
      console.error('Error saving funeral preferences:', error);
      Alert.alert('Error', 'Failed to save funeral preferences. Please try again.');
    }
  };

  const handleDiscardDisposition = () => {
    setDisposition('cremation');
    setCemeteryName('');
    setAshesDestination('');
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
            setDisposition(savedState.disposition);
            setCemeteryName(savedState.cemeteryName);
            setAshesDestination(savedState.ashesDestination);
            setServiceType(savedState.serviceType);
            setSongs(savedState.songs);
            setSpeakers(savedState.speakers);
            setHeadstoneDetails(savedState.headstoneDetails);
            setInscriptionDetails(savedState.inscriptionDetails);
            setSpecialRequestsDetails(savedState.specialRequestsDetails);
          }
        }
      ]
    );
  };

  return {
    navigation,
    expanded,
    setExpanded,
    disposition,
    setDisposition,
    cemeteryName,
    setCemeteryName,
    ashesDestination,
    setAshesDestination,
    serviceType,
    setServiceType,
    songs,
    setSongs,
    speakers,
    setSpeakers,
    headstoneDetails,
    setHeadstoneDetails,
    inscriptionDetails,
    setInscriptionDetails,
    specialRequestsDetails,
    setSpecialRequestsDetails,
    isDirty,
    toggleSection,
    handleDeleteSong,
    handleDeleteSpeaker,
    handleSaveAll,
    handleDiscardDisposition,
    handleRevert
  };
};
