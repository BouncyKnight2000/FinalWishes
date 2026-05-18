import { useNavigation, useRoute } from '@react-navigation/native';
import { Audio } from 'expo-av';
import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { AppStackParamList } from '../AppNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Shared memory bridge for passing recorded state reliably between screens
let globalRecordedData: {
    hasRecordedAudio: boolean;
    recordedDuration: number;
    recordedURI: string | null;
} | null = null;

export const setGlobalRecordedData = (data: typeof globalRecordedData) => {
    globalRecordedData = data;
};

export const getGlobalRecordedData = () => {
    return globalRecordedData;
};

export const useAudioMessageViewModel = () => {
    const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
    const route = useRoute<any>();

    // Form States
    const [recipient, setRecipient] = useState('');
    const [messageTitle, setMessageTitle] = useState('');
    const [selectedOccasion, setSelectedOccasion] = useState('anytime');
    const [isSaving, setIsSaving] = useState(false);

    // Recording State passed back from the RecordScreen
    const [hasRecordedAudio, setHasRecordedAudio] = useState(false);
    const [recordedDuration, setRecordedDuration] = useState(0);
    const [recordedURI, setRecordedURI] = useState<string | null>(null);

    // Replay Player States
    const [isReplaying, setIsReplaying] = useState(false);
    const [replayTime, setReplayTime] = useState(0);
    const soundRef = useRef<Audio.Sound | null>(null);

    // Reset states on fresh mount
    useEffect(() => {
        setGlobalRecordedData(null);
        setRecipient('');
        setMessageTitle('');
        setSelectedOccasion('anytime');
        setHasRecordedAudio(false);
        setRecordedDuration(0);
        setRecordedURI(null);
        setIsReplaying(false);
        setReplayTime(0);
    }, []);

    // Sync parameters from the shared memory bridge when returning
    useEffect(() => {
        const syncParams = () => {
            const sharedData = getGlobalRecordedData();
            if (sharedData?.hasRecordedAudio) {
                setHasRecordedAudio(true);
                setRecordedDuration(sharedData.recordedDuration);
                setRecordedURI(sharedData.recordedURI);
            } else {
                setHasRecordedAudio(false);
                setRecordedDuration(0);
                setRecordedURI(null);
            }
        };

        // Sync immediately if params are already present
        syncParams();

        // Register focus listener to sync when navigating back
        const unsubscribeFocus = navigation.addListener('focus', syncParams);

        // Register beforeRemove listener to clear parameters when backing away from screen
        const unsubscribeRemove = navigation.addListener('beforeRemove', () => {
            setGlobalRecordedData(null);
        });

        return () => {
            unsubscribeFocus();
            unsubscribeRemove();
        };
    }, [navigation]);

    // Handle real-time hardware audio playback toggle
    const toggleReplay = async () => {
        if (!recordedURI) {
            Alert.alert('No Recording', 'No recorded audio file found.');
            return;
        }

        try {
            if (isReplaying) {
                // Pause playback
                if (soundRef.current) {
                    await soundRef.current.pauseAsync();
                }
                setIsReplaying(false);
            } else {
                // Play / Resume
                if (soundRef.current) {
                    await soundRef.current.playAsync();
                    setIsReplaying(true);
                } else {
                    // Set Audio mode for playback
                    await Audio.setAudioModeAsync({
                        allowsRecordingIOS: false,
                        playsInSilentModeIOS: true,
                    });

                    const { sound } = await Audio.Sound.createAsync(
                        { uri: recordedURI },
                        { shouldPlay: true }
                    );
                    soundRef.current = sound;
                    setIsReplaying(true);

                    // Track playback completion and current elapsed time dynamically
                    sound.setOnPlaybackStatusUpdate((status) => {
                        if (status.isLoaded) {
                            if (status.didJustFinish) {
                                setIsReplaying(false);
                                setReplayTime(0);
                                sound.unloadAsync();
                                soundRef.current = null;
                            } else {
                                // Update current timer based on position millis
                                setReplayTime(Math.floor(status.positionMillis / 1000));
                            }
                        }
                    });
                }
            }
        } catch (err) {
            console.error('Failed to play sound', err);
            Alert.alert('Playback Error', 'Failed to play recorded voice memo.');
        }
    };

    const deleteRecordedAudio = () => {
        Alert.alert(
            'Delete Voice Memo',
            'Are you sure you want to delete this recorded voice message?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        // Unload playing audio before deletion
                        if (soundRef.current) {
                            try {
                                await soundRef.current.stopAsync();
                                await soundRef.current.unloadAsync();
                            } catch (e) {}
                            soundRef.current = null;
                        }
                        setGlobalRecordedData(null); // Clear bridge memory
                        setHasRecordedAudio(false);
                        setRecordedDuration(0);
                        setRecordedURI(null);
                        setReplayTime(0);
                        setIsReplaying(false);
                    }
                }
            ]
        );
    };

    const handleSave = async (mode: string = 'audio') => {
        if (!recipient || !messageTitle) {
            Alert.alert('Error', 'Please fill in recipient and message title.');
            return;
        }
        setIsSaving(true);
        try {
            const currentUser = auth.currentUser;
            await addDoc(collection(db, 'messages'), {
                title: messageTitle,
                recipient,
                type: mode, // 'audio' or 'video'
                badgeText: mode === 'audio' ? 'Audio Recording' : 'Video Recording',
                duration: formatTime(recordedDuration),
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                createdAt: new Date(),
                occasion: selectedOccasion,
                mediaUri: recordedURI, // Normally you'd upload this to Firebase Storage first!
                ownerId: currentUser ? currentUser.uid : null
            });
            setIsSaving(false);
            Alert.alert('Success', 'Your message has been saved successfully!');
            navigation.goBack();
        } catch (error) {
            console.error("Error saving message: ", error);
            setIsSaving(false);
            Alert.alert('Error', 'Failed to save the message.');
        }
    };

    const handleSchedule = (mode: string = 'audio') => {
        if (!recipient || !messageTitle) {
            Alert.alert('Error', 'Please fill in recipient and message title before scheduling.');
            return;
        }
        navigation.navigate('Calendar', {
            pendingMessage: {
                title: messageTitle,
                recipient,
                type: mode,
                badgeText: mode === 'audio' ? 'Audio Recording' : 'Video Recording',
                duration: formatTime(recordedDuration),
                occasion: selectedOccasion,
                mediaUri: recordedURI,
                createdAt: new Date().toISOString()
            }
        });
    };

    const handleDelete = () => {
        Alert.alert(
            'Discard Audio Message',
            'Are you sure you want to discard this entire audio message?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Discard',
                    style: 'destructive',
                    onPress: async () => {
                        // Unload playing audio
                        if (soundRef.current) {
                            try {
                                await soundRef.current.stopAsync();
                                await soundRef.current.unloadAsync();
                            } catch (e) {}
                            soundRef.current = null;
                        }
                        setGlobalRecordedData(null); // Clear bridge memory
                        setRecipient('');
                        setMessageTitle('');
                        setSelectedOccasion('anytime');
                        setHasRecordedAudio(false);
                        setRecordedDuration(0);
                        setRecordedURI(null);
                        setReplayTime(0);
                        setIsReplaying(false);
                    }
                }
            ]
        );
    };

    const formatTime = (secs: number) => {
        const minutes = Math.floor(secs / 60);
        const seconds = Math.floor(secs % 60);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    // Clean up playback resources on unmount
    useEffect(() => {
        return () => {
            if (soundRef.current) {
                soundRef.current.unloadAsync().catch(() => {});
            }
        };
    }, []);

    return {
        recipient,
        setRecipient,
        messageTitle,
        setMessageTitle,
        selectedOccasion,
        setSelectedOccasion,
        isSaving,
        hasRecordedAudio,
        recordedDuration,
        recordedURI,
        isReplaying,
        setIsReplaying,
        replayTime,
        setReplayTime,
        toggleReplay,
        deleteRecordedAudio,
        handleSave,
        handleSchedule,
        handleDelete,
        formatTime,
    };
};
export default useAudioMessageViewModel;
