import { useState, useRef, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Audio, Video } from 'expo-av';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';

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
    const inputRef = useRef<any>(null);

    const [isReplaying, setIsReplaying] = useState(false);
    const [replayTime, setReplayTime] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    const defaultBody = `Dear ${message.recipient ? message.recipient.split(' ')[0] : 'Michael'},\n\nAs you embark on this new journey, I want you to remember a few things. College is not just about the grades you get, but the people you meet and the experiences you have.`;
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState(message.content || defaultBody);
    const [saving, setSaving] = useState(false);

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

    // Auto-focus when editing starts
    useEffect(() => {
        if (isEditing) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        }
    }, [isEditing]);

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

    const handleEditToggle = async () => {
        if (isEditing) {
            if (!message.id) {
                Alert.alert('Error', 'Cannot edit a message without a valid ID.');
                return;
            }
            setSaving(true);
            try {
                const docRef = doc(db, 'messages', message.id);
                await updateDoc(docRef, { content });
                setIsEditing(false);
                Alert.alert('Success', 'Message updated successfully.');
            } catch (error) {
                console.error('Error updating message: ', error);
                Alert.alert('Error', 'Failed to save changes to Firestore.');
            } finally {
                setSaving(false);
            }
        } else {
            setIsEditing(true);
        }
    };

    const handleDelete = () => {
        if (!message.id) {
            Alert.alert('Error', 'Cannot delete a message without a valid ID.');
            return;
        }
        Alert.alert(
            'Delete Message',
            'Are you sure you want to permanently delete this message?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const docRef = doc(db, 'messages', message.id);
                            await deleteDoc(docRef);
                            navigation.goBack();
                        } catch (error) {
                            console.error('Error deleting message: ', error);
                            Alert.alert('Error', 'Failed to delete message from Firestore.');
                        }
                    }
                }
            ]
        );
    };

    const initials = message.recipient
        ? message.recipient.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
        : 'MJ';

    return {
        message,
        navigation,
        soundRef,
        videoRef,
        inputRef,
        isReplaying,
        setIsReplaying,
        replayTime,
        setReplayTime,
        isVideoPlaying,
        setIsVideoPlaying,
        formatTime,
        togglePlayback,
        initials,
        isEditing,
        content,
        setContent,
        saving,
        handleEditToggle,
        handleDelete
    };
};
