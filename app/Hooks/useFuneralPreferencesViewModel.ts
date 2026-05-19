import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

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

export const DEFAULT_FUNERAL_STATE = {
  disposition: 'cremation' as 'cremation' | 'burial' | 'natural' | 'other',
  cemeteryName: '',
  ashesDestination: '',
  serviceType: 'traditional',
  songs: [
    { id: 'm1', title: 'My Way', artist: 'Frank Sinatra' },
    { id: 'm3', title: 'You Raise Me Up', artist: 'Josh Groban' }
  ],
  speakers: [
    { id: 'r1', title: 'Do Not Stand at My Grave...', artist: 'Mary Elizabeth Frye' },
    { id: 'r2', title: 'Remember Me', artist: 'Mary Elizabeth Frye' }
  ],
  headstoneDetails: '',
  inscriptionDetails: '',
  specialRequestsDetails: '',
};

export const useFuneralPreferencesViewModel = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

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

  // 1. Burial or Cremation States
  const [disposition, setDisposition] = useState(DEFAULT_FUNERAL_STATE.disposition);
  const [cemeteryName, setCemeteryName] = useState(DEFAULT_FUNERAL_STATE.cemeteryName);
  const [ashesDestination, setAshesDestination] = useState(DEFAULT_FUNERAL_STATE.ashesDestination);

  // 2. Service Type States
  const [serviceType, setServiceType] = useState<string>(DEFAULT_FUNERAL_STATE.serviceType);

  // 3. Music Selections States
  const [songs, setSongs] = useState<MusicItem[]>(DEFAULT_FUNERAL_STATE.songs);

  // Listen to incoming selected songs array from SelectMusic screen
  useEffect(() => {
    if (route.params?.selectedSongs) {
      setSongs(route.params.selectedSongs);
    }
  }, [route.params?.selectedSongs]);

  // 4. Readings and Speakers States (Selected Readings)
  const [speakers, setSpeakers] = useState<SpeakerItem[]>(DEFAULT_FUNERAL_STATE.speakers);

  // Listen to incoming selected readings array from SelectReading screen
  useEffect(() => {
    if (route.params?.selectedReadings) {
      setSpeakers(route.params.selectedReadings);
    }
  }, [route.params?.selectedReadings]);

  // 5. Headstone or Memorial Marker States
  const [headstoneDetails, setHeadstoneDetails] = useState(DEFAULT_FUNERAL_STATE.headstoneDetails);

  // 6. Headstone Inscription States
  const [inscriptionDetails, setInscriptionDetails] = useState(DEFAULT_FUNERAL_STATE.inscriptionDetails);

  // 7. Special Requests States
  const [specialRequestsDetails, setSpecialRequestsDetails] = useState(DEFAULT_FUNERAL_STATE.specialRequestsDetails);

  // Determine if form state has been modified
  const isDirty = 
    disposition !== DEFAULT_FUNERAL_STATE.disposition ||
    cemeteryName !== DEFAULT_FUNERAL_STATE.cemeteryName ||
    ashesDestination !== DEFAULT_FUNERAL_STATE.ashesDestination ||
    serviceType !== DEFAULT_FUNERAL_STATE.serviceType ||
    JSON.stringify(songs) !== JSON.stringify(DEFAULT_FUNERAL_STATE.songs) ||
    JSON.stringify(speakers) !== JSON.stringify(DEFAULT_FUNERAL_STATE.speakers) ||
    headstoneDetails !== DEFAULT_FUNERAL_STATE.headstoneDetails ||
    inscriptionDetails !== DEFAULT_FUNERAL_STATE.inscriptionDetails ||
    specialRequestsDetails !== DEFAULT_FUNERAL_STATE.specialRequestsDetails;

  const toggleSection = (section: keyof typeof expanded) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleDeleteSong = (id: string) => {
    setSongs(songs.filter(song => song.id !== id));
  };

  const handleDeleteSpeaker = (id: string) => {
    setSpeakers(speakers.filter(sp => sp.id !== id));
  };

  const handleSaveAll = () => {
    Alert.alert('Success', 'Your funeral preferences have been saved successfully.');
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
            setDisposition(DEFAULT_FUNERAL_STATE.disposition);
            setCemeteryName(DEFAULT_FUNERAL_STATE.cemeteryName);
            setAshesDestination(DEFAULT_FUNERAL_STATE.ashesDestination);
            setServiceType(DEFAULT_FUNERAL_STATE.serviceType);
            setSongs(DEFAULT_FUNERAL_STATE.songs);
            setSpeakers(DEFAULT_FUNERAL_STATE.speakers);
            setHeadstoneDetails(DEFAULT_FUNERAL_STATE.headstoneDetails);
            setInscriptionDetails(DEFAULT_FUNERAL_STATE.inscriptionDetails);
            setSpecialRequestsDetails(DEFAULT_FUNERAL_STATE.specialRequestsDetails);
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
