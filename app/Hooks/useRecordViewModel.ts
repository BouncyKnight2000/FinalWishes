import { useNavigation, useRoute } from '@react-navigation/native';
import { Audio } from 'expo-av';
import { Camera } from 'expo-camera';
import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { setGlobalRecordedData } from './useAudioMessageViewModel';

export const useRecordViewModel = () => {
    const navigation = useNavigation();
    const route = useRoute<any>();
    const mode = route.params?.mode ?? 'audio'; // 'audio' or 'video'

    const [isRecording, setIsRecording] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [soundDetected, setSoundDetected] = useState(false);
    const [wavePhase, setWavePhase] = useState(0);

    // Video Recording flow specific states
    const [isCompleted, setIsCompleted] = useState(false);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const [recordedVideoDuration, setRecordedVideoDuration] = useState(0);
    const [recordedVideoURI, setRecordedVideoURI] = useState<string | null>(null);
    const [cameraPermissionGranted, setCameraPermissionGranted] = useState(false);

    const intervalRef = useRef<any>(null);
    const animationRef = useRef<number | null>(null);
    const recordingRef = useRef<Audio.Recording | null>(null);
    
    // Create a ref for the CameraView component so we can invoke recordAsync()
    const cameraRef = useRef<any>(null);

    // Proactively request camera and microphone permissions on mount for video mode
    useEffect(() => {
        if (mode === 'video') {
            (async () => {
                const { status } = await Camera.requestCameraPermissionsAsync();
                const micStatus = await Camera.requestMicrophonePermissionsAsync();
                setCameraPermissionGranted(status === 'granted' && micStatus.status === 'granted');
            })();
        }
    }, [mode]);

    // Dynamic wave phase for rendering animated waves - runs only when speaking and recording (audio mode)
    useEffect(() => {
        let active = true;
        if (isRecording && !isPaused && soundDetected && mode === 'audio') {
            const step = () => {
                if (!active) return;
                setWavePhase((prev) => (prev + 0.15) % (Math.PI * 2));
                animationRef.current = requestAnimationFrame(step);
            };
            animationRef.current = requestAnimationFrame(step);
        } else {
            setWavePhase(0);
        }
        return () => {
            active = false;
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [isRecording, isPaused, soundDetected, mode]);

    // Timer Interval
    useEffect(() => {
        if (isRecording && !isPaused) {
            intervalRef.current = setInterval(() => {
                setSeconds((prev) => prev + 1);
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRecording, isPaused]);

    const startRecording = async () => {
        try {
            // Check mic permissions
            const permission = await Audio.requestPermissionsAsync();
            if (!permission.granted) {
                Alert.alert('Permission Denied', 'Microphone permissions are required to record messages.');
                return;
            }

            if (mode === 'video') {
                const { status } = await Camera.requestCameraPermissionsAsync();
                const micStatus = await Camera.requestMicrophonePermissionsAsync();
                if (status !== 'granted' || micStatus.status !== 'granted') {
                    Alert.alert('Permission Denied', 'Camera and microphone permissions are required to record video messages.');
                    return;
                }
                setCameraPermissionGranted(true);

                // Reset video specific states
                setIsCompleted(false);
                setIsVideoPlaying(false);
                setRecordedVideoDuration(0);
                setRecordedVideoURI(null);

                setIsRecording(true);
                setIsPaused(false);
                setSeconds(0);

                // Proactively trigger the real video recording from expo-camera
                if (cameraRef.current) {
                    setTimeout(async () => {
                        try {
                            const result = await cameraRef.current.recordAsync({
                                maxDuration: 60,
                            });
                            if (result && result.uri) {
                                setRecordedVideoURI(result.uri);
                            }
                        } catch (err) {
                            console.error("Failed recording video", err);
                        }
                    }, 500); // short delay to ensure camera is fully mounted and ready
                }
                return;
            }

            // Reset video specific states for audio recording fallback
            setIsCompleted(false);
            setIsVideoPlaying(false);
            setRecordedVideoDuration(0);
            setRecordedVideoURI(null);

            // Configure audio recording mode
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            // Clean any existing recording object
            if (recordingRef.current) {
                try {
                    await recordingRef.current.stopAndUnloadAsync();
                } catch (e) {}
                recordingRef.current = null;
            }

            const recordingOptions = {
                android: {
                    extension: '.m4a',
                    outputFormat: Audio.AndroidOutputFormat.MPEG_4,
                    audioEncoder: Audio.AndroidAudioEncoder.AAC,
                    sampleRate: 44100,
                    numberOfChannels: 2,
                    bitRate: 128000,
                },
                ios: {
                    extension: '.m4a',
                    outputFormat: Audio.IOSOutputFormat.MPEG4AAC,
                    audioQuality: Audio.IOSAudioQuality.HIGH,
                    sampleRate: 44100,
                    numberOfChannels: 2,
                    bitRate: 128000,
                    linearPCMBitDepth: 16,
                    linearPCMIsBigEndian: false,
                    linearPCMIsFloat: false,
                },
                web: {
                    mimeType: 'audio/webm',
                    bitsPerSecond: 128000,
                },
            };

            const recording = new Audio.Recording();
            await recording.prepareToRecordAsync({
                ...recordingOptions,
                isMeteringEnabled: true,
            } as any);

            recording.setProgressUpdateInterval(150);
            recording.setOnRecordingStatusUpdate((status) => {
                if (status.isRecording) {
                    if (status.metering !== undefined) {
                        const isSpeaking = status.metering > -45;
                        setSoundDetected(isSpeaking);
                    }
                }
            });

            await recording.startAsync();
            recordingRef.current = recording;
            setIsRecording(true);
            setIsPaused(false);
            setSeconds(0);

        } catch (err) {
            console.error('Failed to start recording', err);
            Alert.alert('Error', 'Failed to initialize recording hardware.');
        }
    };

    const togglePause = async () => {
        if (!recordingRef.current) return;

        try {
            if (isPaused) {
                await recordingRef.current.startAsync();
                setIsPaused(false);
            } else {
                await recordingRef.current.pauseAsync();
                setIsPaused(true);
                setSoundDetected(false);
            }
        } catch (err) {
            console.error('Failed to toggle pause', err);
        }
    };

    // Custom Stop for Video mode
    const stopRecordingVideo = async () => {
        const durationToSave = seconds;
        setRecordedVideoDuration(durationToSave);

        if (cameraRef.current) {
            try {
                await cameraRef.current.stopRecording();
            } catch (e) {
                console.error("Error stopping video record", e);
            }
        }

        setIsRecording(false);
        setIsPaused(false);
        setSeconds(0);
        setIsCompleted(true);
    };

    const stopAndCleanupRecording = async () => {
        let uri = null;
        if (recordingRef.current) {
            try {
                uri = recordingRef.current.getURI();
                await recordingRef.current.stopAndUnloadAsync();
            } catch (e) {}
            recordingRef.current = null;
        }
        setIsRecording(false);
        setIsPaused(false);
        setSeconds(0);
        setSoundDetected(false);
        return uri;
    };

    const deleteRecording = () => {
        Alert.alert(
            'Delete Recording',
            'Are you sure you want to delete this recording? You will lose any captured media.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await stopAndCleanupRecording();
                        setIsCompleted(false);
                        setIsVideoPlaying(false);
                        setRecordedVideoDuration(0);
                        setRecordedVideoURI(null);
                    }
                }
            ]
        );
    };

    const saveRecording = async () => {
        const durationToSave = mode === 'video' ? recordedVideoDuration : seconds;
        Alert.alert(
            'Save Recording',
            mode === 'video' ? 'Successfully saved your video memo!' : 'Successfully saved your audio memo!',
            [
                {
                    text: 'OK',
                    onPress: async () => {
                        let finalURI = recordedVideoURI;
                        if (mode === 'audio') {
                            finalURI = await stopAndCleanupRecording();
                        }
                        setGlobalRecordedData({
                            hasRecordedAudio: true,
                            recordedDuration: durationToSave,
                            recordedURI: finalURI,
                        });
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    const toggleVideoPlay = () => {
        setIsVideoPlaying(!isVideoPlaying);
    };

    const formatTime = (totalSeconds: number) => {
        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return {
        mode,
        isRecording,
        isPaused,
        seconds,
        soundDetected,
        wavePhase,
        isCompleted,
        isVideoPlaying,
        recordedVideoDuration,
        recordedVideoURI,
        cameraPermissionGranted,
        cameraRef,
        startRecording,
        togglePause,
        stopRecordingVideo,
        stopAndCleanupRecording,
        deleteRecording,
        saveRecording,
        toggleVideoPlay,
        formatTime,
    };
};
export default useRecordViewModel;
