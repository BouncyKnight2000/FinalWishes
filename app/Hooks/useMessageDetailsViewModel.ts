import { useState, useRef, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Audio, Video } from 'expo-av';
import { auth } from '../firebaseConfig';

export const useMessageDetailsViewModel = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const { message } = route.params ?? {
        message: {
            title: 'Words of Wisdom for College',
            recipient: 'Michael Jenkins',
            type: 'written',
        }
    };

    const soundRef = useRef<Audio.Sound | null>(null);
    const videoRef = useRef<Video | null>(null);
    const [isReplaying, setIsReplaying] = useState(false);
    const [replayTime, setReplayTime] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    // Clean up playback resources on unmount
    useEffect(() => {
        return () => {
            if (soundRef.current) {
                soundRef.current.unloadAsync().catch(() => {});
            }
        };
    }, []);

    // Access check
    useEffect(() => {
        const currentUser = auth.currentUser;
        if (currentUser && message && message.ownerId && message.ownerId !== currentUser.uid) {
            Alert.alert('Access Denied', 'You do not have permission to view this message.');
            navigation.goBack();
        }
    }, [message, navigation]);

    const formatTime = (secs: number) => {
        const minutes = Math.floor(secs / 60);
        const seconds = Math.floor(secs % 60);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const togglePlayback = async () => {
        if (!message.mediaUri) {
            Alert.alert('No Media', 'No audio recording found for this message.');
            return;
        }

        try {
            if (isReplaying) {
                if (soundRef.current) {
                    await soundRef.current.pauseAsync();
                }
                setIsReplaying(false);
            } else {
                if (soundRef.current) {
                    await soundRef.current.playAsync();
                    setIsReplaying(true);
                } else {
                    await Audio.setAudioModeAsync({
                        allowsRecordingIOS: false,
                        playsInSilentModeIOS: true,
                    });

                    const { sound } = await Audio.Sound.createAsync(
                        { uri: message.mediaUri },
                        { shouldPlay: true }
                    );
                    soundRef.current = sound;
                    setIsReplaying(true);

                    sound.setOnPlaybackStatusUpdate((status) => {
                        if (status.isLoaded) {
                            if (status.didJustFinish) {
                                setIsReplaying(false);
                                setReplayTime(0);
                                sound.unloadAsync();
                                soundRef.current = null;
                            } else {
                                setReplayTime(Math.floor(status.positionMillis / 1000));
                            }
                        }
                    });
                }
            }
        } catch (e) {
            console.error('Error playing sound:', e);
            Alert.alert('Error', 'Failed to play recorded voice message.');
        }
    };

    const initials = message.recipient
        ? message.recipient.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
        : 'MJ';

    return {
        message,
        navigation,
        soundRef,
        videoRef,
        isReplaying,
        setIsReplaying,
        replayTime,
        setReplayTime,
        isVideoPlaying,
        setIsVideoPlaying,
        formatTime,
        togglePlayback,
        initials
    };
};
